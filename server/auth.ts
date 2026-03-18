import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import type { Request, Response, NextFunction } from "express";
import { db } from "./db";
import { users, revokedTokens as revokedTokensTable, otpCodes, loginLockouts } from "@shared/schema";
import { eq, and, lt, desc, sql } from "drizzle-orm";
import { structuredLog } from "./logger";

const SALT_ROUNDS = 12;
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000;

export type UserRole = "super_admin" | "admin" | "doctor" | "sales" | "marketing" | "technician" | "finance" | "support";

export interface JwtPayload {
  userId: string;
  username: string;
  role: UserRole;
  type: "access" | "refresh";
  leadId?: number;
  tenantId?: number;
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET must be set");
  }
  return secret;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateAccessToken(payload: Omit<JwtPayload, "type">): string {
  const expiry = process.env.JWT_EXPIRY || "24h";
  return jwt.sign({ ...payload, type: "access" }, getJwtSecret(), { expiresIn: expiry });
}

export function generateRefreshToken(payload: Omit<JwtPayload, "type">): string {
  const expiry = process.env.JWT_REFRESH_EXPIRY || "7d";
  return jwt.sign({ ...payload, type: "refresh" }, getJwtSecret(), { expiresIn: expiry });
}

export function generatePatientToken(leadId: number, phone: string, tenantId?: number): string {
  const expiry = process.env.JWT_EXPIRY || "24h";
  return jwt.sign({ userId: `patient_${leadId}`, username: phone, role: "patient" as any, type: "access", leadId, tenantId }, getJwtSecret(), { expiresIn: expiry });
}

export function isAdminRole(role: string): boolean {
  const adminRoles: UserRole[] = ["super_admin", "admin", "doctor", "sales", "marketing", "technician", "finance", "support"];
  return adminRoles.includes(role as UserRole);
}

export function getTenantId(req: AuthenticatedRequest): number | undefined {
  return req.user?.tenantId;
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, getJwtSecret()) as JwtPayload;
}

export async function checkLoginAttempts(identifier: string): Promise<{ allowed: boolean; remainingAttempts: number; lockedUntil?: number }> {
  try {
    const [record] = await db.select().from(loginLockouts).where(eq(loginLockouts.identifier, identifier)).limit(1);
    if (!record) return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS };

    if (record.lockedUntil && record.lockedUntil.getTime() > Date.now()) {
      return { allowed: false, remainingAttempts: 0, lockedUntil: record.lockedUntil.getTime() };
    }

    if (record.lockedUntil && record.lockedUntil.getTime() <= Date.now()) {
      await db.delete(loginLockouts).where(eq(loginLockouts.identifier, identifier));
      return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS };
    }

    return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS - record.failedAttempts };
  } catch (err) {
    structuredLog("error", `Failed to check login attempts: ${err}`, "auth");
    return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS };
  }
}

export async function recordFailedLogin(identifier: string): Promise<void> {
  try {
    const [existing] = await db.select().from(loginLockouts).where(eq(loginLockouts.identifier, identifier)).limit(1);
    if (!existing) {
      const newCount = 1;
      const lockedUntil = newCount >= MAX_LOGIN_ATTEMPTS ? new Date(Date.now() + LOCKOUT_DURATION_MS) : null;
      await db.insert(loginLockouts).values({ identifier, failedAttempts: newCount, lockedUntil, updatedAt: new Date() });
    } else {
      const newCount = existing.failedAttempts + 1;
      const lockedUntil = newCount >= MAX_LOGIN_ATTEMPTS ? new Date(Date.now() + LOCKOUT_DURATION_MS) : existing.lockedUntil;
      await db.update(loginLockouts).set({ failedAttempts: newCount, lockedUntil, updatedAt: new Date() }).where(eq(loginLockouts.identifier, identifier));
    }
  } catch (err) {
    structuredLog("error", `Failed to record failed login: ${err}`, "auth");
  }
}

export async function clearLoginAttempts(identifier: string): Promise<void> {
  try {
    await db.delete(loginLockouts).where(eq(loginLockouts.identifier, identifier));
  } catch (err) {
    structuredLog("error", `Failed to clear login attempts: ${err}`, "auth");
  }
}

export async function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const token = authHeader.split(" ")[1];
  const revoked = await isTokenRevokedDb(token);
  if (revoked) {
    res.status(401).json({ error: "Token has been revoked" });
    return;
  }
  try {
    const payload = verifyToken(token);
    if (payload.type !== "access") {
      res.status(401).json({ error: "Invalid token type" });
      return;
    }
    req.user = payload;
    next();
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      res.status(401).json({ error: "Token expired" });
      return;
    }
    res.status(401).json({ error: "Invalid token" });
    return;
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: "Authentication required" });
      return;
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: "Insufficient permissions" });
      return;
    }
    next();
  };
}

export function requireAdminAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  requireAuth(req, res, () => {
    const adminRoles: UserRole[] = ["super_admin", "admin"];
    if (!req.user || !adminRoles.includes(req.user.role)) {
      res.status(403).json({ error: "Admin access required" });
      return;
    }
    next();
  });
}

export async function requirePatientAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization;
  const patientToken = req.headers["x-patient-token"] as string;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    const revoked = await isTokenRevokedDb(token);
    if (revoked) {
      res.status(401).json({ error: "Token has been revoked" });
      return;
    }
    try {
      const payload = verifyToken(token);
      if (payload.type === "access") {
        req.user = payload;
        return next();
      }
    } catch {}
  }

  if (patientToken) {
    const revoked = await isTokenRevokedDb(patientToken);
    if (revoked) {
      res.status(401).json({ error: "Token has been revoked" });
      return;
    }
    try {
      const payload = verifyToken(patientToken);
      if (payload.type === "access") {
        req.user = payload;
        return next();
      }
    } catch {}
  }

  res.status(401).json({ error: "Patient authentication required" });
  return;
}

