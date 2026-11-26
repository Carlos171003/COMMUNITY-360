import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "API y fórmulas · Community 360" },
      { name: "description", content: "Endpoints REST, WebSockets y definición matemática de los indicadores." },
      { property: "og:title", content: "API y fórmulas · Community 360" },
      { property: "og:description", content: "Endpoints REST, WebSockets y definición matemática de los indicadores." },
    ],
  }),
  component: Docs,
});

const EP: [string, string, string][] = [
  ["GET", "/API/PUBLIC/INTERACCIONES/", "?limit=1000 → { datos: Interaccion[] }. 200 / 401"],
  ["GET", "/API/PUBLIC/analitica", "Resumen histórico del padrón, cuarentena y seguimiento. 200 / 401"],
  ["POST", "/API/PUBLIC/ETL/cargar", "Carga idempotente del dataset depurado. 201 / 400 / 401"],
];

const Code = ({ children }: { children: ReactNode }) => <pre className="overflow-x-auto rounded-md border bg-muted p-4 font-mono text-xs leading-relaxed">{children}</pre>;

function Docs() {
  return (
    <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 md:px-8">
      <div>
        <Link to="/dashboard" className="font-mono text-xs text-primary">← Dashboard</Link>
        <h1 className="mt-2 text-4xl font-bold">API y fórmulas</h1>
        <p className="mt-2 text-muted-foreground">El inicio de sesión usa Neon Auth. Los endpoints de datos validan el token y consultan Neon mediante el backend.</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Endpoints REST</h2>
        <div className="divide-y rounded-lg border bg-card">
          {EP.map(([m, p, d]) => (
            <div key={m + p} className="grid gap-1 p-3 md:grid-cols-[110px_300px_1fr]">
              <span className="font-mono text-xs font-semibold text-primary">{m}</span><span className="font-mono text-xs">{p}</span><span className="text-sm text-muted-foreground">{d}</span>
            </div>
          ))}
        </div>
        <h3 className="pt-2 font-semibold">Contrato para Postman (crear)</h3>
        <Code>{`POST /API/PUBLIC/INTERACCIONES/
Authorization: Bearer <token>
Content-Type: application/json

{
  "id_usuario": "U000001",
  "canal": "Discord",
  "tipo": "comentario",
  "texto": "¡Qué buena convención!",
  "tema": "eventos_convenciones",
  "sentimiento": 0.8,
  "dispositivo": "Android",
  "etiquetas": ["evento", "arte"]
}`}</Code>
        <p className="text-sm text-muted-foreground">Valores válidos — canal: Telegram, Facebook, Instagram, TikTok, Twitter/X, Discord · tipo: mensaje, comentario, reaccion, respuesta_encuesta, rsvp_evento · sentimiento entre -1 y 1. Si el usuario no dio consentimiento, la base de datos borra país, estado y ciudad automáticamente.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Configuración del frontend</h2>
        <p className="text-sm text-muted-foreground">Configura <code className="font-mono text-primary">DATABASE_URL</code> y <code className="font-mono text-primary">NEON_AUTH_JWKS_URL</code> en el servidor, y <code className="font-mono text-primary">VITE_NEON_AUTH_URL</code> para Neon Auth en el navegador. La conexión SQL nunca sale del backend.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">WebSockets</h2>
        <p className="text-sm text-muted-foreground">El dashboard se suscribe a los cambios (INSERT, UPDATE, DELETE) de la tabla de interacciones por un canal WebSocket. Cada evento se aplica al conjunto vigente en memoria y los indicadores se recalculan; una eliminación resta el registro y una modificación reemplaza sus valores.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Definición de indicadores</h2>
        <p className="text-sm text-muted-foreground">Sea I el conjunto vigente de interacciones, n = |I| y s<sub>i</sub> el sentimiento de i (solo las que lo tienen).</p>
        <Code>{`Total                 = n
Usuarios únicos       = |{ id_usuario(i) : i ∈ I }|
Sentimiento promedio  = Σ s_i / |S|
% negativas           = |{ s_i < -0.2 }| / |S| × 100
% positivas           = |{ s_i >  0.2 }| / |S| × 100
Reacciones promedio   = Σ reacciones_i / n
Mapa de calor[d][h]   = |{ i : díaSemana(t_i − 6h) = d, ⌊hora(t_i − 6h)/3⌋ = h }|

Histórico (padrón U, N = |U|):
Tasa de riesgo        = |{ u : estatus = en_riesgo }| / N × 100
Tasa de activos       = |{ u : estatus = activo }| / N × 100
% consentimiento      = |{ u : consentimiento = sí }| / N × 100
Ubicación por estado  = solo usuarios con consentimiento`}</Code>
      </section>
    </main>
  );
}
