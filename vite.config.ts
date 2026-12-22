import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  // Only publish reviewed assets. The legacy public directory contains a private CV.
  publicDir: "static",
  server: { host: "127.0.0.1", port: 8080 },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
