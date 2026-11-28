import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
  // `vite build --ssr src/entry-server.tsx` builds the prerender's server bundle (dist-ssr/,
  // build-time only). Bundle every dependency into it so Node never has to resolve
  // browser-oriented packages on its own.
  ssr: { noExternal: true },
  build: isSsrBuild
    ? { copyPublicDir: false }
    : {
        rollupOptions: {
          output: {
            manualChunks: {
              "react-vendor": ["react", "react-dom", "react-router-dom"],
              i18n: ["i18next", "react-i18next"],
            },
          },
        },
      },
}));
