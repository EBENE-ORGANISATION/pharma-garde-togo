import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Map, Pill, Info } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { InstallBanner } from "@/components/InstallBanner";
import { getConsent, pingUsage, setConsent, type Consent } from "@/lib/usage";

export function AppShell({
  children,
  hideHeader,
}: {
  children: ReactNode;
  title?: string;
  hideHeader?: boolean;
}) {
  const { t } = useLang();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // "oui" par défaut le temps du montage, pour ne pas faire clignoter le bandeau.
  const [consent, setConsentState] = useState<Consent>("oui");
  useEffect(() => {
    setConsentState(getConsent());
    pingUsage();
  }, []);
  const choose = (v: "oui" | "non") => {
    setConsent(v);
    setConsentState(v);
  };

  const nav = [
    { to: "/", icon: Home, label: t("home") },
    { to: "/carte", icon: Map, label: t("map") },
    { to: "/about", icon: Info, label: t("about") },
  ] as const;

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background">
      {!hideHeader && (
        <header className="print:hidden sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur" style={{ paddingTop: "calc(0.75rem + env(safe-area-inset-top, 0px))" }}>
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Pill className="h-4 w-4" />
            </div>
            <div className="min-w-0 truncate text-base font-extrabold leading-none text-primary-dark">
              {t("app_name")}
            </div>
          </Link>
        </header>
      )}

      <main className="flex-1 pb-24 print:pb-0">{children}</main>

      {consent !== null && !pathname.startsWith("/carte") && !pathname.startsWith("/urgences") && <InstallBanner />}

      {consent === null && (
        <div
          role="dialog"
          aria-label={t("legal_info")}
          className="fixed inset-x-0 z-40 mx-auto max-w-md px-3 print:hidden"
          style={{ bottom: "calc(4.5rem + env(safe-area-inset-bottom, 0px))" }}
        >
          <div className="rounded-2xl border border-border bg-card p-3.5 text-xs leading-snug shadow-soft">
            <p>{t("consent_text")}</p>
            <p className="mt-1.5">
              <Link to="/confidentialite" className="font-semibold text-primary underline">{t("privacy_policy")}</Link>
              {" · "}
              <Link to="/cgu" className="font-semibold text-primary underline">{t("terms")}</Link>
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => choose("non")} className="rounded-xl border border-border px-3 py-2 font-bold text-primary-dark">
                {t("consent_refuse")}
              </button>
              <button type="button" onClick={() => choose("oui")} className="rounded-xl bg-primary px-3 py-2 font-bold text-primary-foreground">
                {t("consent_accept")}
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="print:hidden fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-background/95 backdrop-blur" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <ul className="grid grid-cols-3">
          {nav.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex flex-col items-center gap-1 px-1 py-2.5 text-[11px] font-semibold transition-colors",
                    active ? "text-primary-dark" : "text-muted-foreground",
                  )}
                >
                  <Icon className={cn("h-5 w-5", active && "stroke-[2.5]")} />
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
