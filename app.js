import { createServer } from "node:http";
import { toNodeHandler } from "srvx/node";
import serverEntry from "./dist/server/server.js";

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

const fetchHandler = (request) => serverEntry.fetch(request, {}, {});
const nodeHandler = toNodeHandler(fetchHandler);

const server = createServer((req, res) => {
  if (req.url === "/favicon.ico") {
    res.statusCode = 302;
    res.setHeader("Location", "https://asmc-bmq.ae/images/Logo.png");
    res.end();
    return;
  }

  nodeHandler(req, res);
});

server.listen(port, host, () => {
  console.log(`ASMC app listening on http://${host}:${port}`);
});
