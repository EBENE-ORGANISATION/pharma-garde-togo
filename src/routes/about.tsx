import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Pill, AlertTriangle, Phone, Globe, BookOpen, Heart, Scale } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { getConsent, getExistingAnonId, nativeVersion, setConsent } from "@/lib/usage";
import { AppShell } from "@/components/AppShell";
import { translations, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  const { t, lang, setLang } = useLang();
  const [stats, setStats] = useState(false);
  const [version, setVersion] = useState("");
  const [anonId, setAnonId] = useState<string | null>(null);
  useEffect(() => {
    setStats(getConsent() === "oui");
    setAnonId(getExistingAnonId());
    // "apk" est la valeur de secours quand la version est illisible : on n'affiche rien.
    if (Capacitor.isNativePlatform())
      void nativeVersion().then((v) => setVersion(v === "apk" ? "" : v));
  }, []);
  const toggleStats = (on: boolean) => {
    setConsent(on ? "oui" : "non");
    setStats(on);
  };

  const emergencies = [
    { label: t("samu"), num: "111", tone: "emergency" as const },
    { label: t("police"), num: "117", tone: "primary" as const },
    { label: t("firemen"), num: "118", tone: "primary" as const },
  ];

  return (
    <AppShell title={t("about")}>
      {/* Header */}
      <section className="rounded-b-[28px] bg-primary px-4 pt-5 pb-7 text-primary-foreground shadow-soft">
        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white text-primary">
            <Pill className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold leading-tight">{t("app_name")}</h1>
            {version && (
              <p className="text-xs font-medium text-primary-foreground/80">
                {t("version")} {version}
              </p>
            )}
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-primary-foreground/95">
          {t("about_intro")}
        </p>
      </section>

      {/* Disclaimer */}
      <section className="px-4 pt-6">
        <div className="rounded-[24px] border border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary-soft text-primary">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-primary-dark">
              {t("disclaimer_title")}
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-foreground">
            {translations.disclaimer[lang]}
          </p>
        </div>
      </section>

      {/* Emergency numbers */}
      <section className="px-4 pt-6">
        <h3 className="text-base font-extrabold text-primary-dark">{t("emergency_numbers")}</h3>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {emergencies.map((e) => (
            <a
              key={e.num}
              href={`tel:${e.num}`}
              className={
                "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-4 text-center shadow-card active:scale-[0.97] " +
                (e.tone === "emergency"
                  ? "bg-emergency text-emergency-foreground"
                  : "bg-primary-soft text-primary-dark")
              }
            >
              <Phone className="h-4 w-4 opacity-80" />
              <span className="text-xl font-extrabold leading-none">{e.num}</span>
              <span className="text-[11px] font-semibold opacity-90">{e.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Language */}
      <section className="px-4 pt-6">
        <div className="rounded-[24px] border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary-soft text-primary">
              <Globe className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-primary-dark">
              {t("language_choice")}
            </h3>
          </div>
          <div className="mt-3 inline-flex w-full rounded-2xl bg-primary-soft p-1 text-sm font-bold">
            {(["fr", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={
                  "flex-1 rounded-xl px-3 py-2.5 transition-colors " +
                  (lang === l
                    ? "bg-white text-primary-dark shadow-soft"
                    : "text-primary-dark/70")
                }
              >
                {l === "fr" ? "Français" : "English"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Legal */}
      <section className="px-4 pt-6">
        <div className="rounded-[24px] border border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary-soft text-primary">
              <Scale className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-primary-dark">
              {t("legal_info")}
            </h3>
          </div>
          <div className="mt-3 flex flex-col gap-2 text-sm font-semibold">
            <Link to="/confidentialite" className="text-primary underline">{t("privacy_policy")}</Link>
            <Link to="/cgu" className="text-primary underline">{t("terms")}</Link>
          </div>
          <label className="mt-4 flex items-center justify-between gap-3 text-sm">
            <span>{t("stats_toggle")}</span>
            <Switch checked={stats} onCheckedChange={toggleStats} />
          </label>
          {anonId && (
            <details className="mt-3 text-[11px] leading-snug text-muted-foreground">
              <summary className="cursor-pointer font-semibold text-primary">
                {t("anon_id_show")}
              </summary>
              <p className="mt-1.5 break-all">
                {t("anon_id_label")} <span className="font-mono">{anonId}</span>
              </p>
            </details>
          )}
        </div>
      </section>

      {/* Sources */}
      <section className="px-4 pt-6 pb-8">
        <div className="rounded-[24px] border border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-primary-soft text-primary">
              <BookOpen className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-primary-dark">
              {t("sources_title")}
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {t("sources_text")}
          </p>
        </div>
        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Heart className="h-3.5 w-3.5 text-primary" /> Togo
          {version && ` · ${t("version")} ${version}`}
        </p>
      </section>
    </AppShell>
  );
}
