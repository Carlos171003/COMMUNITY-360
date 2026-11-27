import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  server: {
    port: 9090,
    host: "0.0.0.0",
    strictPort: true,
    watch: {
      usePolling: true,
      interval: 300,
    },
    hmr: {
      overlay: true,
    },
  },

  resolve: {
    alias: [
      { find: "@/components/ui", replacement: `${src}/COMPONENTS/UI` },
      { find: "@/components/dash", replacement: `${src}/COMPONENTS/DASH` },
      { find: "@/components", replacement: `${src}/COMPONENTS` },
      { find: "@/lib", replacement: `${src}/LIB` },
      { find: "@/hooks", replacement: `${src}/HOOKS` },
      { find: "@/", replacement: src },
    ],
    tsconfigPaths: true,
  },

  plugins: [
    tanstackStart({
      router: {
        entry: "router",
        routesDirectory: "ROUTES",
        generatedRouteTree: "routeTree.gen.ts",
      },
      server: { entry: "server" },
    }),
    nitro(),
    react(),
    tailwindcss(),
  ],
});
