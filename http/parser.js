function httpParser(rawRequest){
    const [head, body =""] = rawRequest.split("\r\n\r\n");
    const lines = head.split("\r\n");
    const requestLine = lines[0];
    const headerLines = lines.slice(1);

    const [method, path, version] = requestLine.split(" ");

    const headers = {};
    for(const line of headerLines){
          const [key, value] = line.split(": ");
          headers[key.toLowerCase()] = value;
    }

    return {
        method,
        path,
        version,
        headers,
        body
    };


}

module.exports = httpParser;