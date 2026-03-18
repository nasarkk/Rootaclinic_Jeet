import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, integer, boolean, timestamp, jsonb, index, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/chat";

export const tenants = pgTable("tenants", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  email: text("email"),
  phone: text("phone"),
  plan: text("plan").default("free").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const branches = pgTable("branches", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  address: text("address"),
  phone: text("phone"),
  email: text("email"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("admin").notNull(),
  branchId: integer("branch_id").references(() => branches.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  age: integer("age"),
  gender: text("gender"),
  hairCondition: text("hair_condition"),
  severity: text("severity"),
  duration: text("duration"),
  areasAffected: text("areas_affected"),
  diet: text("diet"),
  stressLevel: text("stress_level"),
  sleepHours: text("sleep_hours"),
  medicalHistory: text("medical_history"),
  currentTreatments: text("current_treatments"),
  preferredDate: text("preferred_date"),
  preferredTime: text("preferred_time"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  pincode: text("pincode"),
  notes: text("notes"),
  hairScore: integer("hair_score"),
  source: text("source").default("website"),
  branchId: integer("branch_id").references(() => branches.id, { onDelete: "set null" }),
  photoAnalysis: jsonb("photo_analysis"),
  consent: boolean("consent").default(false).notNull(),
  status: text("status").default("new").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  deletedAt: timestamp("deleted_at"),
}, (table) => [
  uniqueIndex("leads_tenant_phone_idx").on(table.tenantId, table.phone),
  index("leads_status_idx").on(table.status),
  index("leads_source_idx").on(table.source),
  index("leads_created_at_idx").on(table.createdAt),
  index("leads_email_idx").on(table.email),
]);

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  age: integer("age"),
  gender: text("gender"),
  condition: text("condition").notNull(),
  quote: text("quote").notNull(),
  rating: integer("rating").default(5).notNull(),
  videoUrl: text("video_url"),
  featured: boolean("featured").default(false).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  author: text("author"),
  readTime: integer("read_time").default(5).notNull(),
  published: boolean("published").default(true).notNull(),
  featured: boolean("featured").default(false).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  description: text("description"),
  price: text("price").notNull(),
  originalPrice: text("original_price"),
  image: text("image"),
  category: text("category").notNull().default("general"),
  inStock: boolean("in_stock").default(true).notNull(),
  externalUrl: text("external_url"),
  featured: boolean("featured").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true, updatedAt: true });

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  leadId: integer("lead_id").notNull().references(() => leads.id, { onDelete: "cascade" }),
  type: text("type").default("home_visit").notNull(),
  scheduledDate: text("scheduled_date"),
  scheduledTime: text("scheduled_time"),
  technicianName: text("technician_name"),
  status: text("status").default("scheduled").notNull(),
  notes: text("notes"),
  branchId: integer("branch_id").references(() => branches.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("appointments_lead_id_idx").on(table.leadId),
  index("appointments_status_idx").on(table.status),
]);

export const doctorReviews = pgTable("doctor_reviews", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  leadId: integer("lead_id").notNull().references(() => leads.id, { onDelete: "cascade" }),
  doctorName: text("doctor_name"),
  diagnosis: text("diagnosis"),
  prescription: text("prescription"),
  treatmentPlan: text("treatment_plan"),
  treatmentPlanId: integer("treatment_plan_id").references(() => treatmentPlans.id, { onDelete: "set null" }),
  reviewStatus: text("review_status").default("pending").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("doctor_reviews_lead_id_idx").on(table.leadId),
  index("doctor_reviews_status_idx").on(table.reviewStatus),
]);

export const parcels = pgTable("parcels", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  leadId: integer("lead_id").notNull().references(() => leads.id, { onDelete: "cascade" }),
  trackingNumber: text("tracking_number"),
  courierName: text("courier_name"),
  deliveryStatus: text("delivery_status").default("processing").notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("parcels_lead_id_idx").on(table.leadId),
]);

export const treatmentPlans = pgTable("treatment_plans", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  description: text("description").notNull(),
  durationMonths: integer("duration_months").notNull(),
  price: integer("price").notNull(),
  features: text("features").array().notNull(),
  recommendedFor: text("recommended_for"),
  popularityRank: integer("popularity_rank").default(0).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  leadId: integer("lead_id").notNull().references(() => leads.id, { onDelete: "cascade" }),
  type: text("type").default("email").notNull(),
  templateName: text("template_name").notNull(),
  status: text("status").default("queued").notNull(),
  content: text("content"),
  sentAt: timestamp("sent_at"),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("notifications_lead_id_idx").on(table.leadId),
]);

export const followUps = pgTable("follow_ups", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  leadId: integer("lead_id").notNull().references(() => leads.id, { onDelete: "cascade" }),
  scheduledDate: text("scheduled_date").notNull(),
  type: text("type").default("check_in").notNull(),
  notes: text("notes"),
  status: text("status").default("pending").notNull(),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("follow_ups_lead_id_idx").on(table.leadId),
]);

export const revokedTokens = pgTable("revoked_tokens", {
  id: serial("id").primaryKey(),
  token: text("token").notNull(),
  userId: text("user_id"),
  revokedAt: timestamp("revoked_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
}, (table) => [
  index("revoked_tokens_token_idx").on(table.token),
  index("revoked_tokens_expires_at_idx").on(table.expiresAt),
]);

export const otpCodes = pgTable("otp_codes", {
  id: serial("id").primaryKey(),
  phone: text("phone").notNull(),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  verified: boolean("verified").default(false).notNull(),
  attempts: integer("attempts").default(0).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("otp_codes_phone_idx").on(table.phone),
  index("otp_codes_expires_at_idx").on(table.expiresAt),
]);

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  plan: text("plan").default("starter").notNull(),
  status: text("status").default("active").notNull(),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("subscriptions_tenant_id_idx").on(table.tenantId),
]);

export const plans = pgTable("plans", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  stripePriceId: text("stripe_price_id"),
  price: integer("price").notNull(),
  interval: text("interval").default("monthly").notNull(),
  maxBranches: integer("max_branches").default(1).notNull(),
  maxUsers: integer("max_users").default(5).notNull(),
  features: text("features").array().notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export type RevokedToken = typeof revokedTokens.$inferSelect;
export type OtpCode = typeof otpCodes.$inferSelect;
export type Tenant = typeof tenants.$inferSelect;
export type Subscription = typeof subscriptions.$inferSelect;
export type Plan = typeof plans.$inferSelect;
export type LoginLockout = typeof loginLockouts.$inferSelect;

export const insertTenantSchema = createInsertSchema(tenants).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  name: z.string().min(2).max(200),
  slug: z.string().min(2).max(100),
  email: z.string().email().max(255).nullable().optional(),
  phone: z.string().max(20).nullable().optional(),
});

export type InsertTenant = z.infer<typeof insertTenantSchema>;

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenants.id, { onDelete: "set null" }),
  userId: text("user_id"),
  username: text("username"),
  action: text("action").notNull(),
  tableName: text("table_name").notNull(),
  recordId: text("record_id"),
  oldValues: jsonb("old_values"),
  newValues: jsonb("new_values"),
  ipAddress: text("ip_address"),
  requestId: text("request_id"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("audit_logs_user_id_idx").on(table.userId),
  index("audit_logs_table_name_idx").on(table.tableName),
  index("audit_logs_created_at_idx").on(table.createdAt),
  index("audit_logs_tenant_id_idx").on(table.tenantId),
]);

export const loginLockouts = pgTable("login_lockouts", {
  id: serial("id").primaryKey(),
  identifier: text("identifier").notNull().unique(),
  failedAttempts: integer("failed_attempts").default(0).notNull(),
  lockedUntil: timestamp("locked_until"),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
  index("login_lockouts_identifier_idx").on(table.identifier),
]);

export const insertBranchSchema = createInsertSchema(branches).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  name: z.string().min(2, "Branch name must be at least 2 characters").max(200),
  city: z.string().min(2, "City must be at least 2 characters").max(100),
  state: z.string().min(2, "State must be at least 2 characters").max(100),
  address: z.string().max(500).nullable().optional(),
  phone: z.string().max(20).nullable().optional(),
  email: z.string().email("Invalid email").max(255).nullable().optional(),
  isActive: z.boolean().optional(),
});

export type InsertBranch = z.infer<typeof insertBranchSchema>;
export type Branch = typeof branches.$inferSelect;

const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
}).extend({
  username: z.string().min(3, "Username must be at least 3 characters").max(50),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  status: true,
  consent: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
}).extend({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(200),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().regex(phoneRegex, "Invalid phone number format").max(20),
  age: z.number().int().min(0).max(120).nullable().optional(),
  hairScore: z.number().int().min(0).max(100).nullable().optional(),
  consent: z.boolean().optional(),
  branchId: z.number().int().positive().nullable().optional(),
  city: z.string().max(100).nullable().optional(),
  state: z.string().max(100).nullable().optional(),
  pincode: z.string().max(10).nullable().optional(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
}).extend({
  name: z.string().min(2).max(200),
  condition: z.string().min(2).max(500),
  quote: z.string().min(10).max(2000),
  rating: z.number().int().min(1).max(5).default(5),
  age: z.number().int().min(0).max(120).nullable().optional(),
});

export const insertArticleSchema = createInsertSchema(articles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
}).extend({
  title: z.string().min(3).max(500),
  slug: z.string().min(3).max(500),
  excerpt: z.string().min(10).max(1000),
  content: z.string().min(10).max(100000),
  category: z.string().min(2).max(100),
  readTime: z.number().int().min(1).max(120).default(5),
});

export const insertFaqSchema = createInsertSchema(faqs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  question: z.string().min(5).max(1000),
  answer: z.string().min(10).max(5000),
  category: z.string().min(2).max(100),
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(2).max(200),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().regex(phoneRegex, "Invalid phone number").max(20).nullable().optional(),
  message: z.string().min(5, "Message must be at least 5 characters").max(5000),
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  leadId: z.number().int().positive("Lead ID must be a positive number"),
  type: z.enum(["home_visit", "clinic_visit", "video_call"]).default("home_visit"),
  status: z.enum(["scheduled", "confirmed", "in_progress", "completed", "cancelled"]).default("scheduled"),
  technicianName: z.string().max(200).nullable().optional(),
  notes: z.string().max(5000).nullable().optional(),
  branchId: z.number().int().positive().nullable().optional(),
});

export const insertDoctorReviewSchema = createInsertSchema(doctorReviews).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  leadId: z.number().int().positive(),
  doctorName: z.string().max(200).nullable().optional(),
  diagnosis: z.string().max(5000).nullable().optional(),
  prescription: z.string().max(5000).nullable().optional(),
  treatmentPlan: z.string().max(5000).nullable().optional(),
  reviewStatus: z.enum(["pending", "in_review", "completed"]).default("pending"),
});

export const insertParcelSchema = createInsertSchema(parcels).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  leadId: z.number().int().positive(),
  trackingNumber: z.string().max(100).nullable().optional(),
  courierName: z.string().max(200).nullable().optional(),
  deliveryStatus: z.enum(["processing", "packed", "shipped", "in_transit", "delivered", "returned"]).default("processing"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;
export type InsertArticle = z.infer<typeof insertArticleSchema>;
export type Article = typeof articles.$inferSelect;
export type InsertFaq = z.infer<typeof insertFaqSchema>;
export type Faq = typeof faqs.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;
export type InsertDoctorReview = z.infer<typeof insertDoctorReviewSchema>;
export type DoctorReview = typeof doctorReviews.$inferSelect;
export type InsertParcel = z.infer<typeof insertParcelSchema>;
export type Parcel = typeof parcels.$inferSelect;

export const insertTreatmentPlanSchema = createInsertSchema(treatmentPlans).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  name: z.string().min(2).max(200),
  description: z.string().min(10).max(5000),
  durationMonths: z.number().int().min(0).max(60),
  price: z.number().int().min(0),
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  readAt: true,
}).extend({
  leadId: z.number().int().positive(),
  type: z.enum(["email", "sms", "whatsapp", "push"]).default("email"),
  templateName: z.string().max(200),
  content: z.string().max(10000).nullable().optional(),
});

export const insertFollowUpSchema = createInsertSchema(followUps).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  leadId: z.number().int().positive(),
  scheduledDate: z.string().min(1).max(50),
  type: z.enum(["check_in", "treatment_review", "feedback", "payment_reminder"]).default("check_in"),
  notes: z.string().max(5000).nullable().optional(),
  status: z.enum(["pending", "completed", "missed", "rescheduled"]).default("pending"),
});

export type InsertTreatmentPlan = z.infer<typeof insertTreatmentPlanSchema>;
export type TreatmentPlan = typeof treatmentPlans.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertFollowUp = z.infer<typeof insertFollowUpSchema>;
export type FollowUp = typeof followUps.$inferSelect;
export type AuditLog = typeof auditLogs.$inferSelect;
