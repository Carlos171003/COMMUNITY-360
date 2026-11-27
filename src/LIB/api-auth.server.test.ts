import { beforeEach, describe, expect, it, vi } from "vitest";

const { createRemoteJWKSet, jwtVerify } = vi.hoisted(() => ({
  createRemoteJWKSet: vi.fn(() => ({ keys: [] })),
  jwtVerify: vi.fn(),
}));

vi.mock("jose", () => ({ createRemoteJWKSet, jwtVerify }));

import { requireUser } from "@/lib/api-auth.server";

describe("Neon Auth API verification", () => {
  beforeEach(() => {
    process.env["NEON_AUTH_BASE_URL"] = "https://auth.example.test/database/auth";
    process.env["NEON_AUTH_JWKS_URL"] = "https://auth.example.test/database/auth/.well-known/jwks.json";
    jwtVerify.mockReset();
    createRemoteJWKSet.mockClear();
  });

  it("rejects requests without a Bearer token before verification", async () => {
    const result = await requireUser(new Request("https://app.example.test/API/PUBLIC/analitica"));

    expect("error" in result).toBe(true);
    if ("error" in result) expect(result.error.status).toBe(401);
    expect(jwtVerify).not.toHaveBeenCalled();
  });

  it("checks the signature with the configured JWKS, EdDSA, and issuer origin", async () => {
    jwtVerify.mockResolvedValue({ payload: { sub: "user-123", email: "user@example.test" } });
    const request = new Request("https://app.example.test/API/PUBLIC/analitica", {
      headers: { Authorization: "Bearer safe-test-token" },
    });

    const result = await requireUser(request);

    expect("user" in result).toBe(true);
    expect(createRemoteJWKSet).toHaveBeenCalledWith(
      new URL("https://auth.example.test/database/auth/.well-known/jwks.json"),
    );
    expect(jwtVerify).toHaveBeenCalledWith("safe-test-token", expect.anything(), {
      algorithms: ["EdDSA"],
      issuer: "https://auth.example.test",
    });
  });
});
