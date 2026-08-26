import { describe, expect, it } from "vitest";

describe("Discord webhook configuration", () => {
  it("accepts the configured webhook endpoint without posting a message", async () => {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    expect(webhookUrl, "DISCORD_WEBHOOK_URL must be configured").toMatch(/^https:\/\/([a-z0-9-]+\.)?discord(?:app)?\.com\/api\/webhooks\//);

    const response = await fetch(webhookUrl!, { method: "GET" });
    expect(response.ok).toBe(true);
  }, 15_000);
});
