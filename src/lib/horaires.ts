import { useEffect, useState } from "react";
import { useJoursFeries } from "@/lib/supabase-hooks";
import { useLang } from "@/lib/i18n";

// Togo = UTC+0 toute l'année (pas de DST, pas de décalage).
// Toutes les comparaisons utilisent les méthodes UTC de Date.

export type ModeOuverture = "jour" | "garde";

function toDateStr(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const j = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${j}`;
}

/**
 * Retourne le mode d'ouverture des pharmacies ordinaires au moment `now`.
 *
 * Règles (heure Togo = UTC) :
 *   Dimanche             → "garde"
 *   Jour férié           → "garde"
 *   Samedi 07h00–13h00  → "jour", sinon "garde"
 *   Lun–ven 07h00–20h00 → "jour", sinon "garde"
 */
export function modeOuverture(
  now: Date,
  joursFeries: Set<string> = new Set(),
): ModeOuverture {
  const dow = now.getUTCDay(); // 0=dim, 1=lun … 6=sam
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();

  if (dow === 0) return "garde";

  if (joursFeries.has(toDateStr(now))) return "garde";

  if (dow === 6) {
    return minutes >= 7 * 60 && minutes < 13 * 60 ? "jour" : "garde";
  }

  // lun–ven
  return minutes >= 7 * 60 && minutes < 20 * 60 ? "jour" : "garde";
}

const JOUR_MS = 24 * 60 * 60 * 1000;

/**
 * Période d'une garde publiée, d'après sa semaine ISO (« 2026-W52 ») :
 * du lundi au lundi suivant 8h, heure de fin de la dernière nuit de garde.
 */
export function periodeGarde(semaine: string): { debut: Date; fin: Date } {
  const [annee, num] = semaine.split("-W").map(Number);
  const jan4 = Date.UTC(annee, 0, 4); // toujours dans la semaine 1
  const lundi1 = jan4 - ((new Date(jan4).getUTCDay() + 6) % 7) * JOUR_MS;
  const debut = lundi1 + (num - 1) * 7 * JOUR_MS;
  return { debut: new Date(debut), fin: new Date(debut + 7 * JOUR_MS + 8 * 60 * 60 * 1000) };
}

/** Vrai si la garde est terminée, ou si on ne sait pas de quelle semaine elle date. */
export function gardePerimee(semaine: string | null, now: Date = new Date()): boolean {
  return !semaine || !(now < periodeGarde(semaine).fin);
}

/** Heure de fermeture du jour : 13h le samedi, 20h en semaine. */
function heureFermeture(now: Date): number {
  return now.getUTCDay() === 6 ? 13 : 20;
}

/**
 * Hook React : retourne le mode courant et son libellé (traduit FR/EN).
 * Intègre les jours fériés (via useJoursFeries) et se réévalue toutes les minutes.
 * Signature publique inchangée : () => { mode, libelle }.
 */
export function useModeOuverture() {
  const joursFeries = useJoursFeries();
  const { t } = useLang();

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const mode = modeOuverture(now, joursFeries);
  // Heure jusqu'à laquelle les pharmacies listées restent ouvertes : 20h / 13h le jour, 8h pour la garde.
  const fermeture = mode === "jour" ? heureFermeture(now) : 8;
  const libelle = mode === "jour" ? `${t("mode_open_until")} ${fermeture}h` : t("on_duty");

  return { mode, libelle, fermeture } as { mode: ModeOuverture; libelle: string; fermeture: number };
}
