import { and, count, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { applications, applicationStatusHistory, InsertUser, teams, tournaments, users } from "../drizzle/schema";
import { ENV } from './_core/env';
import { assertStatusTransition } from "./application-validation";
import { assertRoleChange } from "./admin-validation";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

async function ensureDefaultTournament(db: NonNullable<Awaited<ReturnType<typeof getDb>>>) {
  const existing = await db.select({ value: count() }).from(tournaments);
  if (Number(existing[0]?.value ?? 0) === 0) {
    await db.insert(tournaments).values({ name: "RG MAESTRO // WOW LEAGUE S04", slug: "wow-league-s04", blurb: "The arena awakens. A tactical PUBG Mobile WOW circuit for teams that refuse to play small.", sponsorName: "MAESTRO GAMES", casterName: "MAESTRO CAST", maxTeams: 25, status: "open", startsAt: new Date("2026-09-28T19:00:00.000Z") });
  }
}

export async function listOpenTournaments() {
  const db = await getDb();
  if (!db) return [];
  await ensureDefaultTournament(db);
  const rows = await db.select().from(tournaments).where(eq(tournaments.status, "open")).orderBy(desc(tournaments.startsAt));
  return Promise.all(rows.map(async (tournament) => ({ ...tournament, teamCount: await countApprovedTeams(tournament.id) })));
}

export async function getTournamentBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  await ensureDefaultTournament(db);
  const result = await db.select().from(tournaments).where(eq(tournaments.slug, slug)).limit(1);
  if (!result[0]) return undefined;
  return { ...result[0], teamCount: await countApprovedTeams(result[0].id) };
}

export async function countApprovedTeams(tournamentId: number) {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ value: count() }).from(applications).where(and(eq(applications.tournamentId, tournamentId), eq(applications.status, "approved")));
  return Number(result[0]?.value ?? 0);
}

export async function createApplication(input: { tournamentId: number; teamName: string; captainName: string; captainEmail: string; logoKey?: string; logoUrl?: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  await ensureDefaultTournament(db);
  const tournament = await db.select().from(tournaments).where(and(eq(tournaments.id, input.tournamentId), eq(tournaments.status, "open"))).limit(1);
  if (!tournament[0]) throw new Error("Tournament is not open");
  const approvedCount = await countApprovedTeams(input.tournamentId);
  const pendingCount = await db.select({ value: count() }).from(applications).where(and(eq(applications.tournamentId, input.tournamentId), eq(applications.status, "pending")));
  if (approvedCount + Number(pendingCount[0]?.value ?? 0) >= tournament[0].maxTeams) throw new Error("Tournament is full");
  const existingTeam = await db.select().from(teams).where(eq(teams.name, input.teamName)).limit(1);
  let teamId: number;
  if (existingTeam[0]) {
    teamId = existingTeam[0].id;
    if (existingTeam[0].captainEmail.toLowerCase() !== input.captainEmail.toLowerCase()) throw new Error("Team name is already registered");
    await db.update(teams).set({ captainName: input.captainName, captainEmail: input.captainEmail, logoKey: input.logoKey, logoUrl: input.logoUrl }).where(eq(teams.id, teamId));
  } else {
    const inserted = await db.insert(teams).values({ name: input.teamName, captainName: input.captainName, captainEmail: input.captainEmail, logoKey: input.logoKey, logoUrl: input.logoUrl });
    teamId = Number(inserted[0].insertId);
  }
  const duplicate = await db.select().from(applications).where(and(eq(applications.tournamentId, input.tournamentId), eq(applications.teamId, teamId))).limit(1);
  if (duplicate[0]) throw new Error("This team already has an application for this tournament");
  const referenceCode = `RG-${Date.now().toString(36).toUpperCase()}`;
  const inserted = await db.insert(applications).values({ referenceCode, tournamentId: input.tournamentId, teamId, status: "pending" });
  const applicationId = Number(inserted[0].insertId);
  await db.insert(applicationStatusHistory).values({ applicationId, fromStatus: null, toStatus: "pending", note: "Application submitted" });
  return getApplicationByReference(referenceCode);
}

export async function getApplicationByReference(referenceCode: string, captainEmail?: string) {
  const db = await getDb();
  if (!db) return undefined;
  const filters = [eq(applications.referenceCode, referenceCode)];
  if (captainEmail) filters.push(eq(teams.captainEmail, captainEmail));
  const result = await db.select({ application: applications, team: teams, tournament: tournaments }).from(applications).innerJoin(teams, eq(applications.teamId, teams.id)).innerJoin(tournaments, eq(applications.tournamentId, tournaments.id)).where(and(...filters)).limit(1);
  return result[0];
}

export async function listApplications() {
  const db = await getDb();
  if (!db) return [];
  return db.select({ application: applications, team: teams, tournament: tournaments }).from(applications).innerJoin(teams, eq(applications.teamId, teams.id)).innerJoin(tournaments, eq(applications.tournamentId, tournaments.id)).orderBy(desc(applications.createdAt));
}

export async function decideApplication(applicationId: number, status: "approved" | "rejected", decisionNote?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  const current = await db.select().from(applications).where(eq(applications.id, applicationId)).limit(1);
  if (!current[0]) throw new Error("Application not found");
  assertStatusTransition(current[0].status, status);
  await db.update(applications).set({ status, decisionNote: decisionNote ?? null, decidedAt: new Date() }).where(eq(applications.id, applicationId));
  await db.insert(applicationStatusHistory).values({ applicationId, fromStatus: current[0].status, toStatus: status, note: decisionNote ?? null });
  return getApplicationByReference(current[0].referenceCode);
}

export async function listAllTournaments() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(tournaments).orderBy(desc(tournaments.createdAt));
}

export async function createTournament(input: { name: string; slug: string; blurb: string; sponsorName?: string; casterName?: string; maxTeams: number; status: "draft" | "open" | "closed" | "finished"; startsAt?: Date | null }) {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  const inserted = await db.insert(tournaments).values(input);
  return db.select().from(tournaments).where(eq(tournaments.id, Number(inserted[0].insertId))).limit(1).then((rows) => rows[0]);
}

export async function updateTournament(id: number, input: { name?: string; slug?: string; blurb?: string; sponsorName?: string | null; casterName?: string | null; maxTeams?: number; status?: "draft" | "open" | "closed" | "finished"; startsAt?: Date | null }) {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  await db.update(tournaments).set(input).where(eq(tournaments.id, id));
  return db.select().from(tournaments).where(eq(tournaments.id, id)).limit(1).then((rows) => rows[0]);
}

export async function listMembers() {
  const db = await getDb();
  if (!db) return [];
  return db.select({ id: users.id, openId: users.openId, name: users.name, email: users.email, role: users.role, loginMethod: users.loginMethod, createdAt: users.createdAt, lastSignedIn: users.lastSignedIn }).from(users).orderBy(desc(users.lastSignedIn));
}

export async function updateMemberRole(id: number, role: "user" | "admin") {
  const db = await getDb();
  if (!db) throw new Error("Database is not configured");
  const member = await db.select().from(users).where(eq(users.id, id)).limit(1);
  if (!member[0]) throw new Error("Member not found");
  assertRoleChange(member[0].openId, ENV.ownerOpenId, role);
  await db.update(users).set({ role }).where(eq(users.id, id));
  return db.select({ id: users.id, openId: users.openId, name: users.name, email: users.email, role: users.role, loginMethod: users.loginMethod, createdAt: users.createdAt, lastSignedIn: users.lastSignedIn }).from(users).where(eq(users.id, id)).limit(1).then((rows) => rows[0]);
}
