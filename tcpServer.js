const net = require('net');
const parseHTTPRequest = require('./http/parser.js');
const buildHTTPRequest = require('./http/response.js');
const router = require('./http/router.js');

const server = net.createServer((socket)=>{

    
    console.log('TCP Server is running');
    let temp = "";
    socket.on('data', (chunk) =>{
        console.log(`Data received: ${chunk}`);
        temp+= chunk.toString();
        if (!temp.includes("\r\n\r\n")) return;
        const request = parseHTTPRequest(temp);
        const routeResponse = router(request);
        const response = buildHTTPRequest(routeResponse);

    socket.write(response);
    socket.end();

    });
    

    socket.on('end', () => {
        console.log('Client disconnected');
    });

})

server.listen(3000, ()=>{
    console.log("Server listening on port 3000");
})