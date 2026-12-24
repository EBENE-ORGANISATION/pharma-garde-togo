import { Capacitor } from "@capacitor/core";

export function registerServiceWorker() {
  if (typeof window === "undefined") return;
  if (!("serviceWorker" in navigator)) return;
  // Avoid caching dev-server assets (they change on every reload).
  if (!import.meta.env.PROD) return;

  // L'appli Android embarque déjà ses fichiers : un cache y servirait l'ancienne version après une mise à jour.
  if (Capacitor.isNativePlatform()) return;

  const register = () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.error("[sw] registration failed", error);
    });
  };
  // L'appel arrive souvent après « load » : l'attendre empêcherait l'installation.
  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}
