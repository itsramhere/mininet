const { verifyToken } = require("./token");

function requireAuth(request) {
  const authHeader = request.headers["authorization"];

  if (!authHeader) {
    return {
      ok: false,
      response: {
        statusCode: 401,
        headers: { "Content-Type": "text/plain" },
        body: "Missing Authorization header"
      }
    };
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return {
      ok: false,
      response: {
        statusCode: 401,
        headers: { "Content-Type": "text/plain" },
        body: "Invalid Authorization format"
      }
    };
  }

  const token = parts[1];

  const payload = verifyToken(token);

  if (!payload) {
    return {
      ok: false,
      response: {
        statusCode: 401,
        headers: { "Content-Type": "text/plain" },
        body: "Invalid or expired token"
      }
    };
  }

    request.user = payload;

  return { ok: true };
}

module.exports = {
  requireAuth
};
