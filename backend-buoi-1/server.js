const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "Hello Backend" }));
    return;
  }

  if (req.method === "GET" && req.url === "/student") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "Hello Student Quốc Thịnh" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ message: "Không tìm thấy đường dẫn" }));
});

server.listen(3000, "localhost", () => {
  console.log("Server is running at http://localhost:3000/");
});