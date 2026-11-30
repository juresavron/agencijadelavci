import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig(({ command, mode, isPreview }) => {
  if (command === "serve") {
    // Vite exposes only VITE_* to browsers. Load the private server bindings
    // explicitly for local Node development without adding a client define.
    const local = loadEnv(mode, process.cwd(), "");
    for (const key of ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SERVICE_ROLE_KEY"] as const) {
      if (!process.env[key] && local[key]) process.env[key] = local[key];
    }
  }
  return {
    cacheDir: process.env.AGENCY_VITE_CACHE_DIR || "node_modules/.vite",
    plugins: [
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tailwindcss(),
      ...(command === "build" || isPreview ? [cloudflare({ viteEnvironment: { name: "ssr" } })] : []),
      tanstackStart({
        server: { entry: "server", build: { inlineCss: true } },
        client: { entry: "client" },
        importProtection: { behavior: "error", client: { files: ["**/server/**"], specifiers: ["server-only"] } },
      }),
      viteReact(),
    ],
    // The application enforces the exact Host allowlist and returns 404, also
    // in local verification; avoid Vite replacing that policy with its own 403.
    server: { port: 3000, strictPort: true, allowedHosts: true },
    preview: { port: 3000, strictPort: true, allowedHosts: true },
    build: { cssCodeSplit: false },
    // Start's serializer and the query bridge must use the router's exact core.
    resolve: { dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start", "@tanstack/router-core", "@tanstack/history"] },
  };
});
