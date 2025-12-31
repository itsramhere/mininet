const net = require("net");

const parseHTTPRequest = require("./http/parser");
const buildHttpResponse = require("./http/response");
const router = require("./http/router");
const { requireAuth } = require("./auth/middleware");


const protectedRoutes = ["/you"];

const server = net.createServer((socket) => {
  let buffer = "";

  socket.on("data", (chunk) => {
    buffer += chunk.toString();

    if (!buffer.includes("\r\n\r\n")) return;

    const request = parseHTTPRequest(buffer);
    request.path = request.path.replace(/\/+$/, "") || "/";


    if (protectedRoutes.includes(request.path)) {
      const authResult = requireAuth(request);

      if (!authResult.ok) {
        const response = buildHttpResponse(authResult.response);
        socket.write(response);
        socket.end();
        return;
      }
    }

    const routeResponse = router(request);
    const response = buildHttpResponse(routeResponse);

    socket.write(response);
    socket.end();
  });

  socket.on("error", (err) => {
    console.error("Socket error:", err.message);
  });
});

server.listen(3000, () => {
  console.log("MiniNet TCP server listening on port 3000");
});
