import { describe, expect, it } from "vitest";
import { applicationInputSchema, assertStatusTransition, isAllowedLogo } from "./application-validation";

describe("application validation", () => {
  it("requires team, captain, email, and a positive tournament id", () => {
    expect(applicationInputSchema.safeParse({ tournamentId: 1, teamName: "Wolf", captainName: "Ace", captainEmail: "ace@team.gg" }).success).toBe(true);
    expect(applicationInputSchema.safeParse({ tournamentId: 0, teamName: "W", captainName: "A", captainEmail: "bad" }).success).toBe(false);
  });

  it("only allows approved image types below the 2MB limit", () => {
    expect(isAllowedLogo("image/png", 1000)).toBe(true);
    expect(isAllowedLogo("image/svg+xml", 1000)).toBe(false);
    expect(isAllowedLogo("image/jpeg", 2_000_001)).toBe(false);
  });

  it("only permits a pending application to receive a final decision", () => {
    expect(assertStatusTransition("pending", "approved")).toBe("approved");
    expect(() => assertStatusTransition("approved", "rejected")).toThrow("Only pending applications can be decided");
  });
});
