import { useEffect, useState } from "react";

const KEY = "pg_zone_id";

// Zone partagée par tous les écrans et composants : quand « Utiliser ma position »
// change la zone, le sélecteur affiché suit immédiatement.
const listeners = new Set<(z: string) => void>();

function setZone(z: string) {
  try {
    localStorage.setItem(KEY, z);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l(z));
}

export function useZone() {
  const [zone, setZoneState] = useState<string>("");
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v) setZoneState(v);
    } catch {
      /* ignore */
    }
    listeners.add(setZoneState);
    return () => {
      listeners.delete(setZoneState);
    };
  }, []);
  return { zone, setZone };
}
