import { createRemoteJWKSet, jwtVerify } from "jose";

export const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
};

export function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: CORS });
}

export const preflight = () => new Response(null, { status: 204, headers: CORS });

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;
function neonJwks() {
  const jwksUrl = process.env["NEON_AUTH_JWKS_URL"];
  if (!jwksUrl) throw new Error("Falta NEON_AUTH_JWKS_URL para validar sesiones de Neon Auth.");
  jwks ??= createRemoteJWKSet(new URL(jwksUrl));
  return jwks;
}

export async function requireUser(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token) return { error: json({ error: "No autorizado: falta el token Bearer" }, 401) } as const;

  try {
    const authBaseUrl = process.env["NEON_AUTH_BASE_URL"];
    if (!authBaseUrl) throw new Error("Falta NEON_AUTH_BASE_URL para validar sesiones de Neon Auth.");
    const expectedOrigin = new URL(authBaseUrl).origin;
    const { payload } = await jwtVerify(token, neonJwks(), {
      algorithms: ["EdDSA"],
      issuer: expectedOrigin,
    });
    if (typeof payload.sub !== "string" || !payload.sub) {
      return { error: json({ error: "Token inválido: falta el usuario" }, 401) } as const;
    }
    return { user: { id: payload.sub, email: typeof payload["email"] === "string" ? payload["email"] : undefined }, payload } as const;
  } catch {
    return { error: json({ error: "Token de Neon Auth inválido o expirado" }, 401) } as const;
  }
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}
