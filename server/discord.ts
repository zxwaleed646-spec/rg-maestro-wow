type ApplicationEvent = {
  type: "new" | "approved" | "rejected";
  referenceCode: string;
  teamName: string;
  captainName: string;
  captainEmail: string;
  tournamentName: string;
  note?: string | null;
};

export function buildDiscordPayload(event: ApplicationEvent) {
  const config = {
    new: { title: "NEW TEAM APPLICATION", color: 0x409fd1, label: "PENDING" },
    approved: { title: "TEAM APPLICATION APPROVED", color: 0x2dbb7f, label: "APPROVED" },
    rejected: { title: "TEAM APPLICATION REJECTED", color: 0xe8232f, label: "REJECTED" },
  }[event.type];
  return {
    username: "RG MAESTRO // CONTROL",
    embeds: [{ title: config.title, color: config.color, fields: [
      { name: "TEAM", value: event.teamName, inline: true },
      { name: "CAPTAIN", value: event.captainName, inline: true },
      { name: "TOURNAMENT", value: event.tournamentName, inline: false },
      { name: "REFERENCE", value: event.referenceCode, inline: true },
      { name: "STATUS", value: config.label, inline: true },
      ...(event.note ? [{ name: "NOTE", value: event.note, inline: false }] : []),
    ], footer: { text: "RG MAESTRO // SAFE-ZONE BROADCAST" }, timestamp: new Date().toISOString() }],
  };
}

export async function notifyDiscord(event: ApplicationEvent) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn("[Discord] DISCORD_WEBHOOK_URL is not configured; notification skipped.");
    return { sent: false, reason: "missing_config" as const };
  }
  const response = await fetch(webhookUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(buildDiscordPayload(event)) });
  if (!response.ok) throw new Error(`Discord webhook failed (${response.status})`);
  return { sent: true as const };
}
