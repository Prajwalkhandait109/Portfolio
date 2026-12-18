#!/usr/bin/env node
/**
 * Serves the static export in ./out the way a plain static host would:
 * directory URLs resolve to index.html, unknown paths get 404.html, and the
 * site is mounted under its base path when the build has one.
 *
 *   npm run build && npm run preview          → http://localhost:4173
 *   PORT=8080 npm run preview                 → another port
 *
 * No dependencies. For local checking only, not for production hosting.
 */
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? "localhost";

if (!existsSync(path.join(root, "index.html"))) {
  console.error("Nothing to preview: ./out/index.html is missing. Run `npm run build` first.");
  process.exit(1);
}

// The export already knows its base path: read it from the asset URLs it emits.
const basePath = readFileSync(path.join(root, "index.html"), "utf8").match(/"(\/[^"\s]*?)\/_next\//)?.[1] ?? "";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

function isFile(file) {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
}

function send(res, method, status, file) {
  res.writeHead(status, {
    "Content-Type": types[path.extname(file)] ?? "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  if (method === "HEAD") return res.end();
  createReadStream(file).pipe(res);
}

function redirect(res, location) {
  res.writeHead(308, { Location: location });
  res.end();
}

const server = createServer((req, res) => {
  const method = req.method ?? "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end();
  }

  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? host}`);
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }

  if (basePath) {
    if (pathname === "/" || pathname === basePath) return redirect(res, `${basePath}/`);
    if (!pathname.startsWith(`${basePath}/`)) return send(res, method, 404, path.join(root, "404.html"));
    pathname = pathname.slice(basePath.length);
  }

  const target = path.join(root, path.normalize(pathname));
  if (target !== root && !target.startsWith(root + path.sep)) {
    res.writeHead(403);
    return res.end();
  }

  if (pathname.endsWith("/")) {
    const index = path.join(target, "index.html");
    return isFile(index) ? send(res, method, 200, index) : send(res, method, 404, path.join(root, "404.html"));
  }
  if (isFile(target)) return send(res, method, 200, target);
  // /work/slug → /work/slug/ , as static hosts do for directories.
  if (isFile(path.join(target, "index.html"))) return redirect(res, `${basePath}${pathname}/${url.search}`);
  return send(res, method, 404, path.join(root, "404.html"));
});

server.listen(port, host, () => {
  console.log(`Previewing ./out at http://${host}:${port}${basePath}/`);
});
