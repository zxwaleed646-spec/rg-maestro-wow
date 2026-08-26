import { describe, expect, it } from "vitest";
import { assertRoleChange, tournamentAdminInputSchema } from "./admin-validation";

describe("admin validation", () => {
  const valid = { name: "WOW League S05", slug: "wow-league-s05", blurb: "A tactical season for the next generation of teams.", sponsorName: "Maestro Games", casterName: "Maestro Cast", maxTeams: 25, status: "open" as const, startsAt: "2026-10-01T19:00:00.000Z" };
  it("accepts valid tournament settings and rejects unsafe slugs", () => {
    expect(tournamentAdminInputSchema.safeParse(valid).success).toBe(true);
    expect(tournamentAdminInputSchema.safeParse({ ...valid, slug: "WOW S05" }).success).toBe(false);
    expect(tournamentAdminInputSchema.safeParse({ ...valid, maxTeams: 0 }).success).toBe(false);
    expect(tournamentAdminInputSchema.safeParse({ ...valid, status: "live" }).success).toBe(false);
    expect(tournamentAdminInputSchema.safeParse({ ...valid, startsAt: "not-a-date" }).success).toBe(false);
  });
  it("protects the project owner from downgrade", () => {
    expect(assertRoleChange("owner-1", "owner-1", "admin")).toBe("admin");
    expect(() => assertRoleChange("owner-1", "owner-1", "user")).toThrow("Owner role cannot be downgraded");
    expect(assertRoleChange("member-1", "owner-1", "admin")).toBe("admin");
  });
});
