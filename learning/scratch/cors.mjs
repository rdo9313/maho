import http from "node:http";

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain");

  if (req.headers.origin === "http://localhost:6000") {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:6000");
  }

  res.end("Platform 2");
});

server.listen(4000, async () => {
  for (const origin of [
    "http://localhost:6000",
    "http://localhost:7000"
  ]) {
    const response = await fetch("http://localhost:4000", {
      headers: { Origin: origin }
    });

    console.log(await response.text());
    console.log(response.headers.get("access-control-allow-origin"));
  }

  server.close();
});