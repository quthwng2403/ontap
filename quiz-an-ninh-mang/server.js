const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 8088);
const INDEX_PATH = path.join(__dirname, "index.html");

const server = http.createServer((req, res) => {
  fs.readFile(INDEX_PATH, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Khong doc duoc file index.html");
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    });
    res.end(data);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Quiz LAN server running at http://0.0.0.0:${PORT}`);
  console.log(`Open on phone (same Wi-Fi): http://172.16.0.26:${PORT}`);
});
