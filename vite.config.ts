import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";

/** Lists every built file for the service worker to cache at install, so the
 * app opens offline even on views that were never visited online. */
function precacheList(): Plugin {
  return {
    name: "carriage-precache-list",
    apply: "build",
    generateBundle(_, bundle) {
      const files = Object.keys(bundle).filter((file) => !file.endsWith(".map")).sort();
      this.emitFile({ type: "asset", fileName: "precache.json", source: JSON.stringify(files) });
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, ".", "");
  return {
    base: env.VITE_BASE_PATH || "/",
    plugins: [react(), precacheList()],
    define: { __GHOST_CONFIGURED__: JSON.stringify(Boolean(env.VITE_GHOST_API_URL || (command === "serve" && env.GHOST_LOCAL === "1"))) },
    server: { proxy: { "/api/ghost": { target: "http://127.0.0.1:8787", changeOrigin: true, rewrite: (path) => path.replace(/^\/api\/ghost/, "") } } }
  };
});
