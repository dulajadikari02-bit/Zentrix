import { existsSync } from "node:fs";
import { site } from "../../shared/site";

// Load .env if present (Node >= 20.12 has a built-in loader, no dotenv needed).
if (existsSync(".env") && typeof process.loadEnvFile === "function") {
  process.loadEnvFile(".env");
}

const siteUrl = process.env.SITE_URL?.trim() || site.brand.siteUrl;

export const env = {
  isProd: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT) || 3001,
  siteUrl: siteUrl.replace(/\/+$/, ""),
};
