import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const dir = path.dirname(fileURLToPath(import.meta.url));
const API = `http://localhost:${process.env.PORT ?? 3001}`;

export default defineConfig({
  root: path.resolve(dir, "client"),
  publicDir: path.resolve(dir, "public"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(dir, "client/src"),
      "@shared": path.resolve(dir, "shared"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": API,
      "/sitemap.xml": API,
      "/robots.txt": API,
    },
  },
  build: {
    outDir: path.resolve(dir, "dist/client"),
    emptyOutDir: true,
    target: "es2022",
  },
});
