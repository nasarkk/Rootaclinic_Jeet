import { db } from "./db";
import { leads, appointments, doctorReviews, parcels, notifications, followUps, auditLogs, users, branches } from "@shared/schema";
import { count } from "drizzle-orm";
import { hashPassword } from "./auth";
import { structuredLog } from "./logger";

const indianNames = [
  { fullName: "Rahul Sharma", gender: "Male", age: 32, city: "Mumbai", state: "Maharashtra" },
  { fullName: "Priya Menon", gender: "Female", age: 28, city: "Mumbai", state: "Maharashtra" },
  { fullName: "Anil Kumar", gender: "Male", age: 45, city: "Delhi", state: "Delhi" },
  { fullName: "Sneha Patel", gender: "Female", age: 35, city: "Ahmedabad", state: "Gujarat" },
  { fullName: "Vikram Reddy", gender: "Male", age: 38, city: "Hyderabad", state: "Telangana" },
  { fullName: "Deepa Nair", gender: "Female", age: 30, city: "Bangalore", state: "Karnataka" },
  { fullName: "Karthik Iyer", gender: "Male", age: 41, city: "Chennai", state: "Tamil Nadu" },
  { fullName: "Meera Joshi", gender: "Female", age: 27, city: "Pune", state: "Maharashtra" },
  { fullName: "Suresh Pandey", gender: "Male", age: 36, city: "Delhi", state: "Delhi" },
  { fullName: "Anita Desai", gender: "Female", age: 33, city: "Mumbai", state: "Maharashtra" },
  { fullName: "Rajesh Gupta", gender: "Male", age: 50, city: "Delhi", state: "Delhi" },
  { fullName: "Kavita Singh", gender: "Female", age: 29, city: "Bangalore", state: "Karnataka" },
  { fullName: "Amit Verma", gender: "Male", age: 34, city: "Mumbai", state: "Maharashtra" },
  { fullName: "Pooja Mishra", gender: "Female", age: 31, city: "Hyderabad", state: "Telangana" },
  { fullName: "Sanjay Thakur", gender: "Male", age: 42, city: "Pune", state: "Maharashtra" },
  { fullName: "Nisha Agarwal", gender: "Female", age: 26, city: "Ahmedabad", state: "Gujarat" },
  { fullName: "Manish Kapoor", gender: "Male", age: 39, city: "Delhi", state: "Delhi" },
  { fullName: "Ritu Chauhan", gender: "Female", age: 37, city: "Mumbai", state: "Maharashtra" },
  { fullName: "Arjun Mehta", gender: "Male", age: 44, city: "Bangalore", state: "Karnataka" },
  { fullName: "Sunita Rao", gender: "Female", age: 40, city: "Chennai", state: "Tamil Nadu" },
  { fullName: "Dheeraj Malhotra", gender: "Male", age: 33, city: "Mumbai", state: "Maharashtra" },
  { fullName: "Swati Kulkarni", gender: "Female", age: 25, city: "Pune", state: "Maharashtra" },
  { fullName: "Vivek Saxena", gender: "Male", age: 47, city: "Delhi", state: "Delhi" },
  { fullName: "Lata Bhatt", gender: "Female", age: 34, city: "Ahmedabad", state: "Gujarat" },
  { fullName: "Nikhil Jain", gender: "Male", age: 30, city: "Bangalore", state: "Karnataka" },
];

const hairConditions = ["Male Pattern Baldness", "Female Pattern Hair Loss", "Alopecia Areata", "Telogen Effluvium", "Androgenetic Alopecia", "Diffuse Hair Thinning", "Frontal Thinning", "Crown Thinning", "Receding Hairline", "Post-Pregnancy Hair Loss"];
const severities = ["mild", "moderate", "severe"];
const durations = ["less_than_6_months", "6_months_to_1_year", "1_to_3_years", "more_than_3_years"];
const areasAffected = ["crown", "temples", "frontal", "overall", "crown_and_temples", "frontal_and_crown"];
const diets = ["vegetarian", "non_vegetarian", "vegan", "mixed"];
const stressLevels = ["low", "moderate", "high", "very_high"];
const sources = ["website", "google_ads", "facebook", "instagram", "referral", "walk_in", "phone_call", "whatsapp"];
const leadStatuses = ["new", "contacted", "scheduled", "in_progress", "completed", "follow_up", "lost"];

