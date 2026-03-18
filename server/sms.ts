import { structuredLog } from "./logger";

const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER;

const smsEnabled = !!(TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_PHONE_NUMBER);

if (smsEnabled) {
  structuredLog("info", "SMS delivery enabled via Twilio", "sms");
} else {
  structuredLog("info", "SMS delivery disabled — set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER to enable", "sms");
}

export function isSmsEnabled(): boolean {
  return smsEnabled;
}

export async function sendSms(to: string, body: string): Promise<boolean> {
  if (!smsEnabled) {
    structuredLog("info", `[SMS SIMULATED] To: ${to} | Body: ${body}`, "sms");
    return false;
  }

  try {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`;
    const auth = Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString("base64");

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        To: to,
        From: TWILIO_PHONE_NUMBER!,
        Body: body,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      structuredLog("error", `SMS delivery failed: ${error}`, "sms");
      return false;
    }

    structuredLog("info", `SMS sent to ${to.slice(0, 6)}***`, "sms");
    return true;
  } catch (error) {
    structuredLog("error", `SMS delivery error: ${error}`, "sms");
    return false;
  }
}

export async function sendOtpSms(phone: string, code: string): Promise<boolean> {
  const body = `Your Roota Hair Clinic verification code is: ${code}. Valid for 5 minutes. Do not share this code.`;
  return sendSms(phone, body);
}
