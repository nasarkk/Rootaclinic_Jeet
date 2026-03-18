import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertLeadSchema, insertContactSchema, insertAppointmentSchema,
  insertDoctorReviewSchema, insertParcelSchema, insertTreatmentPlanSchema,
  insertNotificationSchema, insertFollowUpSchema, insertTestimonialSchema,
  insertArticleSchema, insertBranchSchema,
} from "@shared/schema";
import { registerChatRoutes } from "./replit_integrations/chat";
import OpenAI from "openai";
import rateLimit from "express-rate-limit";
import {
  requireAuth, requireAdminAuth, requireRole, requirePatientAuth,
  hashPassword, verifyPassword, generateAccessToken, generateRefreshToken,
  verifyToken, checkLoginAttempts, recordFailedLogin, clearLoginAttempts,
  revokeTokenDb, generatePatientToken, isAdminRole, getTenantId, type AuthenticatedRequest, type UserRole,
  createOtp, verifyOtp, incrementOtpAttempts, startTokenCleanupJob,
} from "./auth";
import { structuredLog } from "./logger";
import { z } from "zod";

import { seedSampleData } from "./seed-sample-data";

const FORBIDDEN_PATCH_FIELDS = ["id", "leadId", "createdAt", "updatedAt", "deletedAt"] as const;

function rejectForbiddenFields(body: Record<string, any>): string | null {
  for (const field of FORBIDDEN_PATCH_FIELDS) {
    if (field in body) {
      return `Field "${field}" cannot be set via PATCH`;
    }
  }
  return null;
}

const updateAppointmentSchema = insertAppointmentSchema.omit({ leadId: true }).partial().extend({
  status: z.enum(["scheduled", "confirmed", "in_progress", "completed", "cancelled"]).optional(),
});

const updateDoctorReviewSchema = insertDoctorReviewSchema.omit({ leadId: true }).partial().extend({
  reviewStatus: z.enum(["pending", "in_review", "completed"]).optional(),
});

const updateParcelSchema = insertParcelSchema.omit({ leadId: true }).partial().extend({
  deliveryStatus: z.enum(["processing", "packed", "shipped", "in_transit", "delivered", "returned"]).optional(),
});

const updateFollowUpSchema = insertFollowUpSchema.omit({ leadId: true }).partial().extend({
  status: z.enum(["pending", "completed", "missed", "rescheduled"]).optional(),
});

const updateLeadStatusSchema = z.object({
  status: z.enum(["new", "contacted", "scheduled", "completed", "cancelled"]),
  note: z.string().optional(),
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many login attempts. Try again later." },
});

const leadCreationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many submissions. Please try again later." },
  validate: { xForwardedForHeader: false, ip: false },
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many contact submissions. Please try again later." },
  validate: { xForwardedForHeader: false, ip: false },
});

const photoAnalysisLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many photo analysis requests. Please try again later." },
  validate: { xForwardedForHeader: false, ip: false },
});

function verifyPatientOwnership(req: AuthenticatedRequest, res: Response): boolean {
  const leadId = parseInt(req.params.leadId);
  if (isNaN(leadId) || leadId <= 0) {
    res.status(400).json({ error: "Invalid lead ID" });
    return false;
  }
  if (req.user && isAdminRole(req.user.role)) return true;
  if (req.user?.leadId !== leadId) {
    res.status(403).json({ error: "Access denied: you can only access your own data" });
    return false;
  }
  return true;
}

function parsePage(req: Request): { page: number; limit: number } {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 20));
  return { page, limit };
}