const doctorNames = ["Dr. Ritesh Safariya", "Dr. Priyanka Deshmukh", "Dr. Arun Sharma", "Dr. Neha Kapoor"];
const technicianNames = ["Ravi Kumar", "Sonu Singh", "Deepak Patil", "Anjali Gupta", "Manoj Verma"];
const courierNames = ["BlueDart", "DTDC", "Delhivery", "Ekart", "Shadowfax"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomPhone(): string {
  return `+91${randomInt(7000000000, 9999999999)}`;
}

function randomDate(daysBack: number): Date {
  const now = new Date();
  const past = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);
  return new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()));
}

function formatDate(d: Date): string {
  return d.toISOString().split("T")[0];
}

function randomFutureDate(daysAhead: number): string {
  const now = new Date();
  const future = new Date(now.getTime() + Math.random() * daysAhead * 24 * 60 * 60 * 1000);
  return formatDate(future);
}

function randomTrackingNumber(): string {
  const prefix = randomItem(["BD", "DT", "DL", "EK", "SF"]);
  return `${prefix}${randomInt(100000000, 999999999)}`;
}

export async function seedSampleData() {
  const [leadCount] = await db.select({ total: count() }).from(leads);
  const [auditCountCheck] = await db.select({ total: count() }).from(auditLogs);
  const hasLeads = (leadCount?.total || 0) >= 10;
  const hasAuditLogs = (auditCountCheck?.total || 0) >= 20;

  if (hasLeads && hasAuditLogs) {
    structuredLog("info", "Sample data already exists, skipping seed", "seed");
    return;
  }

  if (hasLeads && !hasAuditLogs) {
    structuredLog("info", "Leads exist but audit logs missing, seeding audit logs...", "seed");
    const allLeads = await db.select({ id: leads.id, fullName: leads.fullName }).from(leads).limit(25);
    const createdLeads = allLeads.map(l => ({ id: l.id, fullName: l.fullName, status: "completed" }));
    await seedAuditLogs(createdLeads);
    return;
  }

  structuredLog("info", "Seeding comprehensive sample data for team...", "seed");

  const existingBranches = await db.select().from(branches);
  const branchIds = existingBranches.map(b => b.id);

  const staffUsers = [
    { username: "dr.ritesh", password: await hashPassword("Doctor@123"), role: "doctor" },
    { username: "dr.priyanka", password: await hashPassword("Doctor@123"), role: "doctor" },
    { username: "sales.ravi", password: await hashPassword("Sales@123"), role: "sales" },
    { username: "tech.sonu", password: await hashPassword("Technician@123"), role: "technician" },
    { username: "support.anjali", password: await hashPassword("Support@123"), role: "support" },
    { username: "marketing.neha", password: await hashPassword("Marketing@123"), role: "marketing" },
  ];

  const defaultTenantId = 1;
  for (const staff of staffUsers) {
    try {
      await db.insert(users).values({
        ...staff,
        tenantId: defaultTenantId,
        branchId: branchIds.length > 0 ? randomItem(branchIds) : null,
      });
    } catch (e: any) {
      if (e.code !== "23505") throw e;
    }
  }
  structuredLog("info", "Staff users seeded", "seed");

  const createdLeads: { id: number; fullName: string; status: string }[] = [];

  for (let i = 0; i < 25; i++) {
    const person = indianNames[i];
    const status = randomItem(leadStatuses);
    const hairScore = randomInt(20, 85);
    const createdAt = randomDate(90);

    try {
      const [lead] = await db.insert(leads).values({
        tenantId: defaultTenantId,
        fullName: person.fullName,
        email: `${person.fullName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
        phone: randomPhone(),
        age: person.age,
        gender: person.gender,
        hairCondition: randomItem(hairConditions),
        severity: randomItem(severities),
        duration: randomItem(durations),
        areasAffected: randomItem(areasAffected),
        diet: randomItem(diets),
        stressLevel: randomItem(stressLevels),
        sleepHours: `${randomInt(4, 9)}`,
        medicalHistory: randomItem(["None", "Thyroid", "Diabetes", "PCOS", "Iron deficiency", "None"]),
        currentTreatments: randomItem(["None", "Minoxidil", "Biotin supplements", "Home remedies", "PRP therapy", "None"]),
        preferredDate: randomFutureDate(30),
        preferredTime: randomItem(["morning", "afternoon", "evening"]),
        address: `${randomInt(1, 500)}, ${randomItem(["Sector", "Block", "Lane", "Road"])} ${randomInt(1, 50)}`,
        city: person.city,
        state: person.state,
        pincode: `${randomInt(100000, 999999)}`,
        notes: randomItem([
          "Interested in PRP therapy", "Wants at-home visit first", "Price sensitive, offer EMI",
          "Referred by existing patient", "Tried other clinics before", "First time seeking treatment",
          "Wants transplant consultation", "Prefers weekend appointments", null, null,
        ]),
        hairScore,
        source: randomItem(sources),
        branchId: branchIds.length > 0 ? randomItem(branchIds) : null,
        consent: true,
        status,
        createdAt,
        updatedAt: createdAt,
      }).returning();

      createdLeads.push({ id: lead.id, fullName: lead.fullName, status: lead.status });
    } catch (e: any) {
      if (e.code === "23505") continue;
      throw e;
    }
  }

  structuredLog("info", `${createdLeads.length} sample leads seeded`, "seed");

  const appointmentStatuses = ["scheduled", "confirmed", "in_progress", "completed", "cancelled"];
  let apptCount = 0;
  for (const lead of createdLeads) {
    if (["new", "lost"].includes(lead.status)) continue;
    const numAppts = randomInt(1, 3);
    for (let j = 0; j < numAppts; j++) {
      const apptStatus = lead.status === "completed" ? "completed" : randomItem(appointmentStatuses);
      await db.insert(appointments).values({
        leadId: lead.id,
        type: randomItem(["home_visit", "clinic_visit", "video_call"]),
        scheduledDate: j === 0 ? formatDate(randomDate(60)) : randomFutureDate(14),
        scheduledTime: randomItem(["09:00", "10:30", "11:00", "14:00", "15:30", "17:00", "18:30"]),
        technicianName: randomItem(technicianNames),
        status: apptStatus,
        notes: randomItem([
          "Patient prefers morning slot", "First assessment visit", "Follow-up PRP session",
          "Sample collection pending", "Patient requested reschedule", null,
        ]),
        branchId: branchIds.length > 0 ? randomItem(branchIds) : null,
      });
      apptCount++;
    }
  }
  structuredLog("info", `${apptCount} sample appointments seeded`, "seed");

  let reviewCount = 0;
  for (const lead of createdLeads) {
    if (["new", "contacted"].includes(lead.status)) continue;
    if (Math.random() > 0.7) continue;
    const reviewStatus = lead.status === "completed" ? "completed" : randomItem(["pending", "in_review", "completed"]);
    await db.insert(doctorReviews).values({
      leadId: lead.id,
      doctorName: randomItem(doctorNames),
      diagnosis: randomItem([
        "Grade II Androgenetic Alopecia (Hamilton-Norwood Scale)",
        "Diffuse thinning due to nutritional deficiency",
        "Telogen effluvium secondary to stress",
        "Female pattern hair loss (Ludwig Grade I)",
        "Early-stage male pattern baldness with miniaturized follicles",
        "Alopecia areata - localized patches on crown region",
      ]),
      prescription: randomItem([
        "Minoxidil 5% topical twice daily, Finasteride 1mg daily, Biotin 10000mcg",
        "Iron supplements, Vitamin D3, Minoxidil 2% solution, Low-level laser therapy",
        "PRP therapy every 4 weeks x 6 sessions, Topical Redensyl serum, DHT blocker supplements",
        "Custom compounded solution (Minoxidil + Finasteride + Biotin), Monthly GFC therapy",
        "Ketoconazole shampoo, Zinc supplements, Stress management referral, Monthly follow-up",
      ]),
      treatmentPlan: randomItem(["Basic Care - 3 months", "Advanced Restoration - 6 months", "Premium Complete - 12 months"]),
      reviewStatus,
    });
    reviewCount++;
  }
  structuredLog("info", `${reviewCount} sample doctor reviews seeded`, "seed");

  let parcelCount = 0;
  for (const lead of createdLeads) {
    if (["new", "contacted", "lost"].includes(lead.status)) continue;
    if (Math.random() > 0.6) continue;
    const deliveryStatus = randomItem(["processing", "packed", "shipped", "in_transit", "delivered"]);
    await db.insert(parcels).values({
      leadId: lead.id,
      trackingNumber: randomTrackingNumber(),
      courierName: randomItem(courierNames),
      deliveryStatus,
    });
    parcelCount++;
  }
  structuredLog("info", `${parcelCount} sample parcels seeded`, "seed");

  let followUpCount = 0;
  for (const lead of createdLeads) {
    if (["new", "lost"].includes(lead.status)) continue;
    const numFollowUps = randomInt(0, 3);
    for (let j = 0; j < numFollowUps; j++) {
      const followUpStatus = randomItem(["pending", "completed", "missed", "rescheduled"]);
      await db.insert(followUps).values({
        leadId: lead.id,
        scheduledDate: j < 1 ? formatDate(randomDate(30)) : randomFutureDate(14),
        type: randomItem(["check_in", "treatment_review", "callback", "prescription_refill", "progress_photo"]),
        notes: randomItem([
          "Patient reported improvement in hair density",
          "Need to discuss treatment upgrade",
          "Missed last appointment, reschedule required",
          "Follow up on medication side effects",
          "Progress photos due this visit",
          "Patient wants to add PRP sessions",
          null,
        ]),
        status: followUpStatus,
        completedAt: followUpStatus === "completed" ? randomDate(7) : null,
      });
      followUpCount++;
    }
  }
  structuredLog("info", `${followUpCount} sample follow-ups seeded`, "seed");

  let notifCount = 0;
  for (const lead of createdLeads) {
    const numNotifs = randomInt(1, 3);
    for (let j = 0; j < numNotifs; j++) {
      const notifType = randomItem(["email", "sms"]);
      const template = randomItem([
        "welcome", "appointment_reminder", "assessment_complete", "treatment_shipped",
        "follow_up_reminder", "review_ready", "payment_received",
      ]);
      await db.insert(notifications).values({
        leadId: lead.id,
        type: notifType,
        templateName: template,
        status: randomItem(["sent", "delivered", "failed", "queued"]),
        content: `${template.replace(/_/g, " ")} notification for ${lead.fullName}`,
        sentAt: randomDate(30),
      });
      notifCount++;
    }
  }
  structuredLog("info", `${notifCount} sample notifications seeded`, "seed");

  await seedAuditLogs(createdLeads);

  structuredLog("info", "=== SAMPLE DATA SEEDING COMPLETE ===", "seed");
  structuredLog("info", `Summary: ${createdLeads.length} leads, ${apptCount} appointments, ${reviewCount} reviews, ${parcelCount} parcels, ${followUpCount} follow-ups, ${notifCount} notifications, 50 audit logs`, "seed");
  structuredLog("info", "Staff accounts created: dr.ritesh, dr.priyanka, sales.ravi, tech.sonu, support.anjali, marketing.neha (all password: Role@123 format)", "seed");
}

async function seedAuditLogs(createdLeads: { id: number; fullName: string; status: string }[]) {
  const auditActions = [
    { action: "lead.create", tableName: "leads" },
    { action: "lead.status_change", tableName: "leads" },
    { action: "appointment.create", tableName: "appointments" },
    { action: "appointment.update", tableName: "appointments" },
    { action: "review.create", tableName: "doctor_reviews" },
    { action: "review.complete", tableName: "doctor_reviews" },
    { action: "parcel.create", tableName: "parcels" },
    { action: "parcel.status_change", tableName: "parcels" },
    { action: "user.login", tableName: "users" },
    { action: "user.logout", tableName: "users" },
    { action: "follow_up.create", tableName: "follow_ups" },
    { action: "notification.send", tableName: "notifications" },
  ];

  const staffUsernames = ["admin", "dr.ritesh", "dr.priyanka", "sales.ravi", "tech.sonu", "support.anjali"];

  let auditCount = 0;
  for (let i = 0; i < 50; i++) {
    const action = randomItem(auditActions);
    const lead = randomItem(createdLeads);
    const username = randomItem(staffUsernames);
    await db.insert(auditLogs).values({
      userId: username,
      username,
      action: action.action,
      tableName: action.tableName,
      recordId: String(lead.id),
      newValues: {
        leadName: lead.fullName,
        description: `${action.action.replace(/\./g, " ")} for ${lead.fullName}`,
      },
      ipAddress: `192.168.1.${randomInt(1, 254)}`,
    });
    auditCount++;
  }
  structuredLog("info", `${auditCount} sample audit logs seeded`, "seed");
}
