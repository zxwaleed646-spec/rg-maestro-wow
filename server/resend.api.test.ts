import { describe, expect, it } from "vitest";

describe("Resend configuration", () => {
  it("accepts the configured API key without sending mail", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    expect(apiKey, "RESEND_API_KEY must be configured").toMatch(/^re_/);
    expect(from, "EMAIL_FROM must be configured").toMatch(/<[^>]+@[^>]+>/);
    const response = await fetch("https://api.resend.com/domains", { headers: { Authorization: `Bearer ${apiKey}` } });
    expect(response.status).not.toBe(401);
    expect(response.status).not.toBe(403);
  }, 15_000);
});
