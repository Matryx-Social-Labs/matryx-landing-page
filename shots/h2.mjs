// HTTP/2 over TLS in front of a local server, because that is how the live site is served:
// one connection for everything. On plain localhost each file pays for a connection of its own.
//   node shots/h2.mjs <port to listen on> <port to ask>
import { readFileSync } from "node:fs";
import http from "node:http";
import { createSecureServer } from "node:http2";

const [listen, ask] = process.argv.slice(2).map(Number);
const HOP = new Set(["connection", "keep-alive", "transfer-encoding", "upgrade", "proxy-connection"]);
const kept = (headers) => Object.fromEntries(Object.entries(headers).filter(([name]) => !name.startsWith(":") && !HOP.has(name)));
const agent = new http.Agent({ keepAlive: true });
createSecureServer({ key: readFileSync("key.pem"), cert: readFileSync("cert.pem") }, (request, response) => {
  const up = http.request({ host: "127.0.0.1", port: ask, method: request.method, path: request.url, headers: { ...kept(request.headers), host: `127.0.0.1:${ask}` }, agent }, (answer) => {
    response.writeHead(answer.statusCode, kept(answer.headers));
    answer.pipe(response);
  });
  up.on("error", () => response.stream.close());
  request.pipe(up);
}).listen(listen, "127.0.0.1");
