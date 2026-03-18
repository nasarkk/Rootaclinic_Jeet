import { structuredLog } from "./logger";

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const EMAIL_FROM = process.env.EMAIL_FROM || "noreply@rootahairclinic.com";
const EMAIL_FROM_NAME = process.env.EMAIL_FROM_NAME || "Roota Hair Clinic";

const emailEnabled = !!SENDGRID_API_KEY;

if (emailEnabled) {
  structuredLog("info", "Email delivery enabled via SendGrid", "email");
} else {
  structuredLog("info", "Email delivery disabled — set SENDGRID_API_KEY to enable", "email");
}

export function isEmailEnabled(): boolean {
  return emailEnabled;
}

async function sendEmail(to: string, subject: string, htmlContent: string): Promise<boolean> {
  if (!emailEnabled) {
    structuredLog("info", `[EMAIL SIMULATED] To: ${to} | Subject: ${subject}`, "email");
    return false;
  }

  try {
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${SENDGRID_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: EMAIL_FROM, name: EMAIL_FROM_NAME },
        subject,
        content: [{ type: "text/html", value: htmlContent }],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      structuredLog("error", `Email delivery failed: ${error}`, "email");
      return false;
    }

    structuredLog("info", `Email sent to ${to.slice(0, 3)}***`, "email");
    return true;
  } catch (error) {
    structuredLog("error", `Email delivery error: ${error}`, "email");
    return false;
  }
}

const brandColor = "#2d7a7a";

function wrapInTemplate(content: string): string {
  return `
    <div style="max-width:600px;margin:0 auto;font-family:'Inter',Arial,sans-serif;color:#333;">
      <div style="background:${brandColor};padding:20px 24px;text-align:center;">
        <h1 style="margin:0;font-family:'Playfair Display',Georgia,serif;color:#fff;font-size:22px;">Roota Hair Clinic</h1>
      </div>
      <div style="padding:24px;background:#fff;">
        ${content}
      </div>
      <div style="padding:16px 24px;background:#f5f2eb;text-align:center;font-size:12px;color:#888;">
        <p style="margin:0;">Roota Hair Clinic | India's First Hybrid Hair Clinic</p>
        <p style="margin:4px 0 0;">+91-9699581541 | rootahairclinic.com</p>
      </div>
    </div>
  `;
}

export async function sendAssessmentConfirmation(to: string, name: string, hairScore: number): Promise<boolean> {
  const subject = `Assessment Received - Your Hair Health Score: ${hairScore}/100`;
  const html = wrapInTemplate(`
    <h2 style="font-family:'Playfair Display',Georgia,serif;color:${brandColor};margin-top:0;">Hi ${name},</h2>
    <p>Thank you for completing your hair health assessment with Roota Hair Clinic.</p>
    <div style="background:#f0f9f6;border-radius:8px;padding:16px;text-align:center;margin:16px 0;">
      <p style="margin:0;font-size:14px;color:#666;">Your Hair Health Score</p>
      <p style="margin:8px 0 0;font-size:36px;font-weight:bold;color:${brandColor};">${hairScore}/100</p>
    </div>
    <h3 style="color:#333;">What Happens Next?</h3>
    <ol style="color:#555;line-height:1.8;">
      <li>Our specialist will review your assessment</li>
      <li>We'll schedule a convenient at-home visit</li>
      <li>A doctor will review your report and create a treatment plan</li>
      <li>Your personalized treatment will be delivered to your door</li>
    </ol>
    <p>We'll contact you within <strong>24-48 hours</strong> to schedule your first visit.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://rootahairclinic.com/dashboard" style="background:${brandColor};color:#fff;padding:12px 32px;border-radius:6px;text-decoration:none;font-weight:600;">View My Dashboard</a>
    </div>
  `);
  return sendEmail(to, subject, html);
}

