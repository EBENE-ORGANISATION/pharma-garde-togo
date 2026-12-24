import { Capacitor } from "@capacitor/core";
import { Share } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import {
  GOOGLE_PLAY_URL,
  canPrompt,
  dismiss,
  isDismissed,
  isInstalled,
  isIosSafari,
  isStandalone,
  promptInstall,
  subscribe,
} from "@/lib/install-prompt";

// play : Android, vers Google Play ; pwa : invite du navigateur (ordinateur) ; ios : étapes Safari.
type Mode = null | "play" | "pwa" | "ios";

function currentMode(): Mode {
  if (Capacitor.isNativePlatform() || isStandalone() || isInstalled() || isDismissed()) return null;
  if (/Android/.test(navigator.userAgent)) return "play";
  if (canPrompt()) return "pwa";
  return isIosSafari() ? "ios" : null;
}

export function InstallBanner() {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const update = () => setMode(currentMode());
    update();
    return subscribe(update);
  }, []);

  if (!mode) return null;

  const install = async () => {
    setBusy(true);
    const outcome = await promptInstall();
    if (outcome === "dismissed") dismiss();
    setBusy(false);
  };

  return (
    <>
      {/* Réserve la place du bandeau pour que les derniers boutons restent atteignables. */}
      <div aria-hidden className="h-28 print:hidden" />
      <aside
        aria-label={t("install_title")}
        className="fixed inset-x-0 z-[35] mx-auto max-w-md px-3 print:hidden"
        style={{ bottom: "calc(4.5rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="rounded-2xl border border-border bg-card p-3.5 text-xs leading-snug shadow-soft">
          <div className="flex items-center gap-3">
            <img src="/icons/icon-192.png" alt="" className="h-10 w-10 shrink-0 rounded-xl" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-primary-dark">{t("install_title")}</p>
              {mode !== "ios" ? (
                <p>{t(mode === "play" ? "google_play" : "install_text")}</p>
              ) : (
                <p>
                  {t("install_ios_steps")}{" "}
                  <Share
                    aria-hidden
                    className="inline h-3.5 w-3.5 align-text-bottom text-primary"
                  />
                </p>
              )}
            </div>
          </div>
          {mode !== "ios" ? (
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={dismiss}
                className="rounded-xl border border-border px-3 py-2 font-bold text-primary-dark"
              >
                {t("install_later")}
              </button>
              {mode === "play" ? (
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={dismiss}
                  className="rounded-xl bg-primary px-3 py-2 text-center font-bold text-primary-foreground"
                >
                  {t("install_button")}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={install}
                  disabled={busy}
                  className="rounded-xl bg-primary px-3 py-2 font-bold text-primary-foreground disabled:opacity-60"
                >
                  {t("install_button")}
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={dismiss}
              className="mt-2.5 w-full rounded-xl border border-border px-3 py-2 font-bold text-primary-dark"
            >
              {t("install_ok")}
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
