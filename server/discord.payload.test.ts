import { describe, expect, it } from "vitest";
import { buildDiscordPayload } from "./discord";

describe("buildDiscordPayload", () => {
  it("creates a pending application notification with the team reference", () => {
    const payload = buildDiscordPayload({ type: "new", referenceCode: "RG-ABC123", teamName: "Wolf Company", captainName: "Captain", captainEmail: "captain@team.gg", tournamentName: "WOW S04" });
    expect(payload.username).toContain("RG MAESTRO");
    expect(payload.embeds[0]?.title).toBe("NEW TEAM APPLICATION");
    expect(payload.embeds[0]?.fields).toEqual(expect.arrayContaining([{ name: "REFERENCE", value: "RG-ABC123", inline: true }, { name: "STATUS", value: "PENDING", inline: true }]));
  });

  it("uses distinct decision states", () => {
    expect(buildDiscordPayload({ type: "approved", referenceCode: "RG-1", teamName: "A", captainName: "B", captainEmail: "b@a.co", tournamentName: "C" }).embeds[0]?.title).toBe("TEAM APPLICATION APPROVED");
    expect(buildDiscordPayload({ type: "rejected", referenceCode: "RG-2", teamName: "A", captainName: "B", captainEmail: "b@a.co", tournamentName: "C", note: "Incomplete roster" }).embeds[0]?.fields).toEqual(expect.arrayContaining([{ name: "NOTE", value: "Incomplete roster", inline: false }]));
  });
});
