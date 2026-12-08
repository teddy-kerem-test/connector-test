// Test fixture for code scanning. Never run this file.
const { exec } = require("child_process");
const http = require("http");

http
  .createServer((req, res) => {
    const name = new URL(req.url, "http://localhost").searchParams.get("name");
    exec("echo " + name, (err, out) => res.end(out));
  })
  .listen(3000);
