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

// Appli Android (Capacitor) : elle embarque déjà ses fichiers. Un service worker laissé par une
// ancienne version y rendrait l'ancienne page, bloquée sur l'écran de démarrage : celui-ci le
// remplace, vide ses caches, se retire et recharge la page.
const APPLI = self.location.origin === "https://localhost";

async function retirerDeLAppli() {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith("pharmagarde-")).map((k) => caches.delete(k)));
  await self.clients.claim();
  await self.registration.unregister();
  // Sans attendre : la navigation attend elle-même la fin de l'activation.
  for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
}

self.addEventListener("install", (event) => {
  if (APPLI) {
    self.skipWaiting();
    return;
  }
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(async (error) => {
        // Installation incomplète : ne pas laisser un cache vide passer pour la version précédente.
        await caches.delete(CACHE_NAME);
        throw error;
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  if (APPLI) {
    event.waitUntil(retirerDeLAppli());
    return;
  }
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("pharmagarde-") && key !== CACHE_NAME)
            // On garde la version précédente : des pages déjà ouvertes s'en servent encore.
            .slice(0, -1)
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
  if (response.status === 404) {
    // Page restée ouverte pendant une mise à jour : fichier de la version précédente.
    const previous = await caches.match(request);
    if (previous && !isHtml(previous)) return previous;
  }
  if ((response.ok && !isHtml(response)) || response.type === "opaque") {
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  if (APPLI) return;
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

  // Navigations (pages HTML) : on répond avec l'accueil en cache (démarrage rapide en
  // 2G/3G), sinon par le réseau, et en dernier recours avec la page hors-ligne.
  // L'accueil n'est renouvelé qu'à l'installation d'une nouvelle version, avec tous ses
  // fichiers : mélanger deux versions donnerait une page blanche hors ligne.
  if (request.mode === "navigate" && !isStaticAsset) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match("/");
        if (cached) return cached;
        try {
          return await fetch(request);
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
          const cached = await caches.match(request);
          if (cached && !isHtml(cached)) return cached;
          throw new Error("offline and not cached");
        }
      })(),
    );
  }
  // Everything else (Supabase API, etc.) goes straight to the network.
});
