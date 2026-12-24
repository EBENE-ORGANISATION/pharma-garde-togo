import { AlertTriangle } from "lucide-react";
import { periodeGarde } from "@/lib/horaires";
import { useLang } from "@/lib/i18n";

/** Avertissement affiché quand la liste de garde n'est plus celle de la semaine. */
export function GardePerimee({ semaine }: { semaine: string | null }) {
  const { t, lang } = useLang();
  const date =
    semaine &&
    periodeGarde(semaine).debut.toLocaleDateString(lang, {
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    });
  return (
    <div
      role="alert"
      className="mx-4 mt-4 flex gap-2.5 rounded-2xl border border-emergency bg-card px-3.5 py-3 text-sm leading-snug text-foreground"
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-emergency" />
      <div>
        <p className="font-bold text-emergency">{t("stale_title")}</p>
        <p className="mt-0.5">
          {date && `${t("stale_week")} ${date}. `}
          {t("stale_text")}
        </p>
      </div>
    </div>
  );
}
