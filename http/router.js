const routes = {
  GET: {
    "/": home,
    "/home": home,
    "/about": about,
    "/you": you
  }
};

function sendRoutes(request) {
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

module.exports = sendRoutes;