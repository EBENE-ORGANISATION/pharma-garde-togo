import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Phone, MapPin, Crosshair, Search } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/lib/i18n";
import { useZone } from "@/lib/zone-store";
import { usePharmacies, useAllPharmacies, useZones } from "@/lib/supabase-hooks";
import { useUserLocation, haversineKm, formatKm } from "@/lib/geo";
import { gardePerimee, useModeOuverture } from "@/lib/horaires";
import { GardePerimee } from "@/components/GardePerimee";
import { SansGarde } from "@/components/SansGarde";
import { useAutoZone } from "@/lib/use-auto-zone";
import { SignalerDialog } from "@/components/SignalerDialog";
import { PharmacySheet } from "@/components/PharmacySheet";
import type { Pharmacy } from "@/lib/db";

export const Route = createFileRoute("/garde")({
  component: GardePage,
});

function normalize(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function GardePage() {
  const { t, lang } = useLang();
  const { zone, setZone } = useZone();
  const { zones, loading: zonesLoading } = useZones();
  const { mode, libelle } = useModeOuverture();
  const [q, setQ] = useState("");
  const [sheet, setSheet] = useState<{ p: Pharmacy; km: number | null } | null>(null);

  const { items: gardeList, loading: gardeLoading, semaine } = usePharmacies(zone || null);
  const { items: allList, loading: allLoading } = useAllPharmacies(zone || null);
  // Aucune garde connue pour la zone : le bloc SansGarde remplace la liste.
  const sansGarde =
    mode === "garde" && !!semaine && gardeList.length === 0 && allList.length > 0;

  const list = mode === "jour" ? allList : gardeList;
  const loading = zonesLoading || (mode === "jour" ? allLoading : gardeLoading);

  const loc = useUserLocation();
  const locate = useAutoZone();

  const sorted = useMemo(() => {
    if (!loc.coords) return list;
    return [...list].sort((a, b) => {
      const da =
        a.latitude != null && a.longitude != null
          ? haversineKm(loc.coords!, { lat: a.latitude, lon: a.longitude })
          : Infinity;
      const db =
        b.latitude != null && b.longitude != null
          ? haversineKm(loc.coords!, { lat: b.latitude, lon: b.longitude })
          : Infinity;
      return da - db;
    });
  }, [list, loc.coords]);

  useEffect(() => {
    if (zones.length > 0 && (!zone || !zones.find((z) => z.id === zone))) {
      setZone(zones[0].id);
    }
  }, [zones, zone, setZone]);

  const zoneLabel = zones.find((z) => z.id === zone)?.nom ?? "";
  const title = mode === "jour" ? t("pharmacies_open") : t("on_duty");
  const listHeader = mode === "jour" ? t("pharmacies_open_in") : t("pharmacies_in");

  return (
    <AppShell title={title}>
      <div className="px-4 pt-4">
        <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {t("zone")}
        </label>
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm font-semibold"
        >
          {zones.map((z) => (
            <option key={z.id} value={z.id}>
              {z.nom}
            </option>
          ))}
        </select>

        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search_pharmacy")}
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm"
          />
        </div>

        <div className="mt-4">
          {!loc.coords ? (
            <button
              onClick={locate}
              disabled={loc.status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary-soft px-3 py-2.5 text-sm font-bold text-primary-dark active:scale-[0.98] disabled:opacity-60"
            >
              <Crosshair className="h-4 w-4" />
              {loc.status === "loading" ? t("locating") : t("use_my_location")}
            </button>
          ) : (
            <p className="text-[11px] text-muted-foreground">{t("as_the_crow_flies")}</p>
          )}
          {(loc.status === "denied" || loc.status === "unavailable") && (
            <p className="mt-2 text-xs text-muted-foreground">{t("location_unavailable")}</p>
          )}
        </div>

        {mode === "garde" && gardeList.length > 0 && gardePerimee(semaine) && (
          <div className="-mx-4">
            <GardePerimee semaine={semaine} />
          </div>
        )}

        {mode === "garde" && semaine && (
          <div className="-mx-4">
            <SansGarde annuaire={allList} garde={gardeList} coords={loc.coords} q={q} />
          </div>
        )}

        <div className={sansGarde ? "hidden" : "mt-5 flex items-baseline justify-between gap-2"}>
          <h2 className="text-lg font-bold">
            {listHeader} {zoneLabel}
          </h2>
          <span className="shrink-0 text-xs text-muted-foreground">{libelle}</span>
        </div>
      </div>

      <ul className="mt-3 space-y-3 px-4 pb-4">
        {sorted
          .filter((p) => {
            if (!q.trim()) return true;
            const nq = normalize(q);
            return (
              normalize(p.nom ?? "").includes(nq) ||
              normalize(p.adresse ?? "").includes(nq)
            );
          })
          .map((p, idx) => {
          const km =
            loc.coords && p.latitude != null && p.longitude != null
              ? haversineKm(loc.coords, { lat: p.latitude, lon: p.longitude })
              : null;
          const isNearest = loc.coords != null && idx === 0 && km != null && !q.trim();
          return (
            <li
              key={p.id}
              className={
                "cursor-pointer rounded-2xl border bg-card p-4 shadow-card " +
                (isNearest ? "border-primary ring-2 ring-primary/30" : "border-border")
              }
              onClick={() => setSheet({ p, km })}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold">{p.nom}</h3>
                  {p.adresse && <p className="mt-1 text-sm text-muted-foreground">{p.adresse}</p>}
                  {p.telephone && <p className="mt-1 text-sm font-mono">{p.telephone}</p>}
                </div>
                {km != null && (
                  <span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary-dark">
                    {formatKm(km, lang)}
                  </span>
                )}
                {loc.coords && km === null && (
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                    {t("position_unknown")}
                  </span>
                )}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={p.telephone ? `tel:${p.telephone}` : "#"}
                  aria-disabled={!p.telephone}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-sm font-bold text-primary-foreground active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4" /> {t("call")}
                </a>
                <Link
                  to="/carte"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-semibold"
                >
                  <MapPin className="h-4 w-4" /> {t("see_on_map")}
                </Link>
              </div>
              <div className="mt-2 flex justify-center"><SignalerDialog pharmacie={p} /></div>
            </li>
          );
        })}

        {!loading && !sansGarde && list.length === 0 && (
          <li className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            {t(mode === "jour" || semaine ? "no_pharmacies" : "garde_unknown")}
          </li>
        )}
      </ul>
      {sheet && list.some((p) => p.id === sheet.p.id) && (
        <PharmacySheet pharmacy={sheet.p} distanceKm={sheet.km} onClose={() => setSheet(null)} />
      )}
    </AppShell>
  );
}
