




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
    const session = value ? (JSON.parse(value) as Partial<Session>) : null;
    return typeof session?.accessToken === "string" && session.accessToken.length > 0
      ? {
          accessToken: session.accessToken,
          ...(typeof session.email === "string" ? { email: session.email } : {}),
        }
      : null;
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

  const getRequiredToken = async () => {
    const cachedToken = getSession()?.accessToken;
    if (cachedToken) return cachedToken;
    try {
      const token = await refreshAccessToken();
      if (typeof token === "string" && token.length > 0) return token;
    } catch (error) {
      throw new Error("No se pudo obtener una sesión válida de Neon Auth. Inicia sesión nuevamente.", { cause: error });
    }
    throw new Error("No se pudo obtener una sesión válida de Neon Auth. Inicia sesión nuevamente.");
  };

  let token = await getRequiredToken();
  let response = await send(token);
  if (response.status === 401) {
    try {
      token = await refreshAccessToken();
      if (!token) throw new Error("Neon Auth no devolvió un token.");
      response = await send(token);
    } catch (error) {
      throw new Error("La API rechazó la sesión y no fue posible renovar el token.", { cause: error });
    }
  }
  if (!response.ok) {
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
