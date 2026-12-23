import http from "node:http";

const server = http.createServer((req, resp) => {
  const lang = req.headers["accept-language"];
  if (lang === "ja") {
    resp.end("Irasshaimase");
  } else {
    resp.end("Welcome");
  }
});

server.listen(4000, async () => {
  const resp = await fetch("http://localhost:4000", {
    headers: { "Accept-Language": "ja" },
  });
  console.log(await resp.text());
  const resp2 = await fetch("http://localhost:4000");
  console.log(await resp2.text());
  server.close();
});