function sanitizeHtml(input: string): string {
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

function sanitizeObject<T extends Record<string, any>>(obj: T, fields: string[]): T {
  const result = { ...obj };
  for (const field of fields) {
    if (field in result && typeof result[field] === "string") {
      (result as any)[field] = sanitizeHtml(result[field]);
    }
  }
  return result;
}

function auditLog(req: AuthenticatedRequest, action: string, tableName: string, recordId?: string, oldValues?: any, newValues?: any) {
  storage.createAuditLog({
    tenantId: req.user?.tenantId || null,
    userId: req.user?.userId || null,
    username: req.user?.username || "anonymous",
    action,
    tableName,
    recordId: recordId?.toString() || null,
    oldValues: oldValues || null,
    newValues: newValues ? { ...newValues, password: undefined, medicalHistory: undefined } : null,
    ipAddress: req.ip || req.socket?.remoteAddress || null,
    requestId: (req as any).requestId || null,
  });
}

async function seedDatabase() {
  const existingFaqs = await storage.getFaqs();
  if (existingFaqs.length > 0) return;

  const testimonialData = [
    { name: "Rahul Sharma", age: 32, gender: "Male", condition: "Male Pattern Baldness", quote: "I was skeptical about the at-home service, but Roota's technician was incredibly professional. After 6 months of treatment, I can see significant regrowth in my crown area. The convenience of not having to visit a clinic made all the difference.", rating: 5, featured: true },
    { name: "Priya Menon", age: 28, gender: "Female", condition: "Diffuse Hair Thinning", quote: "Post-pregnancy hair loss was devastating. Roota's doctor analyzed my samples and created a personalized plan. Within 4 months, shedding reduced dramatically. Their follow-up calls showed they genuinely care.", rating: 5, featured: true },
    { name: "Anil Kumar", age: 45, gender: "Male", condition: "Receding Hairline", quote: "I had tried multiple clinics before Roota. What sets them apart is the scientific approach combined with the comfort of home visits. The treatment plan was clear and the results speak for themselves.", rating: 4, featured: true },
    { name: "Sneha Patel", age: 35, gender: "Female", condition: "Alopecia Areata", quote: "Living in a smaller city, I had limited access to good hair specialists. Roota brought expert dermatological care right to my doorstep. The patches have started filling in after just 3 months.", rating: 5, featured: false },
    { name: "Vikram Reddy", age: 38, gender: "Male", condition: "Stress-Related Hair Loss", quote: "The privacy of getting diagnosed at home was a huge plus for me. No waiting rooms, no judgments. Roota's treatment along with their lifestyle recommendations helped me tackle the root cause.", rating: 4, featured: false },
    { name: "Hair Growth Visualization", age: null, gender: "Male", condition: "Hair Growth Cycle", quote: "Understanding how the hair growth cycle works is the foundation of effective treatment.", rating: 5, featured: true, videoUrl: "https://youtu.be/owftcwGB9R0" },
    { name: "Hair Structure Animation", age: null, gender: "Male", condition: "Hair Structure", quote: "A close-up look at hair structure and the science behind healthy hair.", rating: 5, featured: true, videoUrl: "https://youtu.be/OsUNiP1Iep4" },
    { name: "Hair Follicle Behavior", age: null, gender: "Male", condition: "Follicle Science", quote: "How hair follicles react to treatment and what drives regrowth at the cellular level.", rating: 5, featured: true, videoUrl: "https://youtu.be/k8V_rwksmhU" },
    { name: "Dermal & Scalp Analysis", age: null, gender: "Male", condition: "Scalp Diagnostics", quote: "Visual examples of scalp analysis used in clinical diagnostics.", rating: 5, featured: true, videoUrl: "https://youtu.be/o3BcPsTSnUA" },
    { name: "Treatment Mechanism", age: null, gender: "Male", condition: "Treatment Science", quote: "How modern hair treatments work at the molecular level.", rating: 5, featured: true, videoUrl: "https://youtu.be/wGwiYLqoPIQ" },
  ];

  const articleData = [
    { title: "Understanding the Root Causes of Hair Fall", slug: "understanding-root-causes-hair-fall", excerpt: "Hair fall can be triggered by multiple factors ranging from genetics to lifestyle. Learn about the most common causes and what you can do about them.", content: `<h2>Why Is My Hair Falling Out?</h2><p>Hair loss affects millions of people worldwide, and understanding the root cause is the first step toward effective treatment.</p>`, category: "Hair Science", readTime: 6, featured: true },
    { title: "DHT and Hair Loss: The Science Explained", slug: "dht-hair-loss-science-explained", excerpt: "Dihydrotestosterone (DHT) is the primary hormone responsible for pattern hair loss.", content: `<h2>The Role of DHT in Hair Loss</h2><p>DHT is an androgen hormone derived from testosterone through the action of the enzyme 5-alpha reductase.</p>`, category: "Hair Science", readTime: 7, featured: true },
    { title: "Nutrition and Hair Health: Your Complete Guide", slug: "nutrition-hair-health-complete-guide", excerpt: "What you eat directly impacts your hair. Discover the essential nutrients for healthy hair growth.", content: `<h2>Feeding Your Hair From Within</h2><p>Your hair is a reflection of your overall health.</p>`, category: "Nutrition", readTime: 5, featured: false },
    { title: "How Stress Affects Your Hair and What To Do About It", slug: "stress-affects-hair-what-to-do", excerpt: "Chronic stress is a leading cause of hair loss.", content: `<h2>The Stress-Hair Loss Connection</h2><p>Stress doesn't just affect your mental wellbeing.</p>`, category: "Lifestyle", readTime: 5, featured: false },
    { title: "Dandruff and Scalp Health: What You Need to Know", slug: "dandruff-scalp-health-guide", excerpt: "A healthy scalp is the foundation for healthy hair.", content: `<h2>Your Scalp: The Foundation of Hair Health</h2><p>Think of your scalp as the soil in which your hair grows.</p>`, category: "Scalp Care", readTime: 5, featured: false },
    { title: "Modern Hair Treatment Options: A Comprehensive Overview", slug: "modern-hair-treatment-options-overview", excerpt: "From medications to advanced therapies, explore the full spectrum of scientifically-backed hair treatment options.", content: `<h2>Your Treatment Options Explained</h2><p>The field of hair restoration has advanced significantly.</p>`, category: "Treatment", readTime: 8, featured: true },
  ];

  const faqData = [
    { question: "What happens during the at-home hair assessment?", answer: "During your at-home visit, our trained technician arrives at your scheduled time with professional equipment. They conduct a detailed scalp analysis, collect hair and scalp samples for laboratory examination, document your hair condition with standardized photography, and complete a comprehensive health questionnaire. The entire process takes about 30-45 minutes in the privacy and comfort of your home.", category: "At-Home Service", sortOrder: 1 },
    { question: "Is the at-home service really free?", answer: "Yes, the initial hair assessment and consultation are completely free. This includes the technician's home visit, scalp analysis, sample collection, and the subsequent doctor consultation where your personalized treatment plan is discussed. You only pay if you choose to proceed with the recommended treatment.", category: "Pricing", sortOrder: 2 },
    { question: "How is my privacy maintained during the home visit?", answer: "Privacy is our top priority. Our technicians are trained healthcare professionals who follow strict confidentiality protocols. All medical data is encrypted and stored securely. The technician arrives in plain clothing without branded vehicles, and the assessment is conducted in a private room of your choice. Your information is never shared with third parties.", category: "Privacy", sortOrder: 3 },
    { question: "What cities do you currently serve?", answer: "We currently operate in major metropolitan areas across India including Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Pune, Kolkata, and Ahmedabad. We are rapidly expanding to more cities.", category: "Service Area", sortOrder: 4 },
    { question: "How long before I see results from treatment?", answer: "Hair growth is a gradual process. Most patients begin noticing reduced hair fall within 4-6 weeks of starting treatment. Visible new growth typically appears around the 3-month mark, with significant improvement seen between 6-12 months.", category: "Treatment", sortOrder: 5 },
    { question: "What qualifications do your doctors have?", answer: "Our medical team consists of board-certified dermatologists and trichologists with specialized training in hair disorders. Each doctor has a minimum of 5 years of clinical experience in treating hair loss conditions.", category: "Credentials", sortOrder: 6 },
    { question: "Can I cancel or reschedule my appointment?", answer: "Absolutely. You can reschedule or cancel your appointment at any time with no charges or penalties.", category: "Booking", sortOrder: 7 },
    { question: "What makes Roota different from online-only hair treatment services?", answer: "Unlike purely online services, Roota combines the convenience of digital booking with the thoroughness of in-person clinical assessment.", category: "About Roota", sortOrder: 8 },
  ];

  const additionalFaqs = [
    { question: "How much does hair treatment cost at Roota?", answer: "Our treatment plans start from Rs. 4,999 for the Basic Care plan (3 months). The Advanced Restoration plan is Rs. 12,999 (6 months) and the Premium Complete plan is Rs. 24,999 (12 months). The initial assessment and consultation are completely free.", category: "pricing", sortOrder: 10 },
    { question: "Are there any hidden charges?", answer: "No, there are absolutely no hidden charges. The price you see includes all consultations, treatments, medications, and follow-ups for the duration of your plan. Home visit charges are included in all plans.", category: "pricing", sortOrder: 11 },
    { question: "Do you offer EMI or installment options?", answer: "Yes, we offer flexible EMI options through major banks and payment providers. You can split your treatment cost into 3, 6, or 12 monthly installments with 0% interest on select plans.", category: "pricing", sortOrder: 12 },
    { question: "Can I upgrade my plan mid-treatment?", answer: "Absolutely. You can upgrade your treatment plan at any time. The remaining balance from your current plan will be adjusted against the upgraded plan cost.", category: "pricing", sortOrder: 13 },
    { question: "Is there a refund policy?", answer: "We offer a satisfaction guarantee. If you're not seeing improvement after the recommended treatment period, our doctors will reassess and adjust your plan. Refund requests are handled on a case-by-case basis within the first 30 days.", category: "pricing", sortOrder: 14 },
    { question: "How does the at-home visit work?", answer: "Our trained technician visits your home at the scheduled time with professional-grade equipment. They perform a detailed scalp analysis, collect hair samples, take standardized photographs, and complete a health assessment — all in 30-45 minutes.", category: "at_home", sortOrder: 20 },
    { question: "Is the home visit really free?", answer: "Yes, the first at-home assessment visit is completely free with no obligations. You only pay if you decide to proceed with a treatment plan after receiving your doctor's recommendations.", category: "at_home", sortOrder: 21 },
    { question: "What equipment does the technician bring?", answer: "Our technicians carry a portable trichoscope (digital scalp analyzer), sample collection kits, photography equipment for standardized hair documentation, and sanitized tools — all following strict hygiene protocols.", category: "at_home", sortOrder: 22 },
    { question: "Can I choose the time for my home visit?", answer: "Yes, you can select a convenient time slot during booking. We offer visits from 9 AM to 8 PM, seven days a week, including weekends and holidays in most cities.", category: "at_home", sortOrder: 23 },
    { question: "Which cities do you serve for home visits?", answer: "We currently serve Mumbai, Delhi NCR, Bangalore, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, and 15+ more cities across India. We're expanding rapidly — contact us to check availability in your area.", category: "at_home", sortOrder: 24 },
    { question: "What is the process from assessment to treatment?", answer: "Step 1: Book a free at-home assessment. Step 2: Our technician visits and collects samples. Step 3: A specialist doctor reviews your report within 48 hours. Step 4: You receive a personalized treatment plan. Step 5: Treatment products are delivered to your door. Step 6: Regular follow-ups track your progress.", category: "how_it_works", sortOrder: 30 },
    { question: "How long does the entire process take?", answer: "The at-home assessment takes 30-45 minutes. Doctor review is completed within 24-48 hours. Your treatment plan and products are delivered within 3-5 business days of approval. Most patients see initial results within 4-6 weeks.", category: "how_it_works", sortOrder: 31 },
    { question: "Who reviews my assessment report?", answer: "Your assessment is reviewed by our team of board-certified dermatologists and trichologists, led by Dr. Ritesh Safariya with 22+ years of experience. Each report receives personalized attention — no automated diagnoses.", category: "how_it_works", sortOrder: 32 },
    { question: "What if I'm not satisfied with my treatment plan?", answer: "Your satisfaction is our priority. If you have concerns about your treatment plan, you can request a second opinion from another doctor on our panel at no extra cost. Treatment plans can be modified based on your feedback and progress.", category: "how_it_works", sortOrder: 33 },
    { question: "Who is a good candidate for hair transplant?", answer: "Good candidates typically have stable hair loss patterns, sufficient donor hair (usually from the back and sides of the head), and realistic expectations. Candidates should be 25+ years old. Our doctors conduct a thorough evaluation to determine eligibility.", category: "transplant", sortOrder: 40 },
    { question: "What hair transplant techniques do you offer?", answer: "We offer FUE (Follicular Unit Extraction) and DHI (Direct Hair Implantation) techniques. Both are minimally invasive with no visible scarring. Our doctors recommend the best technique based on your specific hair loss pattern and goals.", category: "transplant", sortOrder: 41 },
    { question: "How long does recovery take after a hair transplant?", answer: "Most patients return to normal activities within 2-3 days. Initial healing takes about 7-10 days. Transplanted hair falls out around weeks 2-4 (this is normal), and new growth begins around month 3-4. Full results are visible at 12-18 months.", category: "transplant", sortOrder: 42 },
    { question: "What is the success rate of hair transplants at Roota?", answer: "Our hair transplant procedures have a 95%+ graft survival rate, thanks to our experienced surgical team and advanced FUE/DHI techniques. We provide post-operative care to maximize results.", category: "transplant", sortOrder: 43 },
    { question: "Is a hair transplant painful?", answer: "The procedure is performed under local anesthesia, so you feel minimal to no pain during the surgery. Post-procedure discomfort is mild and manageable with prescribed medications. Most patients describe it as surprisingly comfortable.", category: "transplant", sortOrder: 44 },
  ];

  for (const t of testimonialData) await storage.createTestimonial(t);
  for (const a of articleData) await storage.createArticle(a);
  for (const f of faqData) await storage.createFaq(f);
  for (const f of additionalFaqs) await storage.createFaq(f);
  structuredLog("info", "Database seeded with initial data", "seed");
}

async function seedProducts() {
  const existing = await storage.getProducts();
  if (existing.length > 0) return;

  const productData = [
    { name: "Hair Growth Serum", description: "Clinically formulated serum with Redensyl, Capixyl, and Procapil to stimulate hair follicles and promote new growth. Apply daily for best results.", price: "Rs. 1,299", originalPrice: "Rs. 1,799", category: "serum", featured: true, sortOrder: 1 },
    { name: "Anti-Hair Fall Shampoo", description: "Gentle, sulfate-free shampoo enriched with biotin, caffeine, and saw palmetto extract. Reduces hair fall from the first wash while strengthening roots.", price: "Rs. 699", originalPrice: "Rs. 999", category: "shampoo", featured: true, sortOrder: 2 },
    { name: "Biotin Hair Vitamins", description: "Advanced hair supplement with Biotin 10,000mcg, Zinc, Iron, Vitamin D3, and Folic Acid. Supports hair growth from within. 60 capsules per bottle.", price: "Rs. 899", originalPrice: "Rs. 1,199", category: "supplement", featured: true, sortOrder: 3 },
    { name: "Scalp Treatment Oil", description: "Ayurvedic-modern fusion oil with Bhringraj, Amla, Rosemary, and Tea Tree. Nourishes scalp, reduces dandruff, and strengthens hair roots.", price: "Rs. 549", originalPrice: "Rs. 799", category: "oil", featured: false, sortOrder: 4 },
    { name: "Minoxidil 5% Solution", description: "FDA-approved topical solution for androgenetic alopecia. Clinically proven to regrow hair. Doctor-recommended strength with precision applicator.", price: "Rs. 799", category: "treatment", featured: true, sortOrder: 5 },
    { name: "DHT Blocker Supplement", description: "Natural DHT-blocking formula with Saw Palmetto, Nettle Root, and Pygeum bark extracts. Helps prevent further hair loss. 90 capsules.", price: "Rs. 1,099", originalPrice: "Rs. 1,499", category: "supplement", featured: false, sortOrder: 6 },
    { name: "Keratin Repair Hair Mask", description: "Deep conditioning mask with hydrolyzed keratin, argan oil, and silk proteins. Repairs damage, reduces breakage, and adds shine. Weekly treatment.", price: "Rs. 599", originalPrice: "Rs. 849", category: "treatment", featured: false, sortOrder: 7 },
    { name: "PRP Boost Serum", description: "Topical serum designed to complement PRP therapy. Contains growth factors, peptides, and hyaluronic acid to maximize treatment results.", price: "Rs. 1,999", originalPrice: "Rs. 2,499", category: "serum", featured: true, sortOrder: 8 },
    { name: "Hair Density Conditioner", description: "Volumizing conditioner with biotin and collagen peptides. Thickens each strand while detangling. Sulfate and paraben free.", price: "Rs. 649", category: "shampoo", featured: false, sortOrder: 9 },
    { name: "Complete Hair Care Kit", description: "All-in-one kit including Anti-Hair Fall Shampoo, Hair Growth Serum, and Biotin Vitamins. Save 20% compared to buying individually. 3-month supply.", price: "Rs. 2,499", originalPrice: "Rs. 2,997", category: "kit", featured: true, sortOrder: 10 },
  ];

  for (const p of productData) await storage.createProduct(p);
  structuredLog("info", "Products seeded", "seed");
}

async function seedTreatmentPlans() {
  const existing = await storage.getTreatmentPlans();
  if (existing.length > 0) return;

  const plans = [
    { name: "Basic Care", description: "Essential hair health maintenance for early-stage hair concerns.", durationMonths: 3, price: 4999, features: ["Monthly scalp treatment", "DHT-blocking supplements", "Diet consultation", "WhatsApp support", "Monthly progress check-in"], recommendedFor: "Mild hair thinning", popularityRank: 3 },
    { name: "Advanced Restoration", description: "Comprehensive treatment protocol for moderate hair loss.", durationMonths: 6, price: 12999, features: ["Bi-weekly scalp treatments", "Custom supplement stack", "PRP therapy sessions", "Dermatologist consultations", "Monthly progress photos", "Priority WhatsApp support", "Diet & lifestyle plan"], recommendedFor: "Moderate hair loss", popularityRank: 1 },
    { name: "Premium Complete", description: "Our most advanced treatment plan with all-inclusive care.", durationMonths: 12, price: 24999, features: ["Weekly scalp treatments", "Advanced PRP + GFC therapy", "Custom compounded medications", "Dedicated dermatologist", "Weekly progress tracking", "24/7 WhatsApp support", "Full nutrition coaching", "Hair care product kit", "Quarterly blood work"], recommendedFor: "Significant hair loss", popularityRank: 2 },
    { name: "Custom Plan", description: "Tailored treatment designed by our dermatologist based on your specific condition.", durationMonths: 0, price: 0, features: ["Personalized treatment protocol", "Flexible duration", "Doctor-designed regimen", "Custom supplement plan", "Ongoing monitoring", "Priority support"], recommendedFor: "Complex cases", popularityRank: 4 },
  ];

  for (const plan of plans) await storage.createTreatmentPlan(plan);
  structuredLog("info", "Treatment plans seeded", "seed");
}

async function seedBranches() {
  const existing = await storage.getBranches();
  if (existing.length > 0) return;

  const branchData = [
    { name: "Roota Hair Clinic - Mumbai", city: "Mumbai", state: "Maharashtra", address: "Andheri West, Mumbai 400053", phone: "+91-22-12345678", email: "mumbai@rootahair.com", isActive: true },
    { name: "Roota Hair Clinic - Delhi NCR", city: "Delhi NCR", state: "Delhi", address: "Connaught Place, New Delhi 110001", phone: "+91-11-12345678", email: "delhi@rootahair.com", isActive: true },
    { name: "Roota Hair Clinic - Bangalore", city: "Bangalore", state: "Karnataka", address: "Koramangala, Bangalore 560034", phone: "+91-80-12345678", email: "bangalore@rootahair.com", isActive: true },
  ];

  for (const b of branchData) await storage.createBranch(b);
  structuredLog("info", "Default branches seeded", "seed");
}

async function seedPlans() {
  const existing = await storage.getPlans();
  if (existing.length > 0) return;

  const planData = [
    {
      name: "Starter",
      price: 2999,
      maxBranches: 1,
      maxUsers: 5,
      features: ["1 Branch", "5 Users", "Basic CRM", "Email Support", "Lead Management"],
      isActive: true,
    },
    {
      name: "Professional",
      price: 7999,
      maxBranches: 3,
      maxUsers: 15,
      features: ["3 Branches", "15 Users", "Advanced CRM", "Priority Support", "Analytics Dashboard", "Custom Reports"],
      isActive: true,
    },
    {
      name: "Enterprise",
      price: 19999,
      maxBranches: -1,
      maxUsers: -1,
      features: ["Unlimited Branches", "Unlimited Users", "Full CRM Suite", "24/7 Dedicated Support", "Advanced Analytics", "Custom Integrations", "API Access", "White-label Option"],
      isActive: true,
    },
  ];

  for (const p of planData) await storage.createPlan(p);
  structuredLog("info", "Default plans seeded", "seed");
}

async function createAutoNotification(leadId: number, templateName: string, content: string) {
  try {
    await storage.createNotification({ leadId, type: "email", templateName, status: "sent", content, sentAt: new Date() });
  } catch (err) {
    structuredLog("error", `Failed to create notification: ${err}`, "notification");
  }
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  seedDatabase().catch((err) => structuredLog("error", `Seed error: ${err}`, "seed"));
  seedTreatmentPlans().catch((err) => structuredLog("error", `Treatment plan seed error: ${err}`, "seed"));
  seedBranches().catch((err) => structuredLog("error", `Branch seed error: ${err}`, "seed"));
  seedPlans().catch((err) => structuredLog("error", `Plans seed error: ${err}`, "seed"));
  seedProducts().catch((err) => structuredLog("error", `Products seed error: ${err}`, "seed"));
  seedSampleData().catch((err) => structuredLog("error", `Sample data seed error: ${err}`, "seed"));

  app.post("/api/leads", leadCreationLimiter, async (req, res) => {
    try {
      const parsed = insertLeadSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      }
      const sanitizedData = sanitizeObject(parsed.data, ["fullName", "email", "hairCondition", "notes", "address", "city", "state", "pincode", "medicalHistory", "currentTreatments"]);
      const lead = await storage.createLead(sanitizedData);
      createAutoNotification(lead.id, "welcome", `Welcome to Roota Hair Clinic, ${lead.fullName}! Your hair health assessment has been received.`);
      if (lead.email) {
        import("./email").then(({ sendAssessmentConfirmation }) =>
          sendAssessmentConfirmation(lead.email!, lead.fullName, lead.hairScore || 0)
        ).catch(() => {});
      }
      const { id, fullName, hairScore, status, createdAt } = lead;
      res.status(201).json({ id, fullName, hairScore, status, createdAt });
    } catch (error: any) {
      if (error.code === "23505") {
        return res.status(409).json({ error: "A lead with this phone number already exists" });
      }
      structuredLog("error", `Error creating lead: ${error}`, "api");
      res.status(500).json({ error: "Failed to create lead" });
    }
  });

  app.get("/api/testimonials", async (req, res) => {
    try {
      const featured = req.query.featured === "true" ? true : undefined;
      const testimonials = await storage.getTestimonials(featured);
      const filtered = testimonials.map(({ deletedAt, ...rest }) => rest);
      res.json(filtered);
    } catch (error) {
      structuredLog("error", `Error fetching testimonials: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  app.get("/api/articles", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const articles = await storage.getArticles(category, true);
      const filtered = articles.map(({ deletedAt, ...rest }) => rest);
      res.json(filtered);
    } catch (error) {
      structuredLog("error", `Error fetching articles: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch articles" });
    }
  });

  app.get("/api/articles/:slug", async (req, res) => {
    try {
      const article = await storage.getArticleBySlug(req.params.slug);
      if (!article) return res.status(404).json({ error: "Article not found" });
      const { deletedAt, ...filtered } = article;
      res.json(filtered);
    } catch (error) {
      structuredLog("error", `Error fetching article: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  app.get("/api/faqs", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const faqs = await storage.getFaqs(category);
      res.json(faqs);
    } catch (error) {
      structuredLog("error", `Error fetching FAQs: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch FAQs" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const prods = await storage.getProducts(category);
      res.json(prods);
    } catch (error) {
      structuredLog("error", `Error fetching products: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.post("/api/contact", contactLimiter, async (req, res) => {
    try {
      const parsed = insertContactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      }
      const sanitizedData = sanitizeObject(parsed.data, ["name", "email", "message"]);
      const contact = await storage.createContact(sanitizedData);
      res.status(201).json(contact);
    } catch (error) {
      structuredLog("error", `Error creating contact: ${error}`, "api");
      res.status(500).json({ error: "Failed to submit contact form" });
    }
  });

  registerChatRoutes(app);

  app.post("/api/analyze-photo", photoAnalysisLimiter, requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const { image, hairCondition, severity } = req.body;
      if (!image || typeof image !== "string") {
        return res.status(400).json({ error: "Base64-encoded image is required" });
      }
      if (image.length > 10 * 1024 * 1024) {
        return res.status(400).json({ error: "Image too large. Maximum 10MB." });
      }

      const openai = new OpenAI({
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
      });

      const userContext = [
        hairCondition ? `Patient reports: ${hairCondition}` : "",
        severity ? `Severity: ${severity}` : "",
      ].filter(Boolean).join(". ");

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a hair health analysis AI for Roota Hair Clinic. Analyze the uploaded hair/scalp photo and provide a professional assessment. Respond in JSON format with: { hairDensity: string, thinningAreas: string[], scalpCondition: string, observations: string[], recommendedFocusAreas: string[], overallAssessment: string }" },
          { role: "user", content: [{ type: "text", text: userContext || "Please analyze this hair/scalp photo." }, { type: "image_url", image_url: { url: image.startsWith("data:") ? image : `data:image/jpeg;base64,${image}` } }] },
        ],
        max_tokens: 1000,
      });

      const content = response.choices[0]?.message?.content || "";
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return res.json(JSON.parse(jsonMatch[0]));
      }
      return res.json({ hairDensity: "Unable to determine", thinningAreas: [], scalpCondition: "Analysis incomplete", observations: ["Could not parse AI response"], recommendedFocusAreas: ["Professional consultation recommended"], overallAssessment: content || "Please consult with our specialists for a detailed assessment." });
    } catch (error: any) {
      structuredLog("error", `Error analyzing photo: ${error}`, "api");
      const statusCode = error?.status === 503 || error?.code === "ECONNREFUSED" ? 503 : 500;
      return res.status(statusCode).json({ error: "Photo analysis failed", hairDensity: "Requires in-person assessment", thinningAreas: [], scalpCondition: "Requires in-person assessment", observations: ["AI analysis was unavailable"], recommendedFocusAreas: ["Professional consultation"], overallAssessment: "We were unable to complete the AI analysis at this time." });
    }
  });

  app.get("/api/treatment-plans", async (_req, res) => {
    try {
      const plans = await storage.getTreatmentPlans();
      res.json(plans);
    } catch (error) {
      structuredLog("error", `Error fetching treatment plans: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch treatment plans" });
    }
  });

  app.post("/api/admin/login", loginLimiter, async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const ip = req.ip || req.socket?.remoteAddress || "unknown";
      const attemptCheck = await checkLoginAttempts(ip);
      if (!attemptCheck.allowed) {
        return res.status(429).json({
          error: "Account temporarily locked due to too many failed attempts",
          lockedUntil: attemptCheck.lockedUntil,
        });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        await recordFailedLogin(ip);
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const valid = await verifyPassword(password, user.password);
      if (!valid) {
        await recordFailedLogin(ip);
        return res.status(401).json({ error: "Invalid credentials" });
      }

      await clearLoginAttempts(ip);

      const tokenPayload = { userId: user.id, username: user.username, role: user.role as UserRole, tenantId: user.tenantId || undefined };
      const accessToken = generateAccessToken(tokenPayload);
      const refreshToken = generateRefreshToken(tokenPayload);

      const loginReq = req as AuthenticatedRequest;
      loginReq.user = { userId: user.id, username: user.username, role: user.role as UserRole, type: "access", tenantId: user.tenantId || undefined };
      auditLog(loginReq, "login", "users", user.id);

      return res.json({
        success: true,
        accessToken,
        refreshToken,
        user: { id: user.id, username: user.username, role: user.role },
      });
    } catch (error) {
      structuredLog("error", `Login error: ${error}`, "auth");
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/admin/refresh", async (req, res) => {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) return res.status(400).json({ error: "Refresh token required" });

      const payload = verifyToken(refreshToken);
      if (payload.type !== "refresh") return res.status(401).json({ error: "Invalid token type" });

      const tokenPayload = { userId: payload.userId, username: payload.username, role: payload.role };
      const newAccessToken = generateAccessToken(tokenPayload);

      return res.json({ accessToken: newAccessToken });
    } catch (error: any) {
      if (error.name === "TokenExpiredError") return res.status(401).json({ error: "Refresh token expired" });
      return res.status(401).json({ error: "Invalid refresh token" });
    }
  });

  app.post("/api/admin/logout", requireAuth, async (req: AuthenticatedRequest, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      await revokeTokenDb(token, req.user?.userId);
    }
    auditLog(req, "logout", "users", req.user?.userId);
    res.json({ success: true });
  });

  app.get("/api/admin/me", requireAuth, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.user });
  });

  const adminRoles: UserRole[] = ["super_admin", "admin"];
  const clinicalRoles: UserRole[] = ["super_admin", "admin", "doctor"];
  const operationalRoles: UserRole[] = ["super_admin", "admin", "sales", "support"];

  app.get("/api/admin/stats", requireAdminAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const stats = await storage.getLeadStats(tenantId);
      res.json(stats);
    } catch (error) {
      structuredLog("error", `Error fetching stats: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  app.get("/api/admin/action-counts", requireAdminAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const counts = await storage.getActionCounts(tenantId);
      res.json(counts);
    } catch (error) {
      structuredLog("error", `Error fetching action counts: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch action counts" });
    }
  });

  app.get("/api/admin/leads", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const { page, limit } = parsePage(req);
      const status = req.query.status as string | undefined;
      const search = req.query.search as string | undefined;
      const branchId = req.query.branchId ? parseInt(req.query.branchId as string) : undefined;
      const result = await storage.searchLeads(status, search, page, limit, branchId, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching leads: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  app.get("/api/admin/leads/export", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const status = req.query.status as string | undefined;
      const branchId = req.query.branchId ? parseInt(req.query.branchId as string) : undefined;
      const startDate = req.query.startDate as string | undefined;
      const endDate = req.query.endDate as string | undefined;
      const tenantId = getTenantId(req);
      const allLeads = await storage.getLeadsForExport(status, branchId, startDate, endDate, tenantId);

      const csvHeaders = ["ID", "Full Name", "Email", "Phone", "Age", "Gender", "Hair Condition", "Severity", "Hair Score", "Status", "Source", "Address", "Preferred Date", "Preferred Time", "Created At"];
      const escapeCSV = (val: any) => {
        if (val === null || val === undefined) return "";
        const str = String(val);
        if (str.includes(",") || str.includes('"') || str.includes("\n")) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };
      const csvRows = allLeads.map(lead => [
        lead.id, lead.fullName, lead.email, lead.phone, lead.age, lead.gender,
        lead.hairCondition, lead.severity, lead.hairScore, lead.status, lead.source,
        lead.address, lead.preferredDate, lead.preferredTime, lead.createdAt
      ].map(escapeCSV).join(","));

      const csv = [csvHeaders.join(","), ...csvRows].join("\n");
      auditLog(req, "export", "leads", undefined, undefined, { count: allLeads.length, filters: { status, branchId, startDate, endDate } });
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename=leads-export-${new Date().toISOString().split("T")[0]}.csv`);
      res.send(csv);
    } catch (error) {
      structuredLog("error", `Error exporting leads: ${error}`, "api");
      res.status(500).json({ error: "Failed to export leads" });
    }
  });

  app.patch("/api/admin/leads/bulk", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({
        updates: z.array(z.object({
          id: z.number().int().positive(),
          status: z.enum(["new", "contacted", "scheduled", "completed", "cancelled"]),
        })).min(1).max(100),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const tenantId = getTenantId(req);
      const count = await storage.bulkUpdateLeadStatus(parsed.data.updates, tenantId);
      auditLog(req, "bulk_update_status", "leads", undefined, undefined, { count, updates: parsed.data.updates });
      res.json({ success: true, updatedCount: count });
    } catch (error) {
      structuredLog("error", `Error bulk updating leads: ${error}`, "api");
      res.status(500).json({ error: "Failed to bulk update leads" });
    }
  });

  app.patch("/api/admin/leads/:id", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid lead ID" });

      const forbiddenError = rejectForbiddenFields(req.body);
      if (forbiddenError) return res.status(400).json({ error: forbiddenError });

      const parsed = updateLeadStatusSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const existing = await storage.getLeadById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Lead not found" });

      const lead = await storage.updateLeadStatus(id, parsed.data.status, tenantId);
      const newValues: Record<string, unknown> = { status: parsed.data.status };
      if (parsed.data.note) newValues.note = parsed.data.note;
      auditLog(req, "update_status", "leads", id.toString(), { status: existing.status }, newValues);
      res.json(lead);
    } catch (error) {
      structuredLog("error", `Error updating lead: ${error}`, "api");
      res.status(500).json({ error: "Failed to update lead" });
    }
  });

  app.delete("/api/admin/leads/:id", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid lead ID" });
      const existing = await storage.getLeadById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Lead not found" });
      const deleted = await storage.softDeleteLead(id, tenantId);
      if (!deleted) return res.status(404).json({ error: "Lead not found" });
      auditLog(req, "soft_delete", "leads", id.toString());
      res.json({ success: true });
    } catch (error) {
      structuredLog("error", `Error deleting lead: ${error}`, "api");
      res.status(500).json({ error: "Failed to delete lead" });
    }
  });

  app.get("/api/admin/contact-submissions", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const { page, limit } = parsePage(req);
      const tenantId = getTenantId(req);
      const result = await storage.getContactSubmissions(page, limit, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching contact submissions: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch contact submissions" });
    }
  });

  app.post("/api/admin/appointments", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertAppointmentSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const leadExists = await storage.getLeadById(parsed.data.leadId, tenantId);
      if (!leadExists) return res.status(400).json({ error: "Lead not found" });

      const sanitizedData = sanitizeObject(parsed.data, ["notes", "technicianName"]);
      const appointment = await storage.createAppointment({ ...sanitizedData, tenantId });
      auditLog(req, "create", "appointments", appointment.id.toString());
      createAutoNotification(parsed.data.leadId, "appointment_scheduled", `Your ${parsed.data.type === "home_visit" ? "at-home visit" : "clinic visit"} has been scheduled.`);
      res.status(201).json(appointment);
    } catch (error) {
      structuredLog("error", `Error creating appointment: ${error}`, "api");
      res.status(500).json({ error: "Failed to create appointment" });
    }
  });

  app.get("/api/admin/appointments", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const { page, limit } = parsePage(req);
      const leadId = req.query.leadId ? parseInt(req.query.leadId as string) : undefined;
      const branchId = req.query.branchId ? parseInt(req.query.branchId as string) : undefined;
      const result = await storage.getAppointments(leadId, page, limit, branchId, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching appointments: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  app.patch("/api/admin/appointments/:id", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid appointment ID" });

      const forbiddenError = rejectForbiddenFields(req.body);
      if (forbiddenError) return res.status(400).json({ error: forbiddenError });

      const parsed = updateAppointmentSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const existing = await storage.getAppointmentById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Appointment not found" });

      const sanitizedData = sanitizeObject(parsed.data, ["notes", "technicianName"]);
      const appointment = await storage.updateAppointment(id, sanitizedData, tenantId);
      auditLog(req, "update", "appointments", id.toString(), { status: existing.status }, sanitizedData);

      if (parsed.data.status === "completed" && existing.status !== "completed") {
        createAutoNotification(appointment!.leadId, "appointment_completed", `Your appointment has been completed. Our doctor will review your case shortly.`);
      }
      res.json(appointment);
    } catch (error) {
      structuredLog("error", `Error updating appointment: ${error}`, "api");
      res.status(500).json({ error: "Failed to update appointment" });
    }
  });

  app.post("/api/admin/reviews", requireAuth, requireRole(...clinicalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertDoctorReviewSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const leadExists = await storage.getLeadById(parsed.data.leadId, tenantId);
      if (!leadExists) return res.status(400).json({ error: "Lead not found" });

      const review = await storage.createDoctorReview({ ...parsed.data, tenantId });
      auditLog(req, "create", "doctor_reviews", review.id.toString());
      res.status(201).json(review);
    } catch (error) {
      structuredLog("error", `Error creating review: ${error}`, "api");
      res.status(500).json({ error: "Failed to create review" });
    }
  });

  app.get("/api/admin/reviews", requireAuth, requireRole(...clinicalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const { page, limit } = parsePage(req);
      const leadId = req.query.leadId ? parseInt(req.query.leadId as string) : undefined;
      const result = await storage.getDoctorReviews(leadId, page, limit, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching reviews: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.patch("/api/admin/reviews/:id", requireAuth, requireRole(...clinicalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid review ID" });

      const forbiddenError = rejectForbiddenFields(req.body);
      if (forbiddenError) return res.status(400).json({ error: forbiddenError });

      const parsed = updateDoctorReviewSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const existing = await storage.getDoctorReviewById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Review not found" });

      const sanitizedData = sanitizeObject(parsed.data, ["diagnosis", "prescription", "treatmentPlan", "doctorName"]);
      const review = await storage.updateDoctorReview(id, sanitizedData, tenantId);
      auditLog(req, "update", "doctor_reviews", id.toString(), { reviewStatus: existing.reviewStatus }, sanitizedData);

      if (parsed.data.reviewStatus === "completed" && existing.reviewStatus !== "completed") {
        createAutoNotification(review!.leadId, "review_completed", `Great news! Your doctor review is complete.`);
      }
      res.json(review);
    } catch (error) {
      structuredLog("error", `Error updating review: ${error}`, "api");
      res.status(500).json({ error: "Failed to update review" });
    }
  });

  app.post("/api/admin/parcels", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertParcelSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const leadExists = await storage.getLeadById(parsed.data.leadId, tenantId);
      if (!leadExists) return res.status(400).json({ error: "Lead not found" });

      const parcel = await storage.createParcel({ ...parsed.data, tenantId });
      auditLog(req, "create", "parcels", parcel.id.toString());
      createAutoNotification(parsed.data.leadId, "parcel_shipped", `Your treatment package has been shipped.`);
      res.status(201).json(parcel);
    } catch (error) {
      structuredLog("error", `Error creating parcel: ${error}`, "api");
      res.status(500).json({ error: "Failed to create parcel" });
    }
  });

  app.get("/api/admin/parcels", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const { page, limit } = parsePage(req);
      const leadId = req.query.leadId ? parseInt(req.query.leadId as string) : undefined;
      const result = await storage.getParcels(leadId, page, limit, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching parcels: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch parcels" });
    }
  });

  app.patch("/api/admin/parcels/:id", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid parcel ID" });

      const forbiddenError = rejectForbiddenFields(req.body);
      if (forbiddenError) return res.status(400).json({ error: forbiddenError });

      const parsed = updateParcelSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const existing = await storage.getParcelById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Parcel not found" });

      const sanitizedData = sanitizeObject(parsed.data, ["trackingNumber", "courierName"]);
      const parcel = await storage.updateParcel(id, sanitizedData, tenantId);
      auditLog(req, "update", "parcels", id.toString(), { deliveryStatus: existing.deliveryStatus }, sanitizedData);

      if (parsed.data.deliveryStatus === "shipped" && existing.deliveryStatus !== "shipped") {
        createAutoNotification(parcel!.leadId, "parcel_shipped", `Your treatment package has been shipped.`);
      }
      if (parsed.data.deliveryStatus === "delivered" && existing.deliveryStatus !== "delivered") {
        createAutoNotification(parcel!.leadId, "parcel_delivered", `Your treatment package has been delivered!`);
      }
      res.json(parcel);
    } catch (error) {
      structuredLog("error", `Error updating parcel: ${error}`, "api");
      res.status(500).json({ error: "Failed to update parcel" });
    }
  });

  const otpLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, standardHeaders: true, legacyHeaders: false, validate: { ip: false } });

  app.post("/api/patient/request-otp", otpLimiter, async (req, res) => {
    try {
      const schema = z.object({ phone: z.string().min(1).max(20) });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Valid phone number is required" });
      const lead = await storage.getLeadByPhone(parsed.data.phone);
      if (!lead) return res.status(404).json({ error: "No account found for this phone number" });
      const code = await createOtp(parsed.data.phone);
      structuredLog("info", `OTP for ${parsed.data.phone}: ${code}`, "otp");
      const { sendOtpSms } = await import("./sms");
      await sendOtpSms(parsed.data.phone, code);
      res.json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
      structuredLog("error", `OTP request error: ${error}`, "api");
      res.status(500).json({ error: "Failed to send OTP" });
    }
  });

  app.post("/api/patient/verify-otp", loginLimiter, async (req, res) => {
    try {
      const schema = z.object({ phone: z.string().min(1).max(20), code: z.string().length(6) });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Phone and 6-digit OTP code are required" });
      const valid = await verifyOtp(parsed.data.phone, parsed.data.code);
      if (!valid) {
        await incrementOtpAttempts(parsed.data.phone, parsed.data.code);
        return res.status(401).json({ error: "Invalid or expired OTP" });
      }
      const lead = await storage.getLeadByPhone(parsed.data.phone);
      if (!lead) return res.status(404).json({ error: "No account found" });
      const token = generatePatientToken(lead.id, lead.phone, lead.tenantId || undefined);
      res.json({ token, leadId: lead.id, fullName: lead.fullName });
    } catch (error) {
      structuredLog("error", `OTP verify error: ${error}`, "api");
      res.status(500).json({ error: "Verification failed" });
    }
  });

  app.get("/api/patient/lookup", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const phone = req.query.phone as string;
      if (!phone) return res.status(400).json({ error: "Phone number is required" });
      if (req.user?.username !== phone) return res.status(403).json({ error: "Access denied" });
      const tenantId = req.user?.tenantId;
      const lead = await storage.getLeadByPhone(phone, tenantId);
      if (!lead) return res.status(404).json({ error: "No record found for this phone number" });
      if (lead.id !== req.user?.leadId) return res.status(403).json({ error: "Access denied" });
      const { deletedAt, ...safeData } = lead;
      res.json(safeData);
    } catch (error) {
      structuredLog("error", `Error looking up patient: ${error}`, "api");
      res.status(500).json({ error: "Failed to look up patient" });
    }
  });

  app.get("/api/patient/:leadId/appointments", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const leadId = parseInt(req.params.leadId);
      const { page, limit } = parsePage(req);
      const result = await storage.getAppointments(leadId, page, limit);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching patient appointments: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  app.get("/api/patient/:leadId/reviews", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const leadId = parseInt(req.params.leadId);
      const { page, limit } = parsePage(req);
      const result = await storage.getDoctorReviews(leadId, page, limit);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching patient reviews: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.get("/api/patient/:leadId/parcels", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const leadId = parseInt(req.params.leadId);
      const { page, limit } = parsePage(req);
      const result = await storage.getParcels(leadId, page, limit);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching patient parcels: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch parcels" });
    }
  });

  app.get("/api/patient/:leadId/notifications", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const leadId = parseInt(req.params.leadId);
      const { page, limit } = parsePage(req);
      const result = await storage.getNotifications(leadId, page, limit);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching patient notifications: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.patch("/api/patient/:leadId/notifications/:id/read", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid notification ID" });
      const result = await storage.updateNotification(id, { readAt: new Date() } as any);
      if (!result) return res.status(404).json({ error: "Notification not found" });
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error marking notification as read: ${error}`, "api");
      res.status(500).json({ error: "Failed to mark notification as read" });
    }
  });

  app.get("/api/patient/:leadId/follow-ups", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const leadId = parseInt(req.params.leadId);
      const { page, limit } = parsePage(req);
      const result = await storage.getFollowUps(leadId, page, limit);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching follow-ups: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch follow-ups" });
    }
  });

  app.post("/api/patient/:leadId/request-callback", requirePatientAuth, async (req: AuthenticatedRequest, res) => {
    try {
      if (!verifyPatientOwnership(req, res)) return;
      const leadId = parseInt(req.params.leadId);
      const notesSchema = z.object({ notes: z.string().max(1000).optional() });
      const parsed = notesSchema.safeParse(req.body);
      const notes = parsed.success && parsed.data.notes ? parsed.data.notes : "Patient requested a callback from dashboard";
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const scheduledDate = tomorrow.toISOString().split("T")[0];
      const followUp = await storage.createFollowUp({
        leadId,
        scheduledDate,
        type: "check_in",
        notes,
        status: "pending",
      });
      createAutoNotification(leadId, "callback_requested", "Your callback request has been received. Our team will reach out to you soon.");
      res.status(201).json(followUp);
    } catch (error) {
      structuredLog("error", `Error creating callback request: ${error}`, "api");
      res.status(500).json({ error: "Failed to request callback" });
    }
  });

  app.get("/api/admin/analytics", requireAdminAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const startDate = req.query.startDate as string | undefined;
      const endDate = req.query.endDate as string | undefined;
      const branchId = req.query.branchId ? parseInt(req.query.branchId as string) : undefined;
      const data = await storage.getAnalyticsData(startDate, endDate, branchId, tenantId);
      res.json(data);
    } catch (error) {
      structuredLog("error", `Error fetching analytics: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  app.get("/api/admin/notifications", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const { page, limit } = parsePage(req);
      const leadId = req.query.leadId ? parseInt(req.query.leadId as string) : undefined;
      const result = await storage.getNotifications(leadId, page, limit, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching notifications: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.post("/api/admin/notifications", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertNotificationSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const sanitizedData = sanitizeObject(parsed.data, ["content", "templateName"]);
      const notif = await storage.createNotification({ ...sanitizedData, tenantId: getTenantId(req) });
      auditLog(req, "create", "notifications", notif.id.toString());
      res.status(201).json(notif);
    } catch (error) {
      structuredLog("error", `Error creating notification: ${error}`, "api");
      res.status(500).json({ error: "Failed to create notification" });
    }
  });

  app.get("/api/admin/follow-ups", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const { page, limit } = parsePage(req);
      const leadId = req.query.leadId ? parseInt(req.query.leadId as string) : undefined;
      const result = await storage.getFollowUps(leadId, page, limit, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching follow-ups: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch follow-ups" });
    }
  });

  app.post("/api/admin/follow-ups", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertFollowUpSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const leadExists = await storage.getLeadById(parsed.data.leadId, tenantId);
      if (!leadExists) return res.status(400).json({ error: "Lead not found" });

      const sanitizedData = sanitizeObject(parsed.data, ["notes"]);
      const followUp = await storage.createFollowUp({ ...sanitizedData, tenantId });
      auditLog(req, "create", "follow_ups", followUp.id.toString());
      createAutoNotification(parsed.data.leadId, "follow_up_scheduled", `A follow-up has been scheduled for ${parsed.data.scheduledDate}.`);
      res.status(201).json(followUp);
    } catch (error) {
      structuredLog("error", `Error creating follow-up: ${error}`, "api");
      res.status(500).json({ error: "Failed to create follow-up" });
    }
  });

  app.patch("/api/admin/follow-ups/:id", requireAuth, requireRole(...operationalRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid follow-up ID" });
      const forbiddenError = rejectForbiddenFields(req.body);
      if (forbiddenError) return res.status(400).json({ error: forbiddenError });

      const parsed = updateFollowUpSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });

      const tenantId = getTenantId(req);
      const existing = await storage.getFollowUpById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Follow-up not found" });

      const sanitizedData = sanitizeObject(parsed.data, ["notes"]);
      const updateData: any = { ...sanitizedData };
      if (updateData.status === "completed" && existing.status !== "completed") {
        updateData.completedAt = new Date();
      }
      const followUp = await storage.updateFollowUp(id, updateData, tenantId);
      if (!followUp) return res.status(404).json({ error: "Follow-up not found" });
      auditLog(req, "update", "follow_ups", id.toString(), { status: existing.status }, sanitizedData);
      res.json(followUp);
    } catch (error) {
      structuredLog("error", `Error updating follow-up: ${error}`, "api");
      res.status(500).json({ error: "Failed to update follow-up" });
    }
  });

  app.post("/api/admin/testimonials", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertTestimonialSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const sanitizedData = sanitizeObject(parsed.data, ["name", "condition", "quote"]);
      const testimonial = await storage.createTestimonial({ ...sanitizedData, tenantId: getTenantId(req) });
      auditLog(req, "create", "testimonials", testimonial.id.toString());
      res.status(201).json(testimonial);
    } catch (error) {
      structuredLog("error", `Error creating testimonial: ${error}`, "api");
      res.status(500).json({ error: "Failed to create testimonial" });
    }
  });

  app.patch("/api/admin/testimonials/:id", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid testimonial ID" });
      const forbidden = rejectForbiddenFields(req.body);
      if (forbidden) return res.status(400).json({ error: forbidden });
      const parsed = insertTestimonialSchema.partial().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const tenantId = getTenantId(req);
      const sanitizedData = sanitizeObject(parsed.data, ["name", "condition", "quote"]);
      const testimonial = await storage.updateTestimonial(id, sanitizedData, tenantId);
      if (!testimonial) return res.status(404).json({ error: "Testimonial not found" });
      auditLog(req, "update", "testimonials", id.toString(), {}, sanitizedData);
      res.json(testimonial);
    } catch (error) {
      structuredLog("error", `Error updating testimonial: ${error}`, "api");
      res.status(500).json({ error: "Failed to update testimonial" });
    }
  });

  app.delete("/api/admin/testimonials/:id", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid testimonial ID" });
      const tenantId = getTenantId(req);
      const deleted = await storage.deleteTestimonial(id, tenantId);
      if (!deleted) return res.status(404).json({ error: "Testimonial not found" });
      auditLog(req, "soft_delete", "testimonials", id.toString());
      res.json({ success: true });
    } catch (error) {
      structuredLog("error", `Error deleting testimonial: ${error}`, "api");
      res.status(500).json({ error: "Failed to delete testimonial" });
    }
  });

  app.post("/api/admin/articles", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertArticleSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const sanitizedData = sanitizeObject(parsed.data, ["title", "excerpt", "content"]);
      const article = await storage.createArticle({ ...sanitizedData, tenantId: getTenantId(req) });
      auditLog(req, "create", "articles", article.id.toString());
      res.status(201).json(article);
    } catch (error) {
      structuredLog("error", `Error creating article: ${error}`, "api");
      res.status(500).json({ error: "Failed to create article" });
    }
  });

  app.patch("/api/admin/articles/:id", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid article ID" });
      const forbidden = rejectForbiddenFields(req.body);
      if (forbidden) return res.status(400).json({ error: forbidden });
      const parsed = insertArticleSchema.partial().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const tenantId = getTenantId(req);
      const sanitizedData = sanitizeObject(parsed.data, ["title", "excerpt", "content"]);
      const article = await storage.updateArticle(id, sanitizedData, tenantId);
      if (!article) return res.status(404).json({ error: "Article not found" });
      auditLog(req, "update", "articles", id.toString(), {}, sanitizedData);
      res.json(article);
    } catch (error) {
      structuredLog("error", `Error updating article: ${error}`, "api");
      res.status(500).json({ error: "Failed to update article" });
    }
  });

  app.delete("/api/admin/articles/:id", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid article ID" });
      const tenantId = getTenantId(req);
      const deleted = await storage.deleteArticle(id, tenantId);
      if (!deleted) return res.status(404).json({ error: "Article not found" });
      auditLog(req, "soft_delete", "articles", id.toString());
      res.json({ success: true });
    } catch (error) {
      structuredLog("error", `Error deleting article: ${error}`, "api");
      res.status(500).json({ error: "Failed to delete article" });
    }
  });

  app.post("/api/admin/treatment-plans", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertTreatmentPlanSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const sanitizedData = sanitizeObject(parsed.data, ["name", "description", "recommendedFor"]);
      const plan = await storage.createTreatmentPlan({ ...sanitizedData, tenantId: getTenantId(req) });
      auditLog(req, "create", "treatment_plans", plan.id.toString());
      res.status(201).json(plan);
    } catch (error) {
      structuredLog("error", `Error creating treatment plan: ${error}`, "api");
      res.status(500).json({ error: "Failed to create treatment plan" });
    }
  });

  app.patch("/api/admin/treatment-plans/:id", requireAuth, requireRole(...adminRoles), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid treatment plan ID" });
      const forbidden = rejectForbiddenFields(req.body);
      if (forbidden) return res.status(400).json({ error: forbidden });
      const parsed = insertTreatmentPlanSchema.partial().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const tenantId = getTenantId(req);
      const sanitizedData = sanitizeObject(parsed.data, ["name", "description", "recommendedFor"]);
      const plan = await storage.updateTreatmentPlan(id, sanitizedData, tenantId);
      if (!plan) return res.status(404).json({ error: "Treatment plan not found" });
      auditLog(req, "update", "treatment_plans", id.toString(), {}, parsed.data);
      res.json(plan);
    } catch (error) {
      structuredLog("error", `Error updating treatment plan: ${error}`, "api");
      res.status(500).json({ error: "Failed to update treatment plan" });
    }
  });

  app.get("/api/admin/branches", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      const allBranches = await storage.getBranches(tenantId);
      res.json(allBranches);
    } catch (error) {
      structuredLog("error", `Error fetching branches: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch branches" });
    }
  });

  app.post("/api/admin/branches", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const parsed = insertBranchSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const sanitizedData = sanitizeObject(parsed.data, ["name", "city", "state", "address", "phone", "email"]);
      const branch = await storage.createBranch({ ...sanitizedData, tenantId: getTenantId(req) });
      auditLog(req, "create", "branches", branch.id.toString(), undefined, sanitizedData);
      res.status(201).json(branch);
    } catch (error) {
      structuredLog("error", `Error creating branch: ${error}`, "api");
      res.status(500).json({ error: "Failed to create branch" });
    }
  });

  app.patch("/api/admin/branches/:id", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id) || id <= 0) return res.status(400).json({ error: "Invalid branch ID" });
      const parsed = insertBranchSchema.partial().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const tenantId = getTenantId(req);
      const existing = await storage.getBranchById(id, tenantId);
      if (!existing) return res.status(404).json({ error: "Branch not found" });
      const sanitizedData = sanitizeObject(parsed.data, ["name", "city", "state", "address", "phone", "email"]);
      const branch = await storage.updateBranch(id, sanitizedData, tenantId);
      auditLog(req, "update", "branches", id.toString(), { name: existing.name }, sanitizedData);
      res.json(branch);
    } catch (error) {
      structuredLog("error", `Error updating branch: ${error}`, "api");
      res.status(500).json({ error: "Failed to update branch" });
    }
  });

  app.get("/api/admin/users", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const { page, limit } = parsePage(req);
      const tenantId = getTenantId(req);
      const result = await storage.getUsers(page, limit, tenantId);
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching users: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.post("/api/admin/users", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({
        username: z.string().min(3).max(50),
        password: z.string().min(8).max(128),
        role: z.enum(["admin", "doctor", "sales", "marketing", "technician", "finance", "support"]),
        branchId: z.number().int().positive().nullable().optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const existing = await storage.getUserByUsername(parsed.data.username);
      if (existing) return res.status(409).json({ error: "Username already exists" });
      const hashedPw = await hashPassword(parsed.data.password);
      const user = await storage.createUser({ username: parsed.data.username, password: hashedPw, role: parsed.data.role as any, branchId: parsed.data.branchId ?? null, tenantId: getTenantId(req) });
      const { password, ...safeUser } = user;
      auditLog(req, "create", "users", user.id, {}, { username: parsed.data.username, role: parsed.data.role });
      res.status(201).json(safeUser);
    } catch (error) {
      structuredLog("error", `Error creating user: ${error}`, "api");
      res.status(500).json({ error: "Failed to create user" });
    }
  });

  app.patch("/api/admin/users/:id", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({
        role: z.enum(["admin", "doctor", "sales", "marketing", "technician", "finance", "support"]).optional(),
        isActive: z.boolean().optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const tenantId = getTenantId(req);
      const user = await storage.updateUser(req.params.id, parsed.data, tenantId);
      if (!user) return res.status(404).json({ error: "User not found" });
      const { password, ...safeUser } = user;
      auditLog(req, "update", "users", req.params.id, {}, parsed.data);
      res.json(safeUser);
    } catch (error) {
      structuredLog("error", `Error updating user: ${error}`, "api");
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  app.get("/api/admin/audit-logs", requireAuth, requireRole("super_admin", "admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const { page, limit } = parsePage(req);
      const action = req.query.action as string | undefined;
      const tableName = req.query.tableName as string | undefined;
      const username = req.query.username as string | undefined;
      const startDate = req.query.startDate as string | undefined;
      const endDate = req.query.endDate as string | undefined;
      const tenantId = getTenantId(req);
      const result = await storage.getAuditLogs({ action, tableName, username, startDate, endDate, page, limit, tenantId });
      res.json(result);
    } catch (error) {
      structuredLog("error", `Error fetching audit logs: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch audit logs" });
    }
  });

  app.post("/api/admin/users/:id/change-password", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const schema = z.object({ newPassword: z.string().min(8).max(128) });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid data", details: parsed.error.flatten() });
      const isSelf = req.user?.userId === req.params.id;
      const isSuperAdmin = req.user?.role === "super_admin";
      if (!isSelf && !isSuperAdmin) return res.status(403).json({ error: "Insufficient permissions" });
      const tenantId = getTenantId(req);
      const hashedPw = await hashPassword(parsed.data.newPassword);
      const changed = await storage.changeUserPassword(req.params.id, hashedPw, tenantId);
      if (!changed) return res.status(404).json({ error: "User not found" });
      auditLog(req, "change_password", "users", req.params.id);
      res.json({ success: true });
    } catch (error) {
      structuredLog("error", `Error changing password: ${error}`, "api");
      res.status(500).json({ error: "Failed to change password" });
    }
  });

  app.get("/api/billing/subscription", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      const tenantId = getTenantId(req);
      if (!tenantId) return res.status(400).json({ error: "Tenant context required" });
      const subscription = await storage.getSubscriptionByTenantId(tenantId);
      const stripeConfigured = !!process.env.STRIPE_SECRET_KEY;
      if (!subscription) {
        const now = new Date();
        const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return res.json({
          plan: "starter",
          status: "active",
          price: 2999,
          currentPeriodStart: periodStart.toISOString(),
          currentPeriodEnd: periodEnd.toISOString(),
          stripeConfigured,
        });
      }
      const allPlans = await storage.getPlans(true);
      const matchedPlan = allPlans.find(p => p.name.toLowerCase() === subscription.plan);
      res.json({
        plan: subscription.plan,
        status: subscription.status,
        price: matchedPlan?.price || 0,
        currentPeriodStart: subscription.currentPeriodStart?.toISOString(),
        currentPeriodEnd: subscription.currentPeriodEnd?.toISOString(),
        stripeSubscriptionId: subscription.stripeSubscriptionId,
        stripeConfigured,
      });
    } catch (error) {
      structuredLog("error", `Error fetching subscription: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch subscription" });
    }
  });

  app.get("/api/billing/plans", requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const activePlans = await storage.getPlans(true);
      res.json(activePlans);
    } catch (error) {
      structuredLog("error", `Error fetching plans: ${error}`, "api");
      res.status(500).json({ error: "Failed to fetch plans" });
    }
  });

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

  app.post("/api/billing/create-checkout", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      if (!stripeSecretKey) return res.status(503).json({ error: "Stripe is not configured. Set STRIPE_SECRET_KEY to enable billing." });
      const Stripe = (await import("stripe")).default;
      const stripe = new Stripe(stripeSecretKey);

      const tenantId = getTenantId(req);
      if (!tenantId) return res.status(400).json({ error: "Tenant context required" });

      const schema = z.object({ planId: z.number().int().positive() });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: "Invalid plan ID" });

      const selectedPlan = (await storage.getPlans(true)).find(p => p.id === parsed.data.planId);
      if (!selectedPlan) return res.status(404).json({ error: "Plan not found" });
      if (!selectedPlan.stripePriceId) return res.status(400).json({ error: "This plan has no Stripe price configured. Add a stripePriceId to the plan." });

      let customerId: string | undefined;
      const existingSub = await storage.getSubscriptionByTenantId(tenantId);
      if (existingSub?.stripeCustomerId) {
        customerId = existingSub.stripeCustomerId;
      }

      const sessionParams: any = {
        mode: "subscription",
        line_items: [{ price: selectedPlan.stripePriceId, quantity: 1 }],
        success_url: `${req.headers.origin || req.protocol + "://" + req.get("host")}/admin?billing=success`,
        cancel_url: `${req.headers.origin || req.protocol + "://" + req.get("host")}/admin?billing=cancelled`,
        metadata: { tenantId: tenantId.toString(), planName: selectedPlan.name.toLowerCase() },
      };
      if (customerId) sessionParams.customer = customerId;

      const session = await stripe.checkout.sessions.create(sessionParams);
      auditLog(req, "create_checkout", "subscriptions", session.id);
      res.json({ url: session.url, sessionId: session.id });
    } catch (error: any) {
      structuredLog("error", `Stripe checkout error: ${error}`, "billing");
      res.status(500).json({ error: "Failed to create checkout session" });
    }
  });

  app.post("/api/billing/portal", requireAuth, requireRole("super_admin"), async (req: AuthenticatedRequest, res) => {
    try {
      if (!stripeSecretKey) return res.status(503).json({ error: "Stripe is not configured" });
      const Stripe = (await import("stripe")).default;
      const stripe = new Stripe(stripeSecretKey);

      const tenantId = getTenantId(req);
      if (!tenantId) return res.status(400).json({ error: "Tenant context required" });

      const subscription = await storage.getSubscriptionByTenantId(tenantId);
      if (!subscription?.stripeCustomerId) return res.status(400).json({ error: "No active Stripe subscription found. Please subscribe to a plan first." });

      const portalSession = await stripe.billingPortal.sessions.create({
        customer: subscription.stripeCustomerId,
        return_url: `${req.headers.origin || req.protocol + "://" + req.get("host")}/admin`,
      });
      res.json({ url: portalSession.url });
    } catch (error: any) {
      structuredLog("error", `Stripe portal error: ${error}`, "billing");
      res.status(500).json({ error: "Failed to create billing portal session" });
    }
  });

  app.post("/api/billing/webhook", async (req, res) => {
    try {
      if (!stripeSecretKey) return res.status(503).json({ error: "Stripe not configured" });
      const Stripe = (await import("stripe")).default;
      const stripe = new Stripe(stripeSecretKey);

      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
      let event: any;

      if (webhookSecret) {
        const sig = req.headers["stripe-signature"] as string;
        if (!sig) return res.status(400).json({ error: "Missing stripe-signature header" });
        const rawBody = (req as any).rawBody;
        if (!rawBody) return res.status(400).json({ error: "Missing raw body for signature verification" });
        event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
      } else {
        structuredLog("warn", "Stripe webhook received without STRIPE_WEBHOOK_SECRET — signature not verified", "billing");
        event = req.body;
      }

      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object;
          const tenantId = parseInt(session.metadata?.tenantId);
          const planName = session.metadata?.planName || "starter";
          if (tenantId) {
            await storage.createOrUpdateSubscription({
              tenantId,
              stripeCustomerId: session.customer,
              stripeSubscriptionId: session.subscription,
              plan: planName,
              status: "active",
              currentPeriodStart: new Date(),
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            });
            structuredLog("info", `Subscription activated for tenant ${tenantId}: ${planName}`, "billing");
          }
          break;
        }
        case "customer.subscription.updated": {
          const subscription = event.data.object;
          const tenantId = parseInt(subscription.metadata?.tenantId || "0");
          if (tenantId) {
            await storage.createOrUpdateSubscription({
              tenantId,
              stripeSubscriptionId: subscription.id,
              status: subscription.status,
              currentPeriodStart: new Date(subscription.current_period_start * 1000),
              currentPeriodEnd: new Date(subscription.current_period_end * 1000),
            });
          }
          break;
        }
        case "customer.subscription.deleted": {
          const subscription = event.data.object;
          const tenantId = parseInt(subscription.metadata?.tenantId || "0");
          if (tenantId) {
            await storage.createOrUpdateSubscription({
              tenantId,
              stripeSubscriptionId: subscription.id,
              status: "cancelled",
              plan: "starter",
            });
            structuredLog("info", `Subscription cancelled for tenant ${tenantId}`, "billing");
          }
          break;
        }
        case "invoice.payment_failed": {
          const invoice = event.data.object;
          structuredLog("warn", `Payment failed for customer ${invoice.customer}`, "billing");
          break;
        }
      }

      res.json({ received: true });
    } catch (error: any) {
      structuredLog("error", `Stripe webhook error: ${error}`, "billing");
      res.status(400).json({ error: `Webhook error: ${error.message}` });
    }
  });

  return httpServer;
}
