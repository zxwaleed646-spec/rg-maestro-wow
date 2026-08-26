import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function context(role: "admin" | "user"): TrpcContext {
  const now = new Date();
  return {
    user: { id: role === "admin" ? 2 : 3, openId: `${role}-test`, name: role, email: `${role}@example.com`, loginMethod: "test", role, createdAt: now, updatedAt: now, lastSignedIn: now },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("member role procedure authorization", () => {
  it("rejects a non-admin before accessing member data", async () => {
    const caller = appRouter.createCaller(context("user"));
    await expect(caller.tournaments.adminSetMemberRole({ id: 999999999, role: "admin" })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("allows an admin through the authorization guard", async () => {
    const caller = appRouter.createCaller(context("admin"));
    await expect(caller.tournaments.adminSetMemberRole({ id: 999999999, role: "admin" })).rejects.not.toMatchObject({ code: "FORBIDDEN" });
  });
});
