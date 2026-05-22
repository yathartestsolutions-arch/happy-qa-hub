import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const LeadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  services: z.string().trim().max(400).optional().default(""),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(1).max(4000),
  recaptchaToken: z.string().optional(),
});

type RecaptchaResult = {
  success: boolean | null;
  score: number | null;
  action: string | null;
  errorCodes: string[];
};

const SPAM_THRESHOLD = 0.5;

async function verifyRecaptcha(token: string | undefined): Promise<RecaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return { success: null, score: null, action: null, errorCodes: [] };
  if (!token) throw new Error("Missing reCAPTCHA token");
  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as {
    success: boolean;
    score?: number;
    action?: string;
    "error-codes"?: string[];
  };
  const result: RecaptchaResult = {
    success: data.success,
    score: typeof data.score === "number" ? data.score : null,
    action: data.action ?? null,
    errorCodes: data["error-codes"] ?? [],
  };
  if (!data.success) {
    throw Object.assign(new Error(`reCAPTCHA verification failed: ${result.errorCodes.join(", ")}`), { recaptcha: result });
  }
  if (result.score !== null && result.score < SPAM_THRESHOLD) {
    throw Object.assign(new Error("reCAPTCHA score too low — submission flagged as spam."), { recaptcha: result });
  }
  return result;
}

const GATEWAY = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

function encodeRFC2822(to: string, from: string, subject: string, html: string, replyTo: string) {
  const lines = [
    `To: ${to}`,
    `From: ${from}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    'Content-Type: text/html; charset="UTF-8"',
    "",
    html,
  ].join("\r\n");
  // base64url encode
  return Buffer.from(lines, "utf-8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => LeadSchema.parse(input))
  .handler(async ({ data }) => {
    const userAgent = getRequestHeader("user-agent") ?? null;
    const ipAddress = getRequestIP({ xForwardedFor: true }) ?? null;

    let recaptcha: RecaptchaResult;
    try {
      recaptcha = await verifyRecaptcha(data.recaptchaToken);
    } catch (err) {
      // Persist the blocked attempt for trend analysis, then rethrow.
      const captured = (err as { recaptcha?: RecaptchaResult }).recaptcha ?? {
        success: false, score: null, action: null, errorCodes: [],
      };
      await persistLead(data, captured, userAgent, ipAddress).catch((e) =>
        console.error("Failed to log blocked lead:", e),
      );
      throw err;
    }

    // Save to database first so we never lose a lead even if email fails.
    await persistLead(data, recaptcha, userAgent, ipAddress);

    const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
    const GOOGLE_MAIL_API_KEY = process.env.GOOGLE_MAIL_API_KEY;
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");
    if (!GOOGLE_MAIL_API_KEY) throw new Error("GOOGLE_MAIL_API_KEY is not configured");

    const headers = {
      Authorization: `Bearer ${LOVABLE_API_KEY}`,
      "X-Connection-Api-Key": GOOGLE_MAIL_API_KEY,
      "Content-Type": "application/json",
    };

    const profileRes = await fetch(`${GATEWAY}/users/me/profile`, { headers });
    if (!profileRes.ok) {
      throw new Error(`Failed to read Gmail profile [${profileRes.status}]: ${await profileRes.text()}`);
    }
    const { emailAddress } = (await profileRes.json()) as { emailAddress: string };

    const subject = `New Yathar Test lead — ${data.name}${data.company ? ` (${data.company})` : ""}`;
    const html = `
      <div style="font-family:Arial,sans-serif;font-size:14px;color:#111;line-height:1.55;max-width:560px">
        <h2 style="margin:0 0 16px;font-size:18px">New contact form submission</h2>
        <table style="border-collapse:collapse;width:100%">
          ${row("Name", data.name)}
          ${row("Email", data.email)}
          ${data.company ? row("Company", data.company) : ""}
          ${data.phone ? row("Phone", data.phone) : ""}
          ${data.services ? row("Services", data.services) : ""}
          ${data.budget ? row("Budget", data.budget) : ""}
          ${data.timeline ? row("Timeline", data.timeline) : ""}
          ${recaptcha.score !== null ? row("reCAPTCHA score", recaptcha.score.toFixed(2)) : ""}
        </table>
        <h3 style="margin:24px 0 8px;font-size:15px">Message</h3>
        <div style="white-space:pre-wrap;padding:12px 14px;background:#f6f7f9;border-radius:8px">${esc(data.message)}</div>
        <p style="margin-top:24px;color:#777;font-size:12px">Sent from the Yathar Test contact form.</p>
      </div>`;

    const raw = encodeRFC2822(
      emailAddress,
      `Yathar Test Website <${emailAddress}>`,
      subject,
      html,
      data.email,
    );

    const sendRes = await fetch(`${GATEWAY}/users/me/messages/send`, {
      method: "POST",
      headers,
      body: JSON.stringify({ raw }),
    });
    if (!sendRes.ok) {
      // Email failed but the lead is already saved — surface error.
      throw new Error(`Gmail send failed [${sendRes.status}]: ${await sendRes.text()}`);
    }

    return { ok: true };
  });

async function persistLead(
  data: z.infer<typeof LeadSchema>,
  recaptcha: RecaptchaResult,
  userAgent: string | null,
  ipAddress: string | null,
) {
  const { error } = await supabaseAdmin.from("leads").insert({
    name: data.name,
    email: data.email,
    company: data.company || null,
    phone: data.phone || null,
    services: data.services || null,
    budget: data.budget || null,
    timeline: data.timeline || null,
    message: data.message,
    recaptcha_score: recaptcha.score,
    recaptcha_success: recaptcha.success,
    recaptcha_action: recaptcha.action,
    user_agent: userAgent,
    ip_address: ipAddress,
  });
  if (error) throw new Error(`Failed to save lead: ${error.message}`);
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;width:110px">${esc(label)}</td>
    <td style="padding:6px 0;color:#111">${esc(value)}</td>
  </tr>`;
}
