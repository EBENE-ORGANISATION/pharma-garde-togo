// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import type {} from "nitro/vite"; // types de l'option vite.nitro
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Le prérendu de TanStack Start importe dist/server/server.js, mais Nitro nomme
// sa sortie dist/server/index.mjs. Ce plugin écrit un pont server.js qui
// ré-exporte le bundle SSR intermédiaire (qui a la bonne forme : default.fetch).
function shimPrerenderServer() {
  return {
    name: "pharmagarde:shim-prerender-server",
    writeBundle() {
      const serverDir = resolve("dist/server");
      const ssrBundle = resolve("node_modules/.nitro/vite/services/ssr/index.js");
      if (!existsSync(ssrBundle)) return;
      mkdirSync(serverDir, { recursive: true });
      const shim = resolve(serverDir, "server.js");
      writeFileSync(
        shim,
        'export { default } from "../../node_modules/.nitro/vite/services/ssr/index.js";\n',
      );
    },
  };
}

// Injecte la liste des fichiers du site (hors admin) et une version unique dans le service worker à chaque build : le navigateur
// détecte le changement, installe le nouveau SW et purge l'ancien cache (hors-ligne fiable).
function stampServiceWorker() {
  return {
    name: "pharmagarde:stamp-sw",
    writeBundle() {
      const version = `v${Date.now()}`;
      for (const dir of ["dist/client", ".output/public"]) {
        const sw = resolve(dir, "sw.js");
        if (!existsSync(sw)) continue;
        const src = readFileSync(sw, "utf8");
        if (!src.includes("__BUILD_VERSION__")) continue;
        const files = readdirSync(resolve(dir, "static"))
          .filter((f) => f !== "404.html" && !f.startsWith("admin-"))
          .map((f) => `/static/${f}`);
        writeFileSync(
          sw,
          src
            .replace(/__BUILD_VERSION__/g, version)
            .replace("[/* __BUILD_FILES__ */]", JSON.stringify(files)),
        );
      }
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    spa: { enabled: process.env.CAPACITOR_BUILD === "true" },
  },
  vite: {
    // Un fichier absent sous /static/ répond 404 (public/static/404.html), jamais la page d'accueil.
    // Sans « immutable » : une mauvaise réponse pendant un déploiement ne doit pas rester en cache un an.
    build: { assetsDir: "static" },
    nitro: {
      routeRules: {
        "/static/**": { headers: { "cache-control": "public, max-age=0, must-revalidate" } },
      },
    },
    plugins: [shimPrerenderServer(), stampServiceWorker()],
  },
});
