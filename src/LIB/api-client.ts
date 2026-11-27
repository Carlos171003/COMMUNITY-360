




import type { Interaccion, UsuarioResumen } from "./analytics";
import { refreshAccessToken, signOut } from "./neon-auth";
export { signOut };

const SESSION_KEY = "community360.session";

const apiBase = "";
const apiRoutes = {
  interactions: "/API/PUBLIC/INTERACCIONES/?limit=1000",
  analytics: "/API/PUBLIC/analitica",
};

export type Session = { accessToken: string; email?: string };

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.sessionStorage.getItem(SESSION_KEY);
    return value ? (JSON.parse(value) as Session) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window !== "undefined") window.sessionStorage.removeItem(SESSION_KEY);
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const send = (accessToken?: string) => {
    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (init.body) headers.set("Content-Type", "application/json");
    if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
    else headers.delete("Authorization");
    return fetch(`${apiBase}${path}`, { ...init, headers });
  };

  let session = getSession();
  if (!session?.accessToken) {
    try {
      await refreshAccessToken();
      session = getSession();
    } catch {
      // Let the authenticated API return its usual 401 when no Neon session exists.
    }
  }
  let response = await send(session?.accessToken);
  if (response.status === 401) {
    try {
      response = await send(await refreshAccessToken());
    } catch {
      clearSession();
    }
  }
  if (!response.ok) {
    if (response.status === 401) clearSession();
    const body = await response.json().catch(() => null) as { message?: string; error?: string } | null;
    throw new Error(body?.message ?? body?.error ?? `Error ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export type HistoricalData = {
  total_miembros: number;
  tasa_riesgo: number;
  riesgo_total: number;
  tasa_activos: number;
  pct_consentimiento: number;
  por_estatus: { nombre: string; valor: number }[];
  por_plataforma: { nombre: string; valor: number }[];
  por_interes: { nombre: string; valor: number }[];
  por_edad: { nombre: string; valor: number }[];
  actividad_mensual: { mes: string; valor: number }[];
  pct_artistas: number;
  sentimiento_promedio: number;
  usuarios_riesgo: { id_usuario: string; alias: string; interes: string | null; mensajes_30d: number | null; ultima_actividad: string | null }[];
  cuarentena_total: number;
  usuarios: Omit<UsuarioResumen, "estado" | "pais">[];
  bitacora: EtlRun[];
  cuarentena: EtlRejection[];
};

export type EtlRun = { id: number; etapa: string; archivo: string | null; recibidos: number | null; aceptados: number | null; transformados: number | null; rechazados: number | null; detalle: unknown; createdAt: string };
export type EtlRejection = { id_interaccion: string; motivo: string; createdAt: string };

export const getInteractions = () => request<{
  datos: Interaccion[];
  total: number;
  filtros: { canales: string[]; tipos: string[] };
}>(apiRoutes.interactions);
export const getAnalytics = () => request<HistoricalData>(apiRoutes.analytics);
