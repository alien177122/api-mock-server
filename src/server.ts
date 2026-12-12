import http from "node:http";
import { URL } from "node:url";
import { readFileSync } from "node:fs";
import { mockResponse } from "./generator.js";

export function startServer(specPath: string, port: number): void {
  const spec = JSON.parse(readFileSync(specPath, "utf8"));
  const paths = spec.paths ?? {};

  const routes: { method: string; regex: RegExp; op: unknown }[] = [];
  for (const [path, methods] of Object.entries(paths)) {
    for (const [method, op] of Object.entries(methods as Record<string, unknown>)) {
      const regex = new RegExp("^" + path.replace(/\{[^}]+\}/g, "[^/]+") + "$");
      routes.push({ method: method.toUpperCase(), regex, op });
    }
  }

  const server = http.createServer((req, res) => {
    const url = new URL(req.url ?? "/", `http://localhost:${port}`);
    const method = req.method ?? "GET";
    const route = routes.find(r => r.method === method && r.regex.test(url.pathname));
    if (!route) {
      res.writeHead(404, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "Not found" }));
      return;
    }
    const body = mockResponse(route.op);
    res.writeHead(200, { "content-type": "application/json", "access-control-allow-origin": "*" });
    res.end(JSON.stringify(body));
  });

  server.listen(port, () => {
    console.log(`Mock server listening on http://localhost:${port}`);
    console.log(`Loaded ${routes.length} routes from ${specPath}`);
  });
}