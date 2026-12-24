import { ChevronDown, Phone } from "lucide-react";
import type { Pharmacy } from "@/lib/db";
import { formatKm, haversineKm, type Coords } from "@/lib/geo";
import { useLang } from "@/lib/i18n";

// L'Ordre ne publie pas de garde partout (Aného, Tsévié, Atakpamé…). Au-delà de cette distance
// de toute pharmacie de garde de la zone, on considère que le secteur n'est pas couvert.
const RAYON_KM = 25;

const point = (p: Pharmacy): Coords | null =>
  p.latitude != null && p.longitude != null ? { lat: p.latitude, lon: p.longitude } : null;

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** Pharmacies des secteurs sans garde connue : à appeler, jamais présentées comme de garde. */
export function SansGarde({
  annuaire,
  garde,
  coords,
  q,
}: {
  annuaire: Pharmacy[];
  garde: Pharmacy[];
  coords: Coords | null;
  q: string;
}) {
  const { t, lang } = useLang();
  const distance = (p: Pharmacy) => {
    const c = point(p);
    return coords && c ? haversineKm(coords, c) : Infinity;
  };

  const ids = new Set(garde.map((p) => p.id));
  const pointsGarde = garde.map(point).filter((c) => c !== null);
  const secteur = annuaire.filter((p) => {
    if (garde.length === 0) return true;
    const c = point(p);
    return (
      !ids.has(p.id) &&
      c !== null &&
      pointsGarde.length > 0 &&
      pointsGarde.every((g) => haversineKm(g, c) > RAYON_KM)
    );
  });
  const items = secteur
    .filter((p) => normalize(`${p.nom} ${p.adresse ?? ""}`).includes(normalize(q.trim())))
    .sort((a, b) => distance(a) - distance(b) || a.nom.localeCompare(b.nom));

  if (items.length === 0) {
    // Le bloc remplace la liste quand la garde est vide : ne pas laisser l'écran blanc.
    return garde.length === 0 && q.trim() ? (
      <p className="px-4 pt-6 text-center text-sm text-muted-foreground">{t("no_results")}</p>
    ) : null;
  }

  // Ouvert d'office si rien d'autre à montrer, ou si l'utilisateur est dans ce secteur.
  const ouvert =
    garde.length === 0 || !!q.trim() || distance(items[0]) < Math.min(...garde.map(distance));

  return (
    <details
      key={String(ouvert)}
      open={ouvert}
      className="group mx-4 mt-4 rounded-2xl border border-border bg-card shadow-card"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-primary-dark [&::-webkit-details-marker]:hidden">
        <span>
          {t("sans_garde_titre")} ({items.length})
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <p className="px-4 pb-3 text-sm leading-snug text-muted-foreground">
        {t("sans_garde_texte")}
      </p>
      <ul className="divide-y divide-border border-t border-border">
        {items.map((p) => (
          <li key={p.id} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-primary-dark">{p.nom}</div>
              <div className="text-xs text-muted-foreground">
                {[p.adresse, Number.isFinite(distance(p)) && formatKm(distance(p), lang)]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
            </div>
            {p.telephone && (
              <a
                href={`tel:${p.telephone}`}
                aria-label={`${t("call")} ${p.nom}`}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-primary active:scale-95"
              >
                <Phone className="h-5 w-5" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
