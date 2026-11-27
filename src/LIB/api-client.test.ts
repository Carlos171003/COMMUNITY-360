import { beforeEach, describe, expect, it, vi } from "vitest";

const { refreshAccessToken, signOut } = vi.hoisted(() => ({
  refreshAccessToken: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("@/lib/neon-auth", () => ({ refreshAccessToken, signOut }));

import { getAnalytics } from "@/lib/api-client";

describe("API bearer authentication", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    refreshAccessToken.mockReset();
    vi.unstubAllGlobals();
  });

  it("recovers a missing cached JWT from Neon Auth", async () => {
    refreshAccessToken.mockImplementation(async () => {
      window.sessionStorage.setItem("community360.session", JSON.stringify({ accessToken: "fresh-token" }));
      return "fresh-token";
    });
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ total_miembros: 0 }));
    vi.stubGlobal("fetch", fetchMock);

    await getAnalytics();

    expect(refreshAccessToken).toHaveBeenCalledOnce();
    expect(new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get("Authorization")).toBe("Bearer fresh-token");
  });

  it("renews an expired JWT and retries the API request once", async () => {
    window.sessionStorage.setItem("community360.session", JSON.stringify({ accessToken: "expired-token" }));
    refreshAccessToken.mockImplementation(async () => {
      window.sessionStorage.setItem("community360.session", JSON.stringify({ accessToken: "renewed-token" }));
      return "renewed-token";
    });
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ error: "expired" }, { status: 401 }))
      .mockResolvedValueOnce(Response.json({ total_miembros: 3 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(getAnalytics()).resolves.toEqual({ total_miembros: 3 });

    expect(refreshAccessToken).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get("Authorization")).toBe("Bearer expired-token");
    expect(new Headers(fetchMock.mock.calls[1]?.[1]?.headers).get("Authorization")).toBe("Bearer renewed-token");
  });

  it("does not send the protected request when Neon Auth cannot provide a JWT", async () => {
    refreshAccessToken.mockRejectedValue(new Error("No active Neon session"));
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(getAnalytics()).rejects.toThrow("No se pudo obtener una sesión válida de Neon Auth");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("stops after one retry and keeps the cached session when the API still rejects it", async () => {
    window.sessionStorage.setItem("community360.session", JSON.stringify({ accessToken: "rejected-token" }));
    refreshAccessToken.mockResolvedValue("renewed-token");
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ error: "invalid token" }, { status: 401 }))
      .mockResolvedValueOnce(Response.json({ error: "invalid token" }, { status: 401 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(getAnalytics()).rejects.toThrow("invalid token");

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(refreshAccessToken).toHaveBeenCalledOnce();
    expect(window.sessionStorage.getItem("community360.session")).not.toBeNull();
  });
});
