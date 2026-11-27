import { beforeEach, describe, expect, it, vi } from "vitest";

const { refreshAccessToken, signOut } = vi.hoisted(() => ({
  refreshAccessToken: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("./neon-auth", () => ({ refreshAccessToken, signOut }));

import { getAnalytics } from "./api-client";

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
});
