import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/lib/i18n";

export const LEGAL_UPDATED = "28 novembre 2026";
export const CONTACT_EMAIL = "nodbelei@gmail.com";

export function Mail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary underline">
      {CONTACT_EMAIL}
    </a>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <AppShell title={title}>
      <article className="px-5 pt-5 pb-10 text-sm leading-relaxed text-foreground [&_h2]:mt-6 [&_h2]:text-base [&_h2]:font-extrabold [&_h2]:text-primary-dark [&_h3]:mt-4 [&_h3]:font-bold [&_li]:mt-1 [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 print:px-0 print:text-[11pt]">
        <h1 className="text-xl font-extrabold text-primary-dark">{title}</h1>
        <p className="text-xs text-muted-foreground">
          PharmaGarde · Dernière mise à jour : {LEGAL_UPDATED}
        </p>
        {lang === "en" && (
          <p className="rounded-lg bg-muted/60 p-2 text-xs">
            This document is available in French only.
          </p>
        )}
        {children}
      </article>
    </AppShell>
  );
}
