import { beforeEach, describe, expect, it, vi } from "vitest";

const { signInEmail, tokenSession, signOutRequest, getSession, adapterFactory } = vi.hoisted(() => ({
  signInEmail: vi.fn(),
  tokenSession: vi.fn(),
  signOutRequest: vi.fn(),
  getSession: vi.fn(),
  adapterFactory: vi.fn((options: unknown) => ({ options })),
}));

vi.mock("@neon/auth", () => ({
  createAuthClient: vi.fn(() => ({
    getSession: tokenSession,
    signIn: { email: signInEmail },
    signOut: signOutRequest,
    useSession: vi.fn(),
  })),
}));
vi.mock("@neon/auth/react/adapters", () => ({ BetterAuthReactAdapter: adapterFactory }));

describe("Neon Auth login flow", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("VITE_NEON_AUTH_URL", "https://auth.example.test/database/auth");
    window.sessionStorage.clear();
    signInEmail.mockReset();
    tokenSession.mockReset();
    signOutRequest.mockReset();
    adapterFactory.mockClear();
  });

  it("sends cross-origin credentials and stores the JWT from getSession after login", async () => {
    signInEmail.mockResolvedValue({ data: { user: { email: "user@example.test" } }, error: null });
    tokenSession.mockResolvedValue({
      data: { session: { token: "safe-test-token" }, user: { email: "user@example.test" } },
      error: null,
    });
    const { signIn } = await import("@/lib/neon-auth");

    await signIn("user@example.test", "test-password");

    expect(adapterFactory).toHaveBeenCalledWith({ fetchOptions: { credentials: "include" } });
    expect(tokenSession).toHaveBeenCalledOnce();
    expect(window.sessionStorage.getItem("community360.session")).toBe(
      JSON.stringify({ accessToken: "safe-test-token", email: "user@example.test" }),
    );
  });

  it("removes the local token only after Neon Auth confirms sign-out", async () => {
    signOutRequest.mockResolvedValue({ error: null });
    window.sessionStorage.setItem("community360.session", JSON.stringify({ accessToken: "safe-test-token" }));
    const { signOut } = await import("@/lib/neon-auth");

    await signOut();

    expect(signOutRequest).toHaveBeenCalledOnce();
    expect(window.sessionStorage.getItem("community360.session")).toBeNull();
  });
});

describe("authenticated route guard", () => {
  beforeEach(() => getSession.mockReset());

  it("allows a saved session through the protected route", async () => {
    getSession.mockReturnValue({ accessToken: "safe-test-token" });
    vi.doMock("@/lib/api-client", () => ({ getSession }));
    const { Route } = await import("@/ROUTES/_AUTHENTICATED/route");
    const beforeLoad = Route.options.beforeLoad as () => { session: { accessToken: string } };

    expect(beforeLoad()).toEqual({ session: { accessToken: "safe-test-token" } });
  });

  it("redirects when no session exists", async () => {
    getSession.mockReturnValue(null);
    vi.doMock("@/lib/api-client", () => ({ getSession }));
    const { Route } = await import("@/ROUTES/_AUTHENTICATED/route");
    const beforeLoad = Route.options.beforeLoad as () => unknown;

    expect(() => beforeLoad()).toThrow();
  });
});
