import { z } from "zod";

export const tournamentAdminInputSchema = z.object({
  name: z.string().trim().min(3).max(180),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).max(180),
  blurb: z.string().trim().min(10).max(2000),
  sponsorName: z.string().trim().max(180).optional(),
  casterName: z.string().trim().max(180).optional(),
  maxTeams: z.number().int().min(1).max(500),
  status: z.enum(["draft", "open", "closed", "finished"]),
  startsAt: z.string().datetime().nullable().optional(),
});

export function assertRoleChange(targetOpenId: string, ownerOpenId: string, role: "user" | "admin") {
  if (targetOpenId === ownerOpenId && role !== "admin") throw new Error("Owner role cannot be downgraded");
  return role;
}
