import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { applicationInputSchema, isAllowedLogo } from "./application-validation";
import { tournamentAdminInputSchema } from "./admin-validation";
import { createApplication, createTournament, decideApplication, getApplicationByReference, listAllTournaments, listApplications, listMembers, listOpenTournaments, updateMemberRole, updateTournament } from "./db";
import { storagePut } from "./storage";
import { notifyDiscord } from "./discord";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  tournaments: router({
    open: publicProcedure.query(() => listOpenTournaments()),
    submit: publicProcedure.input(applicationInputSchema).mutation(async ({ input }) => {
      const application = await createApplication(input);
      if (!application) throw new Error("Application could not be created");
      const { team, tournament, application: record } = application;
      let discordNotified = true;
      try { await notifyDiscord({ type: "new", referenceCode: record.referenceCode, teamName: team.name, captainName: team.captainName, captainEmail: team.captainEmail, tournamentName: tournament.name }); }
      catch (error) { discordNotified = false; console.error("[Discord] New application notification failed:", error); }
      return { ...application, discordNotified };
    }),
    uploadLogo: publicProcedure.input(z.object({ fileName: z.string().trim().min(1).max(120), contentType: z.enum(["image/png", "image/jpeg", "image/webp"]), dataBase64: z.string().min(100).max(4_000_000) })).mutation(async ({ input }) => {
      const safeName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
      const buffer = Buffer.from(input.dataBase64.replace(/^data:[^;]+;base64,/, ""), "base64");
      if (!isAllowedLogo(input.contentType, buffer.byteLength)) throw new Error("Logo must be a PNG, JPG, or WEBP smaller than 2MB");
      return storagePut(`team-logos/${Date.now()}-${safeName}`, buffer, input.contentType);
    }),
    status: publicProcedure.input(z.object({ referenceCode: z.string().trim().min(4).max(32), captainEmail: z.string().trim().email().max(320) })).query(({ input }) => getApplicationByReference(input.referenceCode, input.captainEmail)),
    adminList: adminProcedure.query(() => listApplications()),
    adminTournaments: adminProcedure.query(() => listAllTournaments()),
    adminCreateTournament: adminProcedure.input(tournamentAdminInputSchema).mutation(({ input }) => createTournament({ ...input, startsAt: input.startsAt ? new Date(input.startsAt) : null })),
    adminUpdateTournament: adminProcedure.input(tournamentAdminInputSchema.extend({ id: z.number().int().positive(), sponsorName: z.string().trim().max(180).nullable(), casterName: z.string().trim().max(180).nullable() })).mutation(({ input }) => { const { id, ...changes } = input; return updateTournament(id, { ...changes, startsAt: changes.startsAt ? new Date(changes.startsAt) : null }); }),
    adminMembers: adminProcedure.query(() => listMembers()),
    adminSetMemberRole: adminProcedure.input(z.object({ id: z.number().int().positive(), role: z.enum(["user", "admin"]) })).mutation(({ input }) => updateMemberRole(input.id, input.role)),
    adminDecide: adminProcedure.input(z.object({ applicationId: z.number().int().positive(), status: z.enum(["approved", "rejected"]), decisionNote: z.string().trim().max(500).optional() })).mutation(async ({ input }) => {
      const application = await decideApplication(input.applicationId, input.status, input.decisionNote);
      if (!application) throw new Error("Application could not be loaded after decision");
      const { team, tournament, application: record } = application;
      let discordNotified = true;
      try { await notifyDiscord({ type: input.status, referenceCode: record.referenceCode, teamName: team.name, captainName: team.captainName, captainEmail: team.captainEmail, tournamentName: tournament.name, note: input.decisionNote }); }
      catch (error) { discordNotified = false; console.error("[Discord] Decision notification failed:", error); }
      return { ...application, discordNotified };
    }),
  }),
});

export type AppRouter = typeof appRouter;
