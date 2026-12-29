import nodemailer from "nodemailer";

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function hasResendConfig(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim()
  );
}

function hasSmtpConfig(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim()
  );
}

export function isEmailServiceConfigured(): boolean {
  return hasResendConfig() || hasSmtpConfig();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailText(payload: ContactSubmission): string {
  return [
    "New portfolio inquiry received:",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

function buildEmailHtml(payload: ContactSubmission): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
      <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
    </div>
  `;
}

async function sendViaResend(payload: ContactSubmission): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY!.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL!.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: buildEmailText(payload),
      html: buildEmailHtml(payload),
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errorBody}`);
  }
}

async function sendViaSmtp(payload: ContactSubmission): Promise<void> {
  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL!.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: payload.email,
    subject: `[Portfolio] ${payload.subject}`,
    text: buildEmailText(payload),
    html: buildEmailHtml(payload),
  });
}

export async function deliverContactEmail(
  payload: ContactSubmission
): Promise<void> {
  if (hasResendConfig()) {
    await sendViaResend(payload);
    return;
  }
  if (hasSmtpConfig()) {
    await sendViaSmtp(payload);
    return;
  }
  throw new Error("EMAIL_SERVICE_UNCONFIGURED");
}
