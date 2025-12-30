const net = require('net');

const server = net.createServer((socket) => {
  console.log('Client connected');
  console.log('IP:', socket.remoteAddress);
  console.log('Port:', socket.remotePort);

  socket.write('Hello from MiniNet server!\n');

  socket.on('end', () => {
    console.log('Server disconnected');
  });

  socket.end();
});

server.listen(3000, () => {
  console.log('Server listening on port 3000');
});
