import { NextResponse } from "next/server";
import {
  deliverContactEmail,
  isEmailServiceConfigured,
} from "@/lib/contact-service";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface RequestBody {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
}

export async function POST(request: Request) {
  let body: RequestBody;
  try {
    body = (await request.json()) as RequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  // Reject automated honeypot submissions silently with validation failure
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim()) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission detected." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2 to 100 characters)." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 150) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!subject || subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a subject (3 to 160 characters)." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a message between 10 and 3000 characters.",
      },
      { status: 400 }
    );
  }

  if (!isEmailServiceConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Email delivery is not configured on the server yet. Set RESEND_API_KEY + CONTACT_TO_EMAIL (or SMTP credentials) in your environment variables.",
      },
      { status: 503 }
    );
  }

  try {
    await deliverContactEmail({ name, email, subject, message });
    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form delivery error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Message delivery failed due to an email provider error. Please verify server email configuration or reach out directly.",
      },
      { status: 502 }
    );
  }
}
