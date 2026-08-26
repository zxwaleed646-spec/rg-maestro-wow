import { z } from "zod";

export const applicationInputSchema = z.object({
  tournamentId: z.number().int().positive(),
  teamName: z.string().trim().min(3).max(120),
  captainName: z.string().trim().min(2).max(120),
  captainEmail: z.string().trim().email().max(320),
  logoKey: z.string().max(512).optional(),
  logoUrl: z.string().max(1024).optional(),
});

export function assertStatusTransition(current: "pending" | "approved" | "rejected", next: "approved" | "rejected") {
  if (current !== "pending") throw new Error("Only pending applications can be decided");
  return next;
}

export function isAllowedLogo(contentType: string, byteLength: number) {
  return ["image/png", "image/jpeg", "image/webp"].includes(contentType) && byteLength > 0 && byteLength <= 2_000_000;
}
