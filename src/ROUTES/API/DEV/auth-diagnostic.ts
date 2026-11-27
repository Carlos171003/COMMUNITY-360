import { createFileRoute } from "@tanstack/react-router";
import { compactVerify, createRemoteJWKSet, decodeJwt, decodeProtectedHeader } from "jose";

let cachedJwksUrl: string | undefined;
let cachedJwks: ReturnType<typeof createRemoteJWKSet> | undefined;

function getJwks() {
  const url = process.env["NEON_AUTH_JWKS_URL"];
  if (!url) throw new Error("JWKS_CONFIG_MISSING");
  if (url !== cachedJwksUrl) {
    cachedJwks = createRemoteJWKSet(new URL(url));
    cachedJwksUrl = url;
  }
  return cachedJwks!;
}

export const Route = createFileRoute("/API/DEV/auth-diagnostic")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!import.meta.env.DEV) return new Response(null, { status: 404 });

        const authorization = request.headers.get("authorization") ?? "";
        const token = authorization.toLowerCase().startsWith("bearer ")
          ? authorization.slice(7).trim()
          : "";
        if (!token) return diagnosticJson({ error: "Falta la sesión Bearer." }, 401);

        let header: ReturnType<typeof decodeProtectedHeader>;
        let claims: ReturnType<typeof decodeJwt>;
        try {
          header = decodeProtectedHeader(token);
          claims = decodeJwt(token);
        } catch {
          return diagnosticJson({ error: "La sesión no contiene un JWT válido para inspeccionar." }, 400);
        }

        let signatureStatus: "valid" | "invalid" | "unavailable" = "unavailable";
        try {
          await compactVerify(token, getJwks(), { algorithms: ["EdDSA"] });
          signatureStatus = "valid";
        } catch (error) {
          const code = error && typeof error === "object" && "code" in error
            ? String(error.code)
            : "";
          if ([
            "ERR_JWS_SIGNATURE_VERIFICATION_FAILED",
            "ERR_JWS_INVALID",
            "ERR_JWKS_NO_MATCHING_KEY",
            "ERR_JOSE_ALG_NOT_ALLOWED",
          ].includes(code)) {
            signatureStatus = "invalid";
          }
        }

        const issuer = typeof claims.iss === "string" ? claims.iss.slice(0, 512) : null;
        const hasAudience = Object.prototype.hasOwnProperty.call(claims, "aud");
        const audience = normalizeAudience(claims.aud);
        const exp = typeof claims.exp === "number" && Number.isFinite(claims.exp)
          ? claims.exp
          : null;
        const configuredIssuer = process.env["NEON_AUTH_ISSUER"]?.trim() || null;
        const baseUrl = process.env["NEON_AUTH_BASE_URL"]?.trim();
        const baseOrigin = baseUrl ? safeOrigin(baseUrl) : null;

        return diagnosticJson({
          issuer,
          audienceExists: hasAudience,
          audience,
          algorithm: typeof header.alg === "string" ? header.alg : null,
          expiresAt: exp === null ? null : safeIsoDate(exp),
          expired: exp === null ? null : exp <= Date.now() / 1000,
          subjectExists: typeof claims.sub === "string" && claims.sub.length > 0,
          signatureStatus,
          issuerMatchesConfiguredIssuer: issuer !== null && configuredIssuer !== null
            ? issuer === configuredIssuer
            : null,
          issuerMatchesBaseUrlOrigin: issuer !== null && baseOrigin !== null
            ? issuer === baseOrigin
            : null,
        });
      },
    },
  },
});

function normalizeAudience(value: unknown): string | string[] | null {
  if (typeof value === "string") return value.slice(0, 512);
  if (Array.isArray(value)) {
    return value.slice(0, 10).filter((item): item is string => typeof item === "string")
      .map((item) => item.slice(0, 512));
  }
  return null;
}

function safeOrigin(value: string): string | null {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

function safeIsoDate(seconds: number): string | null {
  try {
    return new Date(seconds * 1000).toISOString();
  } catch {
    return null;
  }
}

function diagnosticJson(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
