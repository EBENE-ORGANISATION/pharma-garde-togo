import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Enrolement = { id: string; qr: string; secret: string };

/** Second facteur (TOTP) : saisie du code, ou activation si aucun facteur n'est encore vérifié. */
export function DoubleAuth({ onSignOut }: { onSignOut: () => void }) {
  // undefined : pas encore chargé (ou erreur) ; null : aucun facteur vérifié.
  const [factorId, setFactorId] = useState<string | null | undefined>(undefined);
  const [enrolement, setEnrolement] = useState<Enrolement | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Lit l'état réel côté serveur. Lève une erreur plutôt que de laisser croire qu'il n'y a rien.
  const lireFacteurs = useCallback(async () => {
    const { data, error } = await supabase.auth.mfa.listFactors();
    if (error) throw error;
    const totp = data.totp[0]; // facteurs vérifiés seulement
    if (!totp && data.all.some((f) => f.status === "verified")) {
      throw new Error("Un autre type de second facteur est déjà actif sur ce compte.");
    }
    setFactorId(totp?.id ?? null);
    return { totp, all: data.all };
  }, []);

  const executer = useCallback(async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
    setBusy(false);
  }, []);

  useEffect(() => {
    void executer(lireFacteurs);
  }, [executer, lireFacteurs]);

  const activer = () =>
    executer(async () => {
      const { totp, all } = await lireFacteurs();
      if (totp) return;
      // Restes d'une activation abandonnée.
      for (const f of all.filter((f) => f.factor_type === "totp")) {
        const { error } = await supabase.auth.mfa.unenroll({ factorId: f.id });
        if (error) throw error;
      }
      const { data, error } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        issuer: "PharmaGarde",
      });
      if (error) throw error;
      setEnrolement({ id: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
    });

  const idAVerifier = factorId ?? enrolement?.id;
  const codeNet = code.replace(/\s/g, "");

  const verifier = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idAVerifier) return;
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId: idAVerifier,
      code: codeNet,
    });
    // Succès : la nouvelle session fait passer AdminPage à la suite ; le formulaire reste bloqué.
    if (!error) return;
    setError(
      error.code === "mfa_verification_failed" ? "Code incorrect ou expiré." : error.message,
    );
    setCode("");
    setBusy(false);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 py-6">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-border bg-card p-6 shadow-card">
        <h1 className="text-lg font-bold">Double authentification</h1>

        {enrolement && !factorId && (
          <div className="space-y-3 text-sm">
            <p>
              1. Scannez ce QR code avec une appli de codes (Google Authenticator, Microsoft
              Authenticator…).
            </p>
            <img
              src={enrolement.qr}
              alt="QR code d'activation"
              className="mx-auto h-48 w-48 rounded-lg bg-white p-2"
            />
            <p>
              2. Gardez cette clé de secours dans un gestionnaire de mots de passe. Elle ne sera
              plus affichée.
            </p>
            <p className="select-all break-all rounded-lg bg-muted p-3 font-mono text-xs">
              {enrolement.secret}
            </p>
            <p>3. Saisissez le code affiché par l'appli.</p>
          </div>
        )}

        {idAVerifier ? (
          <form onSubmit={verifier} className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="code-totp" className="text-xs font-semibold text-muted-foreground">
                Code à 6 chiffres
              </label>
              <Input
                id="code-totp"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                disabled={busy}
                autoFocus
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy || !/^\d{6}$/.test(codeNet)}>
              {busy ? "Vérification…" : "Valider"}
            </Button>
          </form>
        ) : factorId === null ? (
          <>
            <p className="text-sm text-muted-foreground">
              L'accès à l'administration demande un code en plus du mot de passe.
            </p>
            <Button className="w-full" onClick={activer} disabled={busy}>
              {busy ? "…" : "Activer la double authentification"}
            </Button>
          </>
        ) : busy ? (
          <p className="text-sm text-muted-foreground">Chargement…</p>
        ) : (
          <Button className="w-full" onClick={() => executer(lireFacteurs)}>
            Réessayer
          </Button>
        )}

        {error && (
          <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>
        )}
        <Button variant="outline" className="w-full" onClick={onSignOut}>
          Se déconnecter
        </Button>
      </div>
    </div>
  );
}
