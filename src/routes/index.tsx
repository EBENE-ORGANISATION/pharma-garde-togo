import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { SplashScreen } from "@capacitor/splash-screen";
import {
  Pill,
  MapPin,
  Phone,
  Navigation,
  Clock,
  Wifi,
  ChevronRight,
  ChevronDown,
  AlertTriangle,
  Search,
  Smartphone,
  X,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/lib/i18n";
import { useZone } from "@/lib/zone-store";
import { useZones, usePharmacies, useAllPharmacies, useEmergencies } from "@/lib/supabase-hooks";
import { useUserLocation, haversineKm, formatKm } from "@/lib/geo";
import { gardePerimee, useModeOuverture } from "@/lib/horaires";
import { GardePerimee } from "@/components/GardePerimee";
import { SansGarde } from "@/components/SansGarde";
import type { Pharmacy } from "@/lib/db";
import { SignalerDialog } from "@/components/SignalerDialog";
import { PharmacySheet } from "@/components/PharmacySheet";
import { useAutoZone } from "@/lib/use-auto-zone";
import { GOOGLE_PLAY_URL } from "@/lib/install-prompt";

export const Route = createFileRoute("/")({
  component: Index,
});

function normalize(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function directionsHref(p: Pharmacy): string | null {
  if (p.latitude == null || p.longitude == null) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${p.latitude},${p.longitude}&travelmode=driving`;
}

function initials(name: string): string {
  return name
    .replace(/pharmacie/i, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "PH";
}

function Index() {
  const { t, lang } = useLang();
  const { zone, setZone } = useZone();
  const { zones, loading } = useZones();
  const { mode, libelle, fermeture } = useModeOuverture();

  const { items: gardePharmacies, loading: gardeLoading, semaine } = usePharmacies(zone || null);
  const perimee = gardePharmacies.length > 0 && gardePerimee(semaine);
  const { items: allPharmacies } = useAllPharmacies(zone || null);
  // Aucune garde connue pour la zone : le bloc SansGarde remplace la liste.
  const sansGarde =
    mode === "garde" && !!semaine && gardePharmacies.length === 0 && allPharmacies.length > 0;

  const pharmacies = mode === "jour" ? allPharmacies : gardePharmacies;

  const splashHidden = useRef(false);
  useEffect(() => {
    if (splashHidden.current) return;
    if (pharmacies.length > 0 || sansGarde) {
      splashHidden.current = true;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => SplashScreen.hide().catch(() => {})),
      );
    }
  }, [pharmacies, sansGarde]);

  const loc = useUserLocation();
  const locate = useAutoZone();
  const [zoneOpen, setZoneOpen] = useState(false);
  const [q, setQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sheet, setSheet] = useState<{ p: Pharmacy; km: number | null } | null>(null);

  useEffect(() => {
    if (loading || zones.length === 0) return;
    if (!zone || !zones.find((z) => z.id === zone)) {
      setZone(zones[0].id);
    }
  }, [loading, zones, zone, setZone]);

  const currentZone = zones.find((z) => z.id === zone);

  // Pharmacies enriched with distance (if available) and sorted
  const enriched = useMemo(() => {
    const list = pharmacies.map((p) => {
      let km: number | null = null;
      if (loc.coords && p.latitude != null && p.longitude != null) {
        km = haversineKm(loc.coords, {
          lat: p.latitude as number,
          lon: p.longitude as number,
        });
      }
      return { p, km };
    });
    list.sort((a, b) => {
      if (a.km == null && b.km == null) return a.p.nom.localeCompare(b.p.nom);
      if (a.km == null) return 1;
      if (b.km == null) return -1;
      return a.km - b.km;
    });
    return list;
  }, [pharmacies, loc.coords]);

  const matched = useMemo(() => {
    if (!q.trim()) return enriched;
    const nq = normalize(q);
    return enriched.filter(({ p }) =>
      normalize(p.nom ?? "").includes(nq) ||
      normalize(p.adresse ?? "").includes(nq),
    );
  }, [enriched, q]);

  const hero = matched[0];
  const others = matched.slice(1, 5);

  const statusLabel = 
    mode === "jour" ? t("status_open") : t(perimee ? "status_to_confirm" : "status_on_duty");
  const sectionLabel = mode === "jour" ? t("today_open") : t("tonight_on_duty");
  const othersLabel = mode === "jour" ? t("other_open") : t("other_on_duty");

  const { items: dbEmergencies } = useEmergencies(zone || null);
  const emergencies =
    dbEmergencies.length > 0
      ? dbEmergencies
      : [
          { id: "samu", libelle: t("samu"), numero: "111" },
          { id: "police", libelle: t("police"), numero: "117" },
          { id: "pompiers", libelle: t("firemen"), numero: "118" },
          { id: "gendarmerie", libelle: t("gendarmerie"), numero: "1722" },
        ];

  return (
    <AppShell hideHeader>
      {/* Green hero header */}
      <section className="rounded-b-[32px] bg-primary px-4 pt-5 pb-6 text-primary-foreground shadow-soft" style={{ paddingTop: "calc(1.25rem + env(safe-area-inset-top, 0px))" }}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white text-primary">
              <Pill className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <div className="truncate text-xl font-extrabold tracking-tight">
              {t("app_name")}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => { if (v) setQ(""); return !v; })}
              aria-label={t("search_pharmacy")}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur active:scale-95"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>
            <LangSwitchInverse />
          </div>
        </div>

        {searchOpen && (
          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("search_pharmacy")}
              className="w-full rounded-2xl bg-white py-3 pl-9 pr-3 text-sm text-foreground shadow-card"
            />
          </div>
        )}

        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <Wifi className="h-3.5 w-3.5" />
          {t(
            !semaine && (loading || gardeLoading)
              ? "loading"
              : sansGarde
                ? "sans_garde_titre"
                : perimee || !semaine
                  ? "offline_stale"
                  : "offline_available",
          )}
        </div>

        {/* Zone selector card */}
        <div className="relative mt-4">
          <button
            type="button"
            onClick={() => setZoneOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 text-left text-foreground shadow-card active:scale-[0.99]"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <span className="truncate text-base font-bold text-primary-dark">
                {currentZone ? (lang === "fr" ? currentZone.nom : currentZone.nom) : "—"}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
              {t("change_zone")}
              <ChevronDown
                className={"h-4 w-4 transition-transform " + (zoneOpen ? "rotate-180" : "")}
              />
            </span>
          </button>

          {zoneOpen && (
            <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-border bg-white shadow-card">
              {loading ? (
                <div className="px-4 py-3 text-sm text-muted-foreground">…</div>
              ) : (
                zones.map((z) => {
                  const active = z.id === zone;
                  return (
                    <button
                      key={z.id}
                      onClick={() => {
                        setZone(z.id);
                        setZoneOpen(false);
                      }}
                      className={
                        "flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-semibold transition-colors " +
                        (active
                          ? "bg-primary-soft text-primary-dark"
                          : "text-foreground hover:bg-primary-soft/60")
                      }
                    >
                      <span>{z.nom}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </section>

      {mode === "garde" && perimee && <GardePerimee semaine={semaine} />}

      {mode === "garde" && semaine && (
        <SansGarde annuaire={allPharmacies} garde={gardePharmacies} coords={loc.coords} q={q} />
      )}

      {/* Section title */}
      <section className={sansGarde ? "hidden" : "px-4 pt-6"}>
        <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
          <Clock className="h-4 w-4 text-primary" />
          <span>{sectionLabel}</span>
        </div>

        {/* Hero pharmacy card */}
        {hero ? (
          <article className="mt-3 cursor-pointer rounded-[24px] border border-border bg-card p-5 shadow-card" onClick={() => setSheet({ p: hero.p, km: hero.km })}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {statusLabel}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-primary-dark">
              {hero.p.nom}
            </h2>
            {hero.p.adresse && (
              <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                {hero.p.adresse}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              {hero.km != null && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-foreground">
                    {formatKm(hero.km, lang)}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-dark">
                <Clock className="h-3.5 w-3.5" />
                {libelle}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={hero.p.telephone ? `tel:${hero.p.telephone}` : "#"}
                aria-disabled={!hero.p.telephone}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-base font-bold text-primary-foreground shadow-soft transition-transform active:scale-[0.97] disabled:opacity-60"
              >
                <Phone className="h-5 w-5" /> {t("call")}
              </a>
              <DirectionsButton p={hero.p} label={t("directions")} />
            </div>
            <div className="mt-3 flex justify-center"><SignalerDialog pharmacie={hero.p} showHint /></div>
          </article>
        ) : (
          <div className="mt-3 rounded-[24px] border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
            {t(mode === "jour" || semaine ? "no_pharmacies" : loading || gardeLoading ? "loading" : "garde_unknown")}
          </div>
        )}
      </section>

      {/* Other pharmacies list */}
      {others.length > 0 && (
        <section className="px-4 pt-7">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-base font-extrabold text-primary-dark">{othersLabel}</h3>
            <Link
              to="/garde"
              className="text-sm font-semibold text-primary-dark underline-offset-4 hover:underline"
            >
              {t("see_all")} ›
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-border overflow-hidden rounded-[24px] border border-border bg-card shadow-card">
            {others.map(({ p, km }) => (
              <li key={p.id} className="flex cursor-pointer items-center gap-3 px-4 py-3.5" onClick={() => setSheet({ p, km })}>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary-soft text-sm font-extrabold text-primary-dark">
                  {initials(p.nom)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold text-primary-dark">{p.nom}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {[
                      p.adresse,
                      km != null ? formatKm(km, lang) : null,
                      mode === "garde" && perimee
                        ? t("status_to_confirm").toLowerCase()
                        : `${t("open_until_short")} ${fermeture}h`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                </div>
                <a
                  href={p.telephone ? `tel:${p.telephone}` : "#"}
                  aria-disabled={!p.telephone}
                  aria-label={t("call")}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft active:scale-[0.96]"
                >
                  <Phone className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Emergencies block */}
      <section className="px-4 pt-7">
        <h3 className="text-base font-extrabold text-primary-dark">{t("emergency_quick")}</h3>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {emergencies.slice(0, 3).map((e) => {
            const isMed = e.numero === "111" || /samu|ambulance/i.test(e.libelle ?? "");
            return (
              <a
                key={e.id}
                href={`tel:${e.numero}`}
                className={
                  "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-3 text-center shadow-card active:scale-[0.97] " +
                  (isMed ? "bg-emergency text-emergency-foreground" : "bg-primary-soft text-primary-dark")
                }
              >
                <span className="text-xl font-extrabold leading-none">{e.numero}</span>
                <span className="text-[11px] font-semibold opacity-90">{e.libelle}</span>
              </a>
            );
          })}
        </div>
        <Link
          to="/urgences"
          className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-primary-dark active:opacity-70"
        >
          {t("see_all_numbers")} →
        </Link>
      </section>

      {/* Geolocation */}
      <section className="px-4 pt-5">
        <button
          onClick={locate}
          disabled={loc.status === "loading"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-3 py-3 text-sm font-bold text-primary-dark shadow-card active:scale-[0.99] disabled:opacity-60"
        >
          <Navigation className={"h-4 w-4 text-primary" + (loc.status === "loading" ? " animate-spin" : "")} />
          {loc.status === "loading" ? t("locating") : t("use_my_location")}
        </button>
      </section>

      <GooglePlayLink />

      {/* Disclaimer */}
      <section className="px-4 pb-6 pt-7">
        <div className="flex gap-2 rounded-2xl bg-primary-soft/60 px-3.5 py-3 text-[11px] leading-snug text-primary-dark/80">
          <AlertTriangle className="h-4 w-4 shrink-0 text-primary" />
          <p>{t("disclaimer")}</p>
        </div>
      </section>

      {/* unused, prevents tree-shake noise */}
      <span className="hidden">
        <ChevronRight />
      </span>

      {sheet && pharmacies.some((p) => p.id === sheet.p.id) && (
        <PharmacySheet pharmacy={sheet.p} distanceKm={sheet.km} onClose={() => setSheet(null)} />
      )}
    </AppShell>
  );
}

// Site web seulement : inutile dans l'appli Android et sur iPhone.
function GooglePlayLink() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(!Capacitor.isNativePlatform() && !/iPhone|iPad|iPod/.test(navigator.userAgent));
  }, []);
  if (!show) return null;
  return (
    <section className="px-4 pt-3">
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-3 py-3 text-sm font-bold text-primary-foreground shadow-card active:scale-[0.99]"
      >
        <Smartphone className="h-4 w-4" /> {t("google_play")}
      </a>
    </section>
  );
}

function LangSwitchInverse() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex shrink-0 rounded-full bg-white/15 p-0.5 text-xs font-bold backdrop-blur">
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={
            "rounded-full px-3 py-1 transition-colors " +
            (lang === l ? "bg-white text-primary-dark" : "text-white/85")
          }
          aria-pressed={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function DirectionsButton({ p, label }: { p: Pharmacy; label: string }) {
  const href = directionsHref(p);
  const cls =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 text-base font-bold text-primary-dark transition-transform active:scale-[0.97]";
  if (!href) {
    return (
      <button type="button" disabled className={cls + " opacity-50"}>
        <Navigation className="h-5 w-5" /> {label}
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      <Navigation className="h-5 w-5" /> {label}
    </a>
  );
}
