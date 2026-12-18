import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/lib/i18n";

export const CONTACT_EMAIL = "ennodbelei75@gmail.com";

export function Mail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary underline">
      {CONTACT_EMAIL}
    </a>
  );
}

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  return (
    <AppShell title={title}>
      <article className="px-5 pt-5 pb-10 text-sm leading-relaxed text-foreground [&_h2]:mt-6 [&_h2]:text-base [&_h2]:font-extrabold [&_h2]:text-primary-dark [&_h3]:mt-4 [&_h3]:font-bold [&_li]:mt-1 [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 print:px-0 print:text-[11pt]">
        <h1 className="text-xl font-extrabold text-primary-dark">{title}</h1>
        <p className="text-xs text-muted-foreground">
          PharmaGarde · Dernière mise à jour : {updated}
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
