// PharmaGarde service worker — cache-first for the app shell, static assets
// and map tiles, so the app can open and show the last-known data offline.
//
// Bump CACHE_VERSION on every deploy that changes cached assets so old
// caches get cleaned up on activate.
const CACHE_VERSION = "__BUILD_VERSION__";
const CACHE_NAME = `pharmagarde-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/",
  "/manifest.webmanifest",
  "/offline.html",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  // Fichiers du site, ajoutés au build (vite.config.ts) : sans eux, la page hors ligne reste blanche.
  // S'il en manque un, l'installation échoue et l'ancienne version reste en place.
  ...[/* __BUILD_FILES__ */],
];

// Hosts whose responses are safe to cache-first at runtime (map tiles,
// fonts, etc). Supabase API calls are intentionally NOT cached here —
// the app already handles offline data via IndexedDB (see src/lib/db.ts).
const RUNTIME_CACHE_HOSTS = ["tile.openstreetmap.org"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("pharmagarde-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

const isHtml = (response) => (response.headers.get("content-type") || "").includes("text/html");

// Un fichier statique n'est jamais du HTML : ce serait la page d'accueil servie à sa place.
async function cacheFirst(request, cache) {
  const cached = await cache.match(request);
  if (cached && !isHtml(cached)) return cached;
  const response = await fetch(request);
  if ((response.ok && !isHtml(response)) || response.type === "opaque") {
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // The admin area requires a live session and is never cached or shown
  // offline — let it go straight to the network.
  if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
    return;
  }

  const sameOrigin = url.origin === self.location.origin;
  const isStaticAsset =
    sameOrigin && (url.pathname.startsWith("/static/") || url.pathname.startsWith("/icons/"));

  // Navigations (HTML pages): stale-while-revalidate.
  // On répond immédiatement avec le cache (démarrage rapide en 2G/3G) pendant
  // qu'on rafraîchit "/" en arrière-plan. Sans cache, on attend le réseau ;
  // en dernier recours on sert la page hors-ligne statique.
  if (request.mode === "navigate" && !isStaticAsset) {
    const networkFetch = fetch(request);

    // Maintient le SW actif le temps de mettre le cache à jour.
    event.waitUntil(
      networkFetch
        .then(async (resp) => {
          if (resp.ok && isHtml(resp) && url.pathname !== "/offline.html") {
            const cache = await caches.open(CACHE_NAME);
            await cache.put("/", resp.clone());
          }
        })
        .catch(() => {}),
    );

    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match("/");
        if (cached) return cached;
        try {
          return await networkFetch;
        } catch {
          return (await cache.match("/offline.html")) || Response.error();
        }
      })(),
    );
    return;
  }

  const isRuntimeHost = RUNTIME_CACHE_HOSTS.includes(url.hostname);

  if (isStaticAsset || isRuntimeHost) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          return await cacheFirst(request, cache);
        } catch {
          const cached = await cache.match(request);
          if (cached && !isHtml(cached)) return cached;
          throw new Error("offline and not cached");
        }
      })(),
    );
  }
  // Everything else (Supabase API, etc.) goes straight to the network.
});
