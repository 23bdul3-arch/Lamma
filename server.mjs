import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { POST as postAuth } from "./api/auth.js";
import { GET as getGames, POST as postGames } from "./api/games.js";
import { GET as getMe } from "./api/me.js";

const root = new URL(".", import.meta.url).pathname;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function toRequest(req, body) {
  const host = req.headers.host || "127.0.0.1";
  return new Request(`http://${host}${req.url}`, {
    method: req.method,
    headers: req.headers,
    body: req.method === "GET" || req.method === "HEAD" ? undefined : body,
  });
}

async function send(res, response) {
  const headers = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });
  res.writeHead(response.status, headers);
  res.end(Buffer.from(await response.arrayBuffer()));
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    if (url.pathname.startsWith("/api/")) {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const request = toRequest(req, Buffer.concat(chunks));
      if (url.pathname === "/api/me" && req.method === "GET") return send(res, await getMe(request));
      if ((url.pathname === "/api/login" || url.pathname === "/api/register" || url.pathname === "/api/logout") && req.method === "POST") {
        return send(res, await postAuth(request));
      }
      if (url.pathname === "/api/games" && req.method === "POST") return send(res, await postGames(request));
      if (url.pathname === "/api/games" && req.method === "GET") return send(res, await getGames(request));
      res.writeHead(404, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: false }));
      return;
    }
    const relative = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = normalize(join(root, relative));
    if (!file.startsWith(root)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

const port = Number(process.env.PORT || 8788);
const host = process.env.HOST || "0.0.0.0";
server.listen(port, host, () => {
  console.log(`lamma on ${port}`);
});
