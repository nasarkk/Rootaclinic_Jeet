import {
  type User, type InsertUser,
  type Lead, type InsertLead,
  type Testimonial, type InsertTestimonial,
  type Article, type InsertArticle,
  type Faq, type InsertFaq,
  type ContactSubmission, type InsertContact,
  type Appointment, type InsertAppointment,
  type DoctorReview, type InsertDoctorReview,
  type Parcel, type InsertParcel,
  type TreatmentPlan, type InsertTreatmentPlan,
  type Notification, type InsertNotification,
  type FollowUp, type InsertFollowUp,
  type AuditLog,
  type Branch, type InsertBranch,
  type Plan, type Subscription,
  users, leads, testimonials, articles, faqs, contactSubmissions,
  appointments, doctorReviews, parcels, treatmentPlans, notifications, followUps, auditLogs, branches, plans, subscriptions,
  products,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, ilike, or, count, avg, isNull, gte, lte, lt } from "drizzle-orm";

const MAX_PAGE_SIZE = 100;
const DEFAULT_PAGE_SIZE = 20;

function parsePagination(page?: number, limit?: number): { offset: number; limit: number } {
  const p = Math.max(1, page || 1);
  const l = Math.min(MAX_PAGE_SIZE, Math.max(1, limit || DEFAULT_PAGE_SIZE));
  return { offset: (p - 1) * l, limit: l };
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface IStorage {
  getPlans(activeOnly?: boolean): Promise<Plan[]>;
  createPlan(plan: { name: string; price: number; maxBranches: number; maxUsers: number; features: string[]; isActive?: boolean }): Promise<Plan>;
  getBranches(tenantId?: number): Promise<Branch[]>;
  getBranchById(id: number, tenantId?: number): Promise<Branch | undefined>;
  createBranch(branch: InsertBranch): Promise<Branch>;
  updateBranch(id: number, data: Partial<InsertBranch>, tenantId?: number): Promise<Branch | undefined>;
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser & { role?: string }): Promise<User>;
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Lead>>;
  getLeadById(id: number, tenantId?: number): Promise<Lead | undefined>;
  updateLeadStatus(id: number, status: string, tenantId?: number): Promise<Lead | undefined>;
  getTestimonials(featured?: boolean, tenantId?: number): Promise<Testimonial[]>;
  createTestimonial(t: InsertTestimonial): Promise<Testimonial>;
  getArticles(category?: string, publishedOnly?: boolean, tenantId?: number): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | undefined>;
  createArticle(a: InsertArticle): Promise<Article>;
  getFaqs(category?: string, tenantId?: number): Promise<Faq[]>;
  createFaq(f: InsertFaq): Promise<Faq>;
  getProducts(category?: string, tenantId?: number): Promise<any[]>;
  createProduct(p: any): Promise<any>;
  createContact(c: InsertContact): Promise<ContactSubmission>;
  softDeleteLead(id: number, tenantId?: number): Promise<boolean>;
  getContactSubmissions(page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<ContactSubmission>>;
  getLeadStats(tenantId?: number): Promise<{ total: number; newToday: number; avgScore: number; byStatus: Record<string, number> }>;
  searchLeads(status?: string, search?: string, page?: number, limit?: number, branchId?: number, tenantId?: number): Promise<PaginatedResult<Lead>>;
  getLeadByPhone(phone: string, tenantId?: number): Promise<Lead | undefined>;
  createAppointment(a: InsertAppointment): Promise<Appointment>;
  getAppointments(leadId?: number, page?: number, limit?: number, branchId?: number, tenantId?: number): Promise<PaginatedResult<Appointment>>;
  getAppointmentById(id: number, tenantId?: number): Promise<Appointment | undefined>;
  updateAppointment(id: number, data: Partial<InsertAppointment>, tenantId?: number): Promise<Appointment | undefined>;
  createDoctorReview(r: InsertDoctorReview): Promise<DoctorReview>;
  getDoctorReviews(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<DoctorReview>>;
  getDoctorReviewById(id: number, tenantId?: number): Promise<DoctorReview | undefined>;
  updateDoctorReview(id: number, data: Partial<InsertDoctorReview>, tenantId?: number): Promise<DoctorReview | undefined>;
  createParcel(p: InsertParcel): Promise<Parcel>;
  getParcels(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Parcel>>;
  getParcelById(id: number, tenantId?: number): Promise<Parcel | undefined>;
  updateParcel(id: number, data: Partial<InsertParcel>, tenantId?: number): Promise<Parcel | undefined>;
  updateLead(id: number, data: Partial<InsertLead>, tenantId?: number): Promise<Lead | undefined>;
  updateTestimonial(id: number, data: Partial<InsertTestimonial>, tenantId?: number): Promise<Testimonial | undefined>;
  deleteTestimonial(id: number, tenantId?: number): Promise<boolean>;
  updateArticle(id: number, data: Partial<InsertArticle>, tenantId?: number): Promise<Article | undefined>;
  deleteArticle(id: number, tenantId?: number): Promise<boolean>;
  getTreatmentPlans(tenantId?: number): Promise<TreatmentPlan[]>;
  getTreatmentPlanById(id: number, tenantId?: number): Promise<TreatmentPlan | undefined>;
  createTreatmentPlan(p: InsertTreatmentPlan): Promise<TreatmentPlan>;
  updateTreatmentPlan(id: number, data: Partial<InsertTreatmentPlan>, tenantId?: number): Promise<TreatmentPlan | undefined>;
  createNotification(n: InsertNotification): Promise<Notification>;
  getNotifications(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Notification>>;
  updateNotification(id: number, data: Partial<InsertNotification>, tenantId?: number): Promise<Notification | undefined>;
  createFollowUp(f: InsertFollowUp): Promise<FollowUp>;
  getFollowUps(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<FollowUp>>;
  getFollowUpById(id: number, tenantId?: number): Promise<FollowUp | undefined>;
  updateFollowUp(id: number, data: Partial<InsertFollowUp>, tenantId?: number): Promise<FollowUp | undefined>;
  getAnalyticsData(startDate?: string, endDate?: string, branchId?: number, tenantId?: number): Promise<{
    dailyLeads: { date: string; count: number }[];
    scoreDistribution: { range: string; count: number }[];
    conversionFunnel: { stage: string; count: number }[];
    sourceBreakdown: { source: string; count: number }[];
  }>;
  getLeadsForExport(status?: string, branchId?: number, startDate?: string, endDate?: string, tenantId?: number): Promise<Lead[]>;
  bulkUpdateLeadStatus(updates: { id: number; status: string }[], tenantId?: number): Promise<number>;
  createAuditLog(log: Omit<AuditLog, "id" | "createdAt">): Promise<void>;
  getAuditLogs(filters?: { action?: string; tableName?: string; username?: string; startDate?: string; endDate?: string; page?: number; limit?: number; tenantId?: number }): Promise<PaginatedResult<AuditLog>>;
  getUsers(page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Omit<User, "password">>>;
  updateUser(id: string, data: { role?: string; isActive?: boolean }, tenantId?: number): Promise<User | undefined>;
  changeUserPassword(id: string, hashedPassword: string, tenantId?: number): Promise<boolean>;
  getSubscriptionByTenantId(tenantId: number): Promise<Subscription | undefined>;
  createOrUpdateSubscription(data: Partial<Subscription> & { tenantId: number }): Promise<Subscription>;
  getActionCounts(tenantId?: number): Promise<{ newLeads: number; overdueFollowUps: number; pendingReviews: number }>;
}

function tenantCondition(table: any, tenantId?: number): any[] {
  const conds: any[] = [];
  if (tenantId) conds.push(eq(table.tenantId, tenantId));
  return conds;
}

export class DatabaseStorage implements IStorage {
  async getPlans(activeOnly?: boolean): Promise<Plan[]> {
    if (activeOnly) {
      return db.select().from(plans).where(eq(plans.isActive, true)).orderBy(plans.price);
    }
    return db.select().from(plans).orderBy(plans.price);
  }

  async createPlan(plan: { name: string; price: number; maxBranches: number; maxUsers: number; features: string[]; isActive?: boolean }): Promise<Plan> {
    const [result] = await db.insert(plans).values(plan).returning();
    return result;
  }

  async getBranches(tenantId?: number): Promise<Branch[]> {
    if (tenantId) {
      return db.select().from(branches).where(eq(branches.tenantId, tenantId)).orderBy(branches.name);
    }
    return db.select().from(branches).orderBy(branches.name);
  }

  async getBranchById(id: number, tenantId?: number): Promise<Branch | undefined> {
    const conditions: any[] = [eq(branches.id, id), ...tenantCondition(branches, tenantId)];
    const [result] = await db.select().from(branches).where(and(...conditions));
    return result || undefined;
  }

  async createBranch(branch: InsertBranch): Promise<Branch> {
    const [result] = await db.insert(branches).values(branch).returning();
    return result;
  }

  async updateBranch(id: number, data: Partial<InsertBranch>, tenantId?: number): Promise<Branch | undefined> {
    const conditions: any[] = [eq(branches.id, id), ...tenantCondition(branches, tenantId)];
    const [result] = await db.update(branches)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser & { role?: string }): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const [result] = await db.insert(leads).values(lead).returning();
    return result;
  }

  async getLeads(page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Lead>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    const whereClause = and(...conditions);
    const [totalResult] = await db.select({ total: count() }).from(leads).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(leads)
      .where(whereClause)
      .orderBy(desc(leads.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getLeadById(id: number, tenantId?: number): Promise<Lead | undefined> {
    const conditions: any[] = [eq(leads.id, id), isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    const [result] = await db.select().from(leads).where(and(...conditions));
    return result || undefined;
  }

  async updateLeadStatus(id: number, status: string, tenantId?: number): Promise<Lead | undefined> {
    const conditions: any[] = [eq(leads.id, id), isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    const [result] = await db.update(leads)
      .set({ status, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async getTestimonials(featured?: boolean, tenantId?: number): Promise<Testimonial[]> {
    const conditions: any[] = [isNull(testimonials.deletedAt)];
    if (featured) conditions.push(eq(testimonials.featured, true));
    if (tenantId) conditions.push(eq(testimonials.tenantId, tenantId));
    return db.select().from(testimonials)
      .where(and(...conditions))
      .orderBy(desc(testimonials.createdAt));
  }

  async createTestimonial(t: InsertTestimonial): Promise<Testimonial> {
    const [result] = await db.insert(testimonials).values(t).returning();
    return result;
  }

  async getArticles(category?: string, publishedOnly: boolean = false, tenantId?: number): Promise<Article[]> {
    const conditions: any[] = [isNull(articles.deletedAt)];
    if (category) conditions.push(eq(articles.category, category));
    if (publishedOnly) conditions.push(eq(articles.published, true));
    if (tenantId) conditions.push(eq(articles.tenantId, tenantId));
    return db.select().from(articles)
      .where(and(...conditions))
      .orderBy(desc(articles.createdAt));
  }

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    const [result] = await db.select().from(articles)
      .where(and(eq(articles.slug, slug), isNull(articles.deletedAt)));
    return result || undefined;
  }

  async createArticle(a: InsertArticle): Promise<Article> {
    const [result] = await db.insert(articles).values(a).returning();
    return result;
  }

  async getFaqs(category?: string, tenantId?: number): Promise<Faq[]> {
    const conditions: any[] = [];
    if (category) conditions.push(eq(faqs.category, category));
    if (tenantId) conditions.push(eq(faqs.tenantId, tenantId));
    if (conditions.length > 0) {
      return db.select().from(faqs).where(and(...conditions)).orderBy(faqs.sortOrder);
    }
    return db.select().from(faqs).orderBy(faqs.sortOrder);
  }

  async createFaq(f: InsertFaq): Promise<Faq> {
    const [result] = await db.insert(faqs).values(f).returning();
    return result;
  }

  async getProducts(category?: string, tenantId?: number): Promise<any[]> {
    const conditions: any[] = [];
    if (category) conditions.push(eq(products.category, category));
    if (tenantId) conditions.push(eq(products.tenantId, tenantId));
    if (conditions.length > 0) {
      return db.select().from(products).where(and(...conditions)).orderBy(products.sortOrder);
    }
    return db.select().from(products).orderBy(products.sortOrder);
  }

  async createProduct(p: any): Promise<any> {
    const [result] = await db.insert(products).values(p).returning();
    return result;
  }

  async createContact(c: InsertContact): Promise<ContactSubmission> {
    const [result] = await db.insert(contactSubmissions).values(c).returning();
    return result;
  }

  async softDeleteLead(id: number, tenantId?: number): Promise<boolean> {
    const conditions: any[] = [eq(leads.id, id), isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    const [result] = await db.update(leads)
      .set({ deletedAt: new Date(), updatedAt: new Date() })
      .where(and(...conditions))
      .returning();
    return !!result;
  }

  async getContactSubmissions(page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<ContactSubmission>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [...tenantCondition(contactSubmissions, tenantId)];
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(contactSubmissions).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(contactSubmissions)
      .where(whereClause)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getLeadStats(tenantId?: number): Promise<{ total: number; newToday: number; avgScore: number; byStatus: Record<string, number> }> {
    const baseCond: any[] = [isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    const baseWhere = and(...baseCond);

    const [totalResult] = await db.select({ total: count() }).from(leads).where(baseWhere);
    const total = totalResult?.total || 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [newTodayResult] = await db.select({ count: count() }).from(leads)
      .where(and(...baseCond, sql`${leads.createdAt} >= ${today}`));
    const newToday = newTodayResult?.count || 0;

    const [avgResult] = await db.select({ avg: avg(leads.hairScore) }).from(leads)
      .where(and(...baseCond, sql`${leads.hairScore} IS NOT NULL`));
    const avgScore = Math.round(Number(avgResult?.avg) || 0);

    const statusRows = await db.select({
      status: leads.status,
      count: count(),
    }).from(leads).where(baseWhere).groupBy(leads.status);

    const byStatus: Record<string, number> = {};
    statusRows.forEach(r => { byStatus[r.status] = r.count; });

    return { total, newToday, avgScore, byStatus };
  }

  async searchLeads(status?: string, search?: string, page?: number, limit?: number, branchId?: number, tenantId?: number): Promise<PaginatedResult<Lead>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    if (status && status !== "all") conditions.push(eq(leads.status, status));
    if (branchId) conditions.push(eq(leads.branchId, branchId));
    if (search) {
      conditions.push(
        or(
          ilike(leads.fullName, `%${search}%`),
          ilike(leads.phone, `%${search}%`),
          ilike(leads.email, `%${search}%`)
        )!
      );
    }

    const whereClause = and(...conditions);
    const [totalResult] = await db.select({ total: count() }).from(leads).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(leads)
      .where(whereClause)
      .orderBy(desc(leads.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getLeadByPhone(phone: string, tenantId?: number): Promise<Lead | undefined> {
    const conditions = [eq(leads.phone, phone), isNull(leads.deletedAt)];
    if (tenantId !== undefined) conditions.push(eq(leads.tenantId, tenantId));
    const results = await db.select().from(leads)
      .where(and(...conditions))
      .limit(1);
    return results[0] || undefined;
  }

  async createAppointment(a: InsertAppointment): Promise<Appointment> {
    const [result] = await db.insert(appointments).values(a).returning();
    return result;
  }

  async getAppointments(leadId?: number, page?: number, limit?: number, branchId?: number, tenantId?: number): Promise<PaginatedResult<Appointment>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [...tenantCondition(appointments, tenantId)];
    if (leadId) conditions.push(eq(appointments.leadId, leadId));
    if (branchId) conditions.push(eq(appointments.branchId, branchId));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(appointments).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(appointments)
      .where(whereClause)
      .orderBy(desc(appointments.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getAppointmentById(id: number, tenantId?: number): Promise<Appointment | undefined> {
    const conditions: any[] = [eq(appointments.id, id), ...tenantCondition(appointments, tenantId)];
    const [result] = await db.select().from(appointments).where(and(...conditions));
    return result || undefined;
  }

  async updateAppointment(id: number, data: Partial<InsertAppointment>, tenantId?: number): Promise<Appointment | undefined> {
    const conditions: any[] = [eq(appointments.id, id), ...tenantCondition(appointments, tenantId)];
    const [result] = await db.update(appointments)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async createDoctorReview(r: InsertDoctorReview): Promise<DoctorReview> {
    const [result] = await db.insert(doctorReviews).values(r).returning();
    return result;
  }

  async getDoctorReviews(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<DoctorReview>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [...tenantCondition(doctorReviews, tenantId)];
    if (leadId) conditions.push(eq(doctorReviews.leadId, leadId));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(doctorReviews).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(doctorReviews)
      .where(whereClause)
      .orderBy(desc(doctorReviews.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getDoctorReviewById(id: number, tenantId?: number): Promise<DoctorReview | undefined> {
    const conditions: any[] = [eq(doctorReviews.id, id), ...tenantCondition(doctorReviews, tenantId)];
    const [result] = await db.select().from(doctorReviews).where(and(...conditions));
    return result || undefined;
  }

  async updateDoctorReview(id: number, data: Partial<InsertDoctorReview>, tenantId?: number): Promise<DoctorReview | undefined> {
    const conditions: any[] = [eq(doctorReviews.id, id), ...tenantCondition(doctorReviews, tenantId)];
    const [result] = await db.update(doctorReviews)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async createParcel(p: InsertParcel): Promise<Parcel> {
    const [result] = await db.insert(parcels).values(p).returning();
    return result;
  }

  async getParcels(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Parcel>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [...tenantCondition(parcels, tenantId)];
    if (leadId) conditions.push(eq(parcels.leadId, leadId));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(parcels).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(parcels)
      .where(whereClause)
      .orderBy(desc(parcels.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getParcelById(id: number, tenantId?: number): Promise<Parcel | undefined> {
    const conditions: any[] = [eq(parcels.id, id), ...tenantCondition(parcels, tenantId)];
    const [result] = await db.select().from(parcels).where(and(...conditions));
    return result || undefined;
  }

  async updateParcel(id: number, data: Partial<InsertParcel>, tenantId?: number): Promise<Parcel | undefined> {
    const conditions: any[] = [eq(parcels.id, id), ...tenantCondition(parcels, tenantId)];
    const [result] = await db.update(parcels)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async updateLead(id: number, data: Partial<InsertLead>, tenantId?: number): Promise<Lead | undefined> {
    const conditions: any[] = [eq(leads.id, id), isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    const [result] = await db.update(leads)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async updateTestimonial(id: number, data: Partial<InsertTestimonial>, tenantId?: number): Promise<Testimonial | undefined> {
    const conditions: any[] = [eq(testimonials.id, id), isNull(testimonials.deletedAt), ...tenantCondition(testimonials, tenantId)];
    const [result] = await db.update(testimonials)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async deleteTestimonial(id: number, tenantId?: number): Promise<boolean> {
    const conditions: any[] = [eq(testimonials.id, id), isNull(testimonials.deletedAt), ...tenantCondition(testimonials, tenantId)];
    const [result] = await db.update(testimonials)
      .set({ deletedAt: new Date() })
      .where(and(...conditions))
      .returning();
    return !!result;
  }

  async updateArticle(id: number, data: Partial<InsertArticle>, tenantId?: number): Promise<Article | undefined> {
    const conditions: any[] = [eq(articles.id, id), isNull(articles.deletedAt), ...tenantCondition(articles, tenantId)];
    const [result] = await db.update(articles)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async deleteArticle(id: number, tenantId?: number): Promise<boolean> {
    const conditions: any[] = [eq(articles.id, id), isNull(articles.deletedAt), ...tenantCondition(articles, tenantId)];
    const [result] = await db.update(articles)
      .set({ deletedAt: new Date() })
      .where(and(...conditions))
      .returning();
    return !!result;
  }

  async getTreatmentPlans(tenantId?: number): Promise<TreatmentPlan[]> {
    if (tenantId) {
      return db.select().from(treatmentPlans).where(eq(treatmentPlans.tenantId, tenantId)).orderBy(treatmentPlans.popularityRank);
    }
    return db.select().from(treatmentPlans).orderBy(treatmentPlans.popularityRank);
  }

  async getTreatmentPlanById(id: number, tenantId?: number): Promise<TreatmentPlan | undefined> {
    const conditions: any[] = [eq(treatmentPlans.id, id), ...tenantCondition(treatmentPlans, tenantId)];
    const [result] = await db.select().from(treatmentPlans).where(and(...conditions));
    return result || undefined;
  }

  async createTreatmentPlan(p: InsertTreatmentPlan): Promise<TreatmentPlan> {
    const [result] = await db.insert(treatmentPlans).values(p).returning();
    return result;
  }

  async updateTreatmentPlan(id: number, data: Partial<InsertTreatmentPlan>, tenantId?: number): Promise<TreatmentPlan | undefined> {
    const conditions: any[] = [eq(treatmentPlans.id, id), ...tenantCondition(treatmentPlans, tenantId)];
    const [result] = await db.update(treatmentPlans)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async createNotification(n: InsertNotification): Promise<Notification> {
    const [result] = await db.insert(notifications).values(n).returning();
    return result;
  }

  async getNotifications(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Notification>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [...tenantCondition(notifications, tenantId)];
    if (leadId) conditions.push(eq(notifications.leadId, leadId));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(notifications).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(notifications)
      .where(whereClause)
      .orderBy(desc(notifications.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async updateNotification(id: number, data: Partial<InsertNotification>, tenantId?: number): Promise<Notification | undefined> {
    const conditions: any[] = [eq(notifications.id, id), ...tenantCondition(notifications, tenantId)];
    const [result] = await db.update(notifications).set({ ...data, updatedAt: new Date() }).where(and(...conditions)).returning();
    return result || undefined;
  }

  async createFollowUp(f: InsertFollowUp): Promise<FollowUp> {
    const [result] = await db.insert(followUps).values(f).returning();
    return result;
  }

  async getFollowUpById(id: number, tenantId?: number): Promise<FollowUp | undefined> {
    const conditions: any[] = [eq(followUps.id, id), ...tenantCondition(followUps, tenantId)];
    const [result] = await db.select().from(followUps).where(and(...conditions));
    return result || undefined;
  }

  async getFollowUps(leadId?: number, page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<FollowUp>> {
    const pag = parsePagination(page, limit);
    const conditions: any[] = [...tenantCondition(followUps, tenantId)];
    if (leadId) conditions.push(eq(followUps.leadId, leadId));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(followUps).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(followUps)
      .where(whereClause)
      .orderBy(desc(followUps.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async updateFollowUp(id: number, data: Partial<InsertFollowUp>, tenantId?: number): Promise<FollowUp | undefined> {
    const conditions: any[] = [eq(followUps.id, id), ...tenantCondition(followUps, tenantId)];
    const [result] = await db.update(followUps)
      .set({ ...data, updatedAt: new Date() })
      .where(and(...conditions)).returning();
    return result || undefined;
  }

  async getAnalyticsData(startDate?: string, endDate?: string, branchId?: number, tenantId?: number) {
    const dateConditions: any[] = [isNull(leads.deletedAt)];
    if (startDate) dateConditions.push(sql`${leads.createdAt} >= ${startDate}::timestamp`);
    if (endDate) dateConditions.push(sql`${leads.createdAt} <= ${endDate}::timestamp`);
    if (!startDate && !endDate) dateConditions.push(sql`${leads.createdAt} >= NOW() - INTERVAL '30 days'`);
    if (branchId) dateConditions.push(eq(leads.branchId, branchId));
    if (tenantId) dateConditions.push(eq(leads.tenantId, tenantId));

    const dailyLeadsRaw = await db.select({
      date: sql<string>`TO_CHAR(${leads.createdAt}, 'YYYY-MM-DD')`,
      count: count(),
    }).from(leads)
      .where(and(...dateConditions))
      .groupBy(sql`TO_CHAR(${leads.createdAt}, 'YYYY-MM-DD')`)
      .orderBy(sql`TO_CHAR(${leads.createdAt}, 'YYYY-MM-DD')`);

    const dailyLeads = dailyLeadsRaw.map(r => ({ date: r.date, count: r.count }));

    const scoreCond: any[] = [sql`${leads.hairScore} IS NOT NULL`, isNull(leads.deletedAt)];
    if (tenantId) scoreCond.push(eq(leads.tenantId, tenantId));

    const scoreRanges = await db.select({
      range: sql<string>`CASE
        WHEN ${leads.hairScore} BETWEEN 0 AND 39 THEN 'Severe (0-39)'
        WHEN ${leads.hairScore} BETWEEN 40 AND 59 THEN 'High Risk (40-59)'
        WHEN ${leads.hairScore} BETWEEN 60 AND 79 THEN 'Moderate (60-79)'
        WHEN ${leads.hairScore} BETWEEN 80 AND 100 THEN 'Mild (80-100)'
        ELSE 'Unknown'
      END`,
      count: count(),
    }).from(leads)
      .where(and(...scoreCond))
      .groupBy(sql`CASE
        WHEN ${leads.hairScore} BETWEEN 0 AND 39 THEN 'Severe (0-39)'
        WHEN ${leads.hairScore} BETWEEN 40 AND 59 THEN 'High Risk (40-59)'
        WHEN ${leads.hairScore} BETWEEN 60 AND 79 THEN 'Moderate (60-79)'
        WHEN ${leads.hairScore} BETWEEN 80 AND 100 THEN 'Mild (80-100)'
        ELSE 'Unknown'
      END`);

    const scoreDistribution = [
      { range: "Severe (0-39)", count: 0 },
      { range: "High Risk (40-59)", count: 0 },
      { range: "Moderate (60-79)", count: 0 },
      { range: "Mild (80-100)", count: 0 },
    ];
    scoreRanges.forEach(r => {
      const found = scoreDistribution.find(s => s.range === r.range);
      if (found) found.count = r.count;
    });

    const statusCond: any[] = [isNull(leads.deletedAt)];
    if (tenantId) statusCond.push(eq(leads.tenantId, tenantId));

    const statusCounts = await db.select({
      status: leads.status,
      count: count(),
    }).from(leads).where(and(...statusCond)).groupBy(leads.status);

    const statusOrder = ["new", "contacted", "scheduled", "completed", "cancelled"];
    const conversionFunnel = statusOrder.map(stage => {
      let total = 0;
      const stageIdx = statusOrder.indexOf(stage);
      statusCounts.forEach(r => {
        const rIdx = statusOrder.indexOf(r.status);
        if (rIdx >= stageIdx || (stage === "cancelled" && r.status === "cancelled")) total += r.count;
      });
      return { stage: stage.charAt(0).toUpperCase() + stage.slice(1), count: total };
    });

    const sourceCond: any[] = [isNull(leads.deletedAt)];
    if (tenantId) sourceCond.push(eq(leads.tenantId, tenantId));

    const sourceRows = await db.select({
      source: sql<string>`COALESCE(${leads.source}, 'website')`,
      count: count(),
    }).from(leads)
      .where(and(...sourceCond))
      .groupBy(sql`COALESCE(${leads.source}, 'website')`)
      .orderBy(desc(count()));

    const sourceBreakdown = sourceRows.map(r => ({ source: r.source, count: r.count }));

    return { dailyLeads, scoreDistribution, conversionFunnel, sourceBreakdown };
  }

  async getLeadsForExport(status?: string, branchId?: number, startDate?: string, endDate?: string, tenantId?: number): Promise<Lead[]> {
    const conditions: any[] = [isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
    if (status && status !== "all") conditions.push(eq(leads.status, status));
    if (branchId) conditions.push(eq(leads.branchId, branchId));
    if (startDate) conditions.push(sql`${leads.createdAt} >= ${startDate}::timestamp`);
    if (endDate) conditions.push(sql`${leads.createdAt} <= ${endDate}::timestamp`);
    return db.select().from(leads).where(and(...conditions)).orderBy(desc(leads.createdAt));
  }

  async bulkUpdateLeadStatus(updates: { id: number; status: string }[], tenantId?: number): Promise<number> {
    let updated = 0;
    for (const u of updates) {
      const conditions: any[] = [eq(leads.id, u.id), isNull(leads.deletedAt), ...tenantCondition(leads, tenantId)];
      const [result] = await db.update(leads)
        .set({ status: u.status, updatedAt: new Date() })
        .where(and(...conditions))
        .returning();
      if (result) updated++;
    }
    return updated;
  }

  async createAuditLog(log: Omit<AuditLog, "id" | "createdAt">): Promise<void> {
    await db.insert(auditLogs).values(log);
  }

  async getAuditLogs(filters?: { action?: string; tableName?: string; username?: string; startDate?: string; endDate?: string; page?: number; limit?: number; tenantId?: number }): Promise<PaginatedResult<AuditLog>> {
    const pag = parsePagination(filters?.page, filters?.limit);
    const conditions: any[] = [];
    if (filters?.action) conditions.push(eq(auditLogs.action, filters.action));
    if (filters?.tableName) conditions.push(eq(auditLogs.tableName, filters.tableName));
    if (filters?.username) conditions.push(ilike(auditLogs.username, `%${filters.username}%`));
    if (filters?.startDate) conditions.push(gte(auditLogs.createdAt, new Date(filters.startDate)));
    if (filters?.endDate) conditions.push(lte(auditLogs.createdAt, new Date(filters.endDate)));
    if (filters?.tenantId) conditions.push(eq(auditLogs.tenantId, filters.tenantId));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [totalResult] = await db.select({ total: count() }).from(auditLogs).where(whereClause);
    const total = totalResult?.total || 0;
    const data = await db.select().from(auditLogs)
      .where(whereClause)
      .orderBy(desc(auditLogs.createdAt))
      .limit(pag.limit).offset(pag.offset);
    return {
      data,
      pagination: { page: filters?.page || 1, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async getUsers(page?: number, limit?: number, tenantId?: number): Promise<PaginatedResult<Omit<User, "password">>> {
    const pag = { page: page || 1, limit: limit || 20 };
    const offset = (pag.page - 1) * pag.limit;
    const conditions: any[] = [...tenantCondition(users, tenantId)];
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [{ total }] = await db.select({ total: count() }).from(users).where(whereClause);
    const data = await db.select({
      id: users.id,
      username: users.username,
      role: users.role,
      createdAt: users.createdAt,
    }).from(users).where(whereClause).limit(pag.limit).offset(offset).orderBy(desc(users.createdAt));
    return {
      data: data as any,
      pagination: { page: pag.page, limit: pag.limit, total, totalPages: Math.ceil(total / pag.limit) },
    };
  }

  async updateUser(id: string, data: { role?: string; isActive?: boolean }, tenantId?: number): Promise<User | undefined> {
    const conditions: any[] = [eq(users.id, id), ...tenantCondition(users, tenantId)];
    const [result] = await db.update(users).set(data as any).where(and(...conditions)).returning();
    return result || undefined;
  }

  async changeUserPassword(id: string, hashedPassword: string, tenantId?: number): Promise<boolean> {
    const conditions: any[] = [eq(users.id, id), ...tenantCondition(users, tenantId)];
    const result = await db.update(users).set({ password: hashedPassword }).where(and(...conditions)).returning();
    return result.length > 0;
  }

  async getSubscriptionByTenantId(tenantId: number): Promise<Subscription | undefined> {
    const [result] = await db.select().from(subscriptions).where(eq(subscriptions.tenantId, tenantId)).limit(1);
    return result || undefined;
  }

  async createOrUpdateSubscription(data: Partial<Subscription> & { tenantId: number }): Promise<Subscription> {
    const existing = await this.getSubscriptionByTenantId(data.tenantId);
    if (existing) {
      const [result] = await db.update(subscriptions)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(subscriptions.id, existing.id))
        .returning();
      return result;
    }
    const [result] = await db.insert(subscriptions).values(data as any).returning();
    return result;
  }

  async getActionCounts(tenantId?: number): Promise<{ newLeads: number; overdueFollowUps: number; pendingReviews: number }> {
    const tenantConds = tenantCondition(leads, tenantId);
    const [newLeadsResult] = await db.select({ count: count() }).from(leads)
      .where(and(eq(leads.status, "new"), isNull(leads.deletedAt), ...tenantConds));

    const today = new Date().toISOString().split("T")[0];
    const fuTenantConds = tenantCondition(followUps, tenantId);
    const [overdueResult] = await db.select({ count: count() }).from(followUps)
      .where(and(eq(followUps.status, "pending"), lt(followUps.scheduledDate, today), ...fuTenantConds));

    const apptTenantConds = tenantCondition(appointments, tenantId);
    const completedAppts = await db.select({ leadId: appointments.leadId }).from(appointments)
      .where(and(eq(appointments.status, "completed"), ...apptTenantConds));
    const completedLeadIds = completedAppts.map(a => a.leadId).filter(Boolean);

    let pendingReviews = 0;
    if (completedLeadIds.length > 0) {
      const reviewedLeadIds = await db.select({ leadId: doctorReviews.leadId }).from(doctorReviews);
      const reviewedSet = new Set(reviewedLeadIds.map(r => r.leadId));
      pendingReviews = completedLeadIds.filter(id => !reviewedSet.has(id!)).length;
    }

    return {
      newLeads: newLeadsResult?.count || 0,
      overdueFollowUps: overdueResult?.count || 0,
      pendingReviews,
    };
  }
}

export const storage = new DatabaseStorage();
