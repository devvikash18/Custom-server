const http = require("http");

const server = http.createServer((req, resp) => {
    resp.end("<h1>Hello! This is Vikash.....</h1>");
});

server.listen(4500, () =>{
    console.log("Server is running");
});



