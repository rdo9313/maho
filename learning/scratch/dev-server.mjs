import http from "node:http";

const server = http.createServer((req, resp) => {
  resp.end("Next stop: Shinjuku");
});

server.listen(4000, async () => {
  const response = await fetch("http://localhost:4000");
  const body = await response.text();
  console.log(body);  
  server.close();
});