import { createAuthClient } from "@neon/auth";
import { BetterAuthReactAdapter } from "@neon/auth/react/adapters";

const SESSION_KEY = "community360.session";
const neonAuthUrl = import.meta.env["VITE_NEON_AUTH_URL"];

// Neon Auth is hosted by Neon. This URL is public, unlike DATABASE_URL.
// The fallback keeps Vite able to load the login page and gives a clear error on submit.
export const authClient = createAuthClient(
  neonAuthUrl ?? "http://localhost:9999",
  {
    adapter: BetterAuthReactAdapter({
      fetchOptions: { credentials: "include" },
    }),
  }
);

function requireConfiguredAuth() {
  if (!neonAuthUrl) {
    throw new Error("Falta VITE_NEON_AUTH_URL. Configura la URL de Neon Auth para usar registro e inicio de sesión.");
  }
}

function authErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error && typeof error.message === "string") {
    return error.message;
  }
  return fallback;
}

async function saveAccessToken(email: string) {
  const { data, error } = await authClient.getSession();
  const token = data?.session?.token;
  if (error || !token) {
    throw new Error(authErrorMessage(error, "No fue posible crear la sesión."));
  }
  window.sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ accessToken: token, email }),
  );
  return token;
}

// Neon Auth owns the refreshable session. Re-read its JWT when the local API
// cache is missing or the API rejects an expired token. Never log the token.
export async function refreshAccessToken() {
  requireConfiguredAuth();
  let email = "";
  try {
    const stored = window.sessionStorage.getItem(SESSION_KEY);
    email = stored ? (JSON.parse(stored) as { email?: string }).email ?? "" : "";
  } catch {
    // The API request will report the normal authorization error if storage is unavailable.
  }
  return saveAccessToken(email);
}

export async function signUp(email: string, password: string, name: string) {
  requireConfiguredAuth();
  const { data, error } = await authClient.signUp.email({ email, password, name });
  if (error) throw new Error(authErrorMessage(error, "No fue posible crear la cuenta."));
  try {
    await saveAccessToken(data?.user.email ?? email);
    return { data, sessionCreated: true };
  } catch {
    // Branches that require email verification create the user before issuing a session.
    return { data, sessionCreated: false };
  }
}

export async function signIn(email: string, password: string) {
  requireConfiguredAuth();
  const { data, error } = await authClient.signIn.email({ email, password });
  if (error) throw new Error(authErrorMessage(error, "Correo o contraseña incorrectos."));
  await saveAccessToken(data?.user.email ?? email);
  return data;
}

export async function signOut() {
  const { error } = await authClient.signOut();
  if (error) throw new Error(authErrorMessage(error, "No fue posible cerrar sesión."));
  window.sessionStorage.removeItem(SESSION_KEY);
}

export const useSession = () => authClient.useSession();

export async function getCurrentUser() {
  requireConfiguredAuth();
  const { data, error } = await authClient.getSession();
  if (error) throw new Error(authErrorMessage(error, "No fue posible leer la sesión."));
  return data?.user ?? null;
}
