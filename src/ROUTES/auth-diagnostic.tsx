import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { authClient } from "@/lib/neon-auth";

type Diagnostic = {
  issuer: string | null;
  audienceExists: boolean;
  audience: string | string[] | null;
  algorithm: string | null;
  expiresAt: string | null;
  expired: boolean | null;
  subjectExists: boolean;
  signatureStatus: "valid" | "invalid" | "unavailable";
  issuerMatchesConfiguredIssuer: boolean | null;
  issuerMatchesBaseUrlOrigin: boolean | null;
};

export const Route = createFileRoute("/auth-diagnostic")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound();
  },
  component: AuthDiagnosticPage,
});

function AuthDiagnosticPage() {
  const [result, setResult] = useState<Diagnostic | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const inspectSession = async () => {
    setLoading(true);
    setMessage("");
    setResult(null);
    try {
      const { data, error } = await authClient.getSession();
      const token = data?.session?.token;
      if (error || !token) {
        setMessage("No se encontró una sesión de Neon Auth activa en este navegador.");
        return;
      }

      const response = await fetch("/API/DEV/auth-diagnostic", {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
      const body = await response.json().catch(() => null) as Diagnostic | { error?: string } | null;
      if (!response.ok || !body || !("signatureStatus" in body)) {
        setMessage(body && "error" in body && body.error
          ? body.error
          : "No se pudo completar el diagnóstico local.");
        return;
      }
      setResult(body);
    } catch {
      setMessage("No se pudo completar el diagnóstico local. Revisa que la app esté ejecutándose en desarrollo.");
    } finally {
      setLoading(false);
    }
  };

  const rows: [string, string][] = result ? [
    ["Issuer (iss)", result.issuer ?? "No existe"],
    ["Audience (aud)", result.audienceExists ? JSON.stringify(result.audience) : "No existe"],
    ["Algoritmo (alg)", result.algorithm ?? "No existe"],
    ["Expiración", result.expiresAt
      ? `${result.expiresAt}${result.expired ? " (expirado)" : " (vigente)"}`
      : "No existe"],
    ["Subject (sub)", result.subjectExists ? "Presente" : "Ausente"],
    ["Firma contra JWKS", result.signatureStatus === "valid"
      ? "Válida"
      : result.signatureStatus === "invalid" ? "Inválida" : "No se pudo verificar"],
    ["iss = NEON_AUTH_ISSUER", matchLabel(result.issuerMatchesConfiguredIssuer)],
    ["iss = origen de NEON_AUTH_BASE_URL", matchLabel(result.issuerMatchesBaseUrlOrigin)],
  ] : [];

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-10 md:px-8">
      <header className="space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">Solo desarrollo local</p>
        <h1 className="text-3xl font-bold">Diagnóstico de Neon Auth</h1>
        <p className="text-sm text-muted-foreground">
          Inspecciona los claims permitidos y verifica la firma del JWT con el JWKS configurado en el servidor.
          El token se mantiene en memoria durante la consulta y no se muestra ni se guarda en archivos.
        </p>
      </header>

      <section className="space-y-4 rounded-xl border bg-card p-5 shadow-sm">
        <button
          type="button"
          onClick={inspectSession}
          disabled={loading}
          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Inspeccionando sesión…" : "Inspeccionar sesión actual"}
        </button>

        {message && <p role="status" className="text-sm text-destructive">{message}</p>}

        {result && (
          <>
            {result.signatureStatus !== "valid" && (
              <p role="status" className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-sm">
                Los claims mostrados no tienen una firma verificada. No los uses como prueba de identidad.
              </p>
            )}
            <dl className="divide-y rounded-lg border">
              {rows.map(([label, value]) => (
                <div key={label} className="grid gap-1 px-3 py-3 sm:grid-cols-[230px_1fr]">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="break-all font-mono text-sm">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted-foreground">
              El diagnóstico no consulta la base de datos ni modifica la sesión. No compartas registros de Network: la solicitud contiene el Bearer token.
            </p>
          </>
        )}
      </section>
    </main>
  );
}

function matchLabel(value: boolean | null) {
  return value === null ? "Configuración ausente o no válida" : value ? "Sí" : "No";
}