export async function revokeTokenDb(token: string, userId?: string): Promise<void> {
  try {
    const decoded = jwt.decode(token) as any;
    const expiresAt = decoded?.exp ? new Date(decoded.exp * 1000) : new Date(Date.now() + 24 * 60 * 60 * 1000);
    await db.insert(revokedTokensTable).values({ token, userId: userId || null, expiresAt });
  } catch (err) {
    structuredLog("error", `Failed to revoke token in DB: ${err}`, "auth");
  }
}

export async function isTokenRevokedDb(token: string): Promise<boolean> {
  try {
    const result = await db.select({ id: revokedTokensTable.id }).from(revokedTokensTable).where(eq(revokedTokensTable.token, token)).limit(1);
    return result.length > 0;
  } catch (err) {
    structuredLog("error", `Failed to check revoked token: ${err}`, "auth");
    return false;
  }
}

export async function cleanExpiredTokens(): Promise<void> {
  try {
    const result = await db.delete(revokedTokensTable).where(lt(revokedTokensTable.expiresAt, new Date()));
    structuredLog("info", "Cleaned expired revoked tokens", "auth");
  } catch (err) {
    structuredLog("error", `Failed to clean expired tokens: ${err}`, "auth");
  }
}

export async function createOtp(phone: string): Promise<string> {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
  await db.insert(otpCodes).values({ phone, code, expiresAt });
  return code;
}

export async function verifyOtp(phone: string, code: string): Promise<boolean> {
  const records = await db.select().from(otpCodes)
    .where(and(eq(otpCodes.phone, phone), eq(otpCodes.code, code), eq(otpCodes.verified, false)))
    .orderBy(desc(otpCodes.createdAt))
    .limit(1);

  if (records.length === 0) return false;
  const otp = records[0];

  if (new Date() > otp.expiresAt) return false;
  if (otp.attempts >= 3) return false;

  await db.update(otpCodes).set({ verified: true }).where(eq(otpCodes.id, otp.id));
  return true;
}

export async function incrementOtpAttempts(phone: string, code: string): Promise<void> {
  const records = await db.select().from(otpCodes)
    .where(and(eq(otpCodes.phone, phone), eq(otpCodes.code, code)))
    .orderBy(desc(otpCodes.createdAt))
    .limit(1);
  if (records.length > 0) {
    await db.update(otpCodes).set({ attempts: records[0].attempts + 1 }).where(eq(otpCodes.id, records[0].id));
  }
}

export async function cleanExpiredOtps(): Promise<void> {
  try {
    await db.delete(otpCodes).where(lt(otpCodes.expiresAt, new Date()));
  } catch (err) {
    structuredLog("error", `Failed to clean expired OTPs: ${err}`, "auth");
  }
}

export function startTokenCleanupJob(): void {
  cleanExpiredTokens();
  cleanExpiredOtps();
  setInterval(() => {
    cleanExpiredTokens();
    cleanExpiredOtps();
  }, 60 * 60 * 1000);
  structuredLog("info", "Token/OTP cleanup job started (hourly)", "auth");
}

export async function seedAdminUser(): Promise<void> {
  const { tenants } = await import("@shared/schema");
  const existingTenants = await db.select().from(tenants).limit(1);
  let defaultTenantId = 1;
  if (existingTenants.length === 0) {
    const [tenant] = await db.insert(tenants).values({
      name: "Roota Hair Clinic",
      slug: "roota-hair-clinic",
      email: "info@rootahair.com",
      plan: "enterprise",
    }).returning();
    defaultTenantId = tenant.id;
    structuredLog("info", "Default tenant seeded", "auth");
  } else {
    defaultTenantId = existingTenants[0].id;
  }

  const { leads, appointments, doctorReviews, parcels, notifications, followUps, treatmentPlans, testimonials, articles, faqs, contactSubmissions, branches } = await import("@shared/schema");
  const tablesToBackfill = [
    { table: leads, name: "leads" }, { table: appointments, name: "appointments" },
    { table: doctorReviews, name: "doctor_reviews" }, { table: parcels, name: "parcels" },
    { table: notifications, name: "notifications" }, { table: followUps, name: "follow_ups" },
    { table: treatmentPlans, name: "treatment_plans" }, { table: testimonials, name: "testimonials" },
    { table: articles, name: "articles" }, { table: faqs, name: "faqs" },
    { table: contactSubmissions, name: "contact_submissions" }, { table: branches, name: "branches" },
  ];
  for (const { table, name } of tablesToBackfill) {
    try {
      await db.update(table).set({ tenantId: defaultTenantId } as any).where(sql`${(table as any).tenantId} IS NULL`);
    } catch (e) {}
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    structuredLog("warn", "ADMIN_PASSWORD not set. Default admin account not created.", "auth");
    return;
  }

  const existing = await db.select().from(users).where(eq(users.username, "admin"));
  if (existing.length > 0) {
    const hashedPassword = await hashPassword(adminPassword);
    await db.update(users).set({ 
      password: hashedPassword,
      tenantId: existing[0].tenantId || defaultTenantId 
    }).where(eq(users.username, "admin"));
    structuredLog("info", "Admin password synced from environment", "auth");
    return;
  }

  const hashedPassword = await hashPassword(adminPassword);
  await db.insert(users).values({
    username: "admin",
    password: hashedPassword,
    role: "super_admin" as any,
    tenantId: defaultTenantId,
  });
  structuredLog("info", "Admin user seeded successfully", "auth");
}
