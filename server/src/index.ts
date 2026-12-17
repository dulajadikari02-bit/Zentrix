import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import compression from "compression";
import express, { type NextFunction, type Request, type Response } from "express";
import { env } from "./env";
import { headTags, isKnownPage, robotsTxt, sitemapXml } from "./seo";

const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(compression());
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  next();
});

/* ---------- API + SEO files ---------- */

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});
app.use("/api", (_req, res) => {
  res.status(404).json({ ok: false, error: "Not found" });
});
app.get("/robots.txt", (_req, res) => {
  res.type("text/plain").send(robotsTxt());
});
app.get("/sitemap.xml", (_req, res) => {
  res.type("application/xml").send(sitemapXml());
});

/* ---------- Frontend (production build) ---------- */

// dist/server/index.js -> dist/client
const clientDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../client");
const indexFile = path.join(clientDir, "index.html");

if (existsSync(indexFile)) {
  const template = readFileSync(indexFile, "utf8");

  app.use("/assets", express.static(path.join(clientDir, "assets"), { immutable: true, maxAge: "1y", index: false }));
  app.use(express.static(clientDir, { index: false, maxAge: "1h" }));

  // Every other GET renders the app shell with per-page SEO tags.
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    res
      .status(isKnownPage(req.path) ? 200 : 404)
      .type("html")
      .setHeader("Cache-Control", "no-cache")
      .send(template.replace("<!--seo-->", headTags(req.path)));
  });
} else if (env.isProd) {
  console.warn(`[server] No frontend build at ${clientDir}. Run "npm run build" first.`);
}

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  void _next;
  console.error("[server] error:", err instanceof Error ? err.message : err);
  res.status(500).json({ ok: false, error: "Server error." });
});

app.listen(env.port, () => {
  console.log(`[server] ${env.isProd ? "production" : "development"} - listening on http://localhost:${env.port}`);
});