export async function sendAppointmentScheduled(to: string, name: string, date: string, time: string, technicianName?: string): Promise<boolean> {
  const subject = `Appointment Scheduled - ${date}`;
  const html = wrapInTemplate(`
    <h2 style="font-family:'Playfair Display',Georgia,serif;color:${brandColor};margin-top:0;">Hi ${name},</h2>
    <p>Your at-home visit has been scheduled!</p>
    <div style="background:#f0f9f6;border-radius:8px;padding:16px;margin:16px 0;">
      <p style="margin:0 0 8px;"><strong>Date:</strong> ${date}</p>
      <p style="margin:0 0 8px;"><strong>Time:</strong> ${time}</p>
      ${technicianName ? `<p style="margin:0;"><strong>Specialist:</strong> ${technicianName}</p>` : ""}
    </div>
    <p>Our specialist will visit you at your registered address. Please ensure someone is available during the scheduled time.</p>
    <p style="color:#888;font-size:13px;">Need to reschedule? Call us at +91-9699581541</p>
  `);
  return sendEmail(to, subject, html);
}

export async function sendReviewCompleted(to: string, name: string, diagnosis: string): Promise<boolean> {
  const subject = "Your Doctor Review is Ready";
  const html = wrapInTemplate(`
    <h2 style="font-family:'Playfair Display',Georgia,serif;color:${brandColor};margin-top:0;">Hi ${name},</h2>
    <p>Great news! Your doctor has completed the review of your hair assessment.</p>
    <div style="background:#f0f9f6;border-radius:8px;padding:16px;margin:16px 0;">
      <p style="margin:0;font-size:14px;color:#666;">Diagnosis Summary</p>
      <p style="margin:8px 0 0;color:#333;">${diagnosis}</p>
    </div>
    <p>Log in to your dashboard to see the full diagnosis, prescription, and recommended treatment plan.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://rootahairclinic.com/dashboard" style="background:${brandColor};color:#fff;padding:12px 32px;border-radius:6px;text-decoration:none;font-weight:600;">View Full Review</a>
    </div>
  `);
  return sendEmail(to, subject, html);
}

export async function sendTreatmentShipped(to: string, name: string, courierName?: string, trackingNumber?: string): Promise<boolean> {
  const subject = "Your Treatment Has Been Shipped!";
  const html = wrapInTemplate(`
    <h2 style="font-family:'Playfair Display',Georgia,serif;color:${brandColor};margin-top:0;">Hi ${name},</h2>
    <p>Your personalized treatment package has been shipped!</p>
    ${courierName || trackingNumber ? `
    <div style="background:#f0f9f6;border-radius:8px;padding:16px;margin:16px 0;">
      ${courierName ? `<p style="margin:0 0 8px;"><strong>Courier:</strong> ${courierName}</p>` : ""}
      ${trackingNumber ? `<p style="margin:0;"><strong>Tracking:</strong> ${trackingNumber}</p>` : ""}
    </div>
    ` : ""}
    <p>You can track your delivery status in your patient dashboard.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://rootahairclinic.com/dashboard" style="background:${brandColor};color:#fff;padding:12px 32px;border-radius:6px;text-decoration:none;font-weight:600;">Track Delivery</a>
    </div>
  `);
  return sendEmail(to, subject, html);
}

export async function sendNewLeadAlert(to: string, leadName: string, phone: string, hairScore: number): Promise<boolean> {
  const subject = `New Lead: ${leadName} (Score: ${hairScore})`;
  const html = wrapInTemplate(`
    <h2 style="font-family:'Playfair Display',Georgia,serif;color:${brandColor};margin-top:0;">New Patient Assessment</h2>
    <div style="background:#f0f9f6;border-radius:8px;padding:16px;margin:16px 0;">
      <p style="margin:0 0 8px;"><strong>Name:</strong> ${leadName}</p>
      <p style="margin:0 0 8px;"><strong>Phone:</strong> ${phone}</p>
      <p style="margin:0;"><strong>Hair Health Score:</strong> ${hairScore}/100</p>
    </div>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://rootahairclinic.com/admin" style="background:${brandColor};color:#fff;padding:12px 32px;border-radius:6px;text-decoration:none;font-weight:600;">View in Admin</a>
    </div>
  `);
  return sendEmail(to, subject, html);
}
