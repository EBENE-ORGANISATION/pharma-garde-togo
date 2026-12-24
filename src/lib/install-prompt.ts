import { Capacitor } from "@capacitor/core";

// Proposer l'installation du site (PWA) sur l'écran d'accueil.
// L'événement est capté le plus tôt possible (getRouter) pour ne pas le manquer.

type BeforeInstallPromptEvent = Event & {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=tg.pharmagarde.app";

const KEY = "pg_install_dismissed_at";
const DISMISS_MS = 30 * 24 * 60 * 60 * 1000;

let started = false;
let deferred: BeforeInstallPromptEvent | null = null;
let installed = false;
let dismissedInSession = false; // secours si le stockage est bloqué
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());

export function initInstallPrompt() {
  if (started || typeof window === "undefined" || Capacitor.isNativePlatform()) return;
  started = true;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    installed = true;
    notify();
  });
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export const canPrompt = () => deferred !== null;
export const isInstalled = () => installed;

// null : pas d'invite disponible ou erreur technique (ne compte pas comme un refus).
export async function promptInstall(): Promise<"accepted" | "dismissed" | null> {
  const e = deferred;
  if (!e) return null;
  deferred = null; // l'invite ne sert qu'une fois
  try {
    await e.prompt();
    return (await e.userChoice).outcome;
  } catch {
    return null;
  } finally {
    notify();
  }
}

export function isDismissed(): boolean {
  if (dismissedInSession) return true;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const ts = Number(raw);
    if (!Number.isFinite(ts) || ts <= 0 || ts > Date.now()) return false;
    return Date.now() - ts < DISMISS_MS;
  } catch {
    return false;
  }
}

export function dismiss() {
  try {
    localStorage.setItem(KEY, String(Date.now()));
  } catch {
    dismissedInSession = true;
  }
  notify();
}

export function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

// Safari iOS seulement : les autres navigateurs et les navigateurs intégrés aux applis
// (Facebook, Instagram, WhatsApp…) n'offrent pas « Sur l'écran d'accueil » de la même façon.
export function isIosSafari(): boolean {
  const ua = navigator.userAgent;
  const ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return (
    ios &&
    /Safari/.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line|WhatsApp/.test(ua)
  );
}
