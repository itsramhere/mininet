function buildHttpResponse({ statusCode, headers = {}, body = "" }){
    const statusCodes = {
        200 : "OK",
        204 : "No Content",
        301 : "Moved Permanently",
        400 : "Bad Request",
        404 : "Not Found",
        500 : "Internal Server Error"
    };

    const responseLine = `HTTP/1.1 ${statusCode} ${statusCodes[statusCode]}\r\n`;
    headers["Content-Length"] = Buffer.byteLength(body);
    headers["Connection"] = "close";


    let headerLines = "";
    for(const header in headers){
        headerLines+= `${header}: ${headers[header]}\r\n`;
    }


    return(
        responseLine +
        headerLines +
        "\r\n" +
        body
    );
}

module.exports = buildHttpResponse;