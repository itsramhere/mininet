const { hashPassword } = require("../auth/password");

const { verifyPassword } = require("../auth/password");

const { createToken } = require("../auth/token");

const routes = {
  GET: {
    "/": home,
    "/home": home,
    "/about": about,
    "/you": you
  },

    POST: {
    "/signup": signup,
    "/login": login
  }

};

function sendRoutes(request) {
  console.log("ROUTER METHOD:", request.method);
  console.log("ROUTER PATH:", JSON.stringify(request.path));

  const { method, path } = request;

  const methodRoutes = routes[method];
  if (!methodRoutes) {
    return notFound();
  }

  const handler = methodRoutes[path];
  if (!handler) {
    return notFound();
  }

  return handler(request);
}



function home(req) {
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/plain"
    },
    body: "Home Page"
  };
}


function about(request){
    return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/plain"
    },
    body: "Abouy Page"
  };
}

function notFound(){
    return {
    statusCode: 404,
    headers: {
      "Content-Type": "text/plain"
    },
    body: "Error: Could not find"
  };
};

function you(request){
    return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/plain"
    },
    body: "You're amazing!"
  };
};

function signup(request) {
  return {
    statusCode: 501,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "Not implemented yet" })
  };
}

function login(request) {
  return {
    statusCode: 501,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "Not implemented yet" })
  };
}

function signup(request) {
  let data;
  try {
    data = JSON.parse(request.body);
  } 
  catch {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Invalid JSON" })
    };
  }

  const { username, password } = data;

if (!username || !password) {
  return {
    statusCode: 400,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "username and password required" })
  };
}

const fs = require("fs");

let store;
try {
  store = JSON.parse(fs.readFileSync("users/store.json", "utf8"));
} 
catch {
  store = { users: [] };
}

const exists = store.users.find(u => u.username === username);
if (exists) {
  return {
    statusCode: 409,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "User already exists" })
  };
}


const hashedPassword = hashPassword(password);

const newUser = {
  id: store.users.length + 1,
  username,
  password: hashedPassword
};

store.users.push(newUser);

fs.writeFileSync(
  "users/store.json",
  JSON.stringify(store, null, 2)
);

return {
  statusCode: 201,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: "User created" })
};

}

function login(request) {
  let data;
  try {
    data = JSON.parse(request.body);
  } 
  catch {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Invalid JSON" })
    };
  }
  
  const { username, password } = data;

if (!username || !password) {
  return {
    statusCode: 400,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "username and password required" })
  };
}

const fs = require("fs");

let store;
try {
  store = JSON.parse(fs.readFileSync("users/store.json", "utf8"));
} 
catch {
  store = { users: [] };
}

const user = store.users.find(u => u.username === username);

if (!user) {
  return {
    statusCode: 401,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "Invalid credentials" })
  };
}

const valid = verifyPassword(password, user.password);

if (!valid) {
  return {
    statusCode: 401,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ error: "Invalid credentials" })
  };
}

const token = createToken({ userId: user.id });

return {
  statusCode: 200,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ token })
};

}


module.exports = sendRoutes;