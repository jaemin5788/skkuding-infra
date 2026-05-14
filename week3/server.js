import http from "http";
import os from "os";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Node.js Docker app\n");
    return;
  }

  if (req.url === "/api/info") {
    const info = {
      type: os.type(),
      hostname: os.hostname(),
      cpu_count: os.cpus().length,
      total_memory_mb: Math.round(os.totalmem() / 1024 / 1024),
      uptime_hours: Math.round(os.uptime() / 60 / 60)
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(info, null, 2));
    return;
  }

  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not Found\n");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server listening on port 3000");
});