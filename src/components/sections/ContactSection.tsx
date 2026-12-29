"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialActionLink } from "@/components/ui/SocialActionLink";

interface ContactSectionProps {
  emailServiceConfigured: boolean;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  companyWebsite: "",
};

export function ContactSection({
  emailServiceConfigured,
}: ContactSectionProps) {
  const { contact, personal } = portfolioConfig;
  const [form, setForm] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setFeedback({
        type: "error",
        text: "Please complete all required fields before sending.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setFeedback({
          type: "error",
          text:
            payload.error ||
            "Unable to deliver message right now. Please check email service configuration or reach out directly.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          payload.message ||
          "Thank you! Your message has been delivered successfully.",
      });
      setForm(initialFormState);
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending your message. Please try again shortly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Great Together!"
          description={contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Resume Card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <h3 className="text-xl font-bold text-slate-50">
                  Direct Contact Details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Open to {personal.preferredLocations} roles and available as an{" "}
                  <span className="font-semibold text-emerald-300">
                    {personal.employmentStatus}
                  </span>
                  .
                </p>

                <div className="mt-6 space-y-4">
                  {/* Email */}
                  <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/60 p-4">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="mt-0.5 block truncate text-sm font-semibold text-slate-100 transition hover:text-blue-300"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-xs text-slate-400">
                          Configure{" "}
                          <code className="font-mono text-slate-300">
                            NEXT_PUBLIC_CONTACT_EMAIL
                          </code>{" "}
                          in <code className="font-mono">.env.local</code>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/60 p-4">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      {contact.phone ? (
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                          className="mt-0.5 block text-sm font-semibold text-slate-100 transition hover:text-indigo-300"
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-xs text-slate-400">
                          Configure{" "}
                          <code className="font-mono text-slate-300">
                            NEXT_PUBLIC_CONTACT_PHONE
                          </code>{" "}
                          in <code className="font-mono">.env.local</code>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-slate-900/60 p-4">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-purple-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-100">
                        {contact.location}
                      </p>
                      <p className="text-xs text-slate-400">
                        Preferred Locations: {contact.preferredLocations}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <SocialActionLink
                    href={contact.linkedinUrl}
                    label="LinkedIn Profile"
                    placeholderLabel="LinkedIn (Configure)"
                    configHint="Set NEXT_PUBLIC_LINKEDIN_URL in .env.local or src/config/portfolio.ts"
                    icon={<Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                  />
                  <SocialActionLink
                    href={contact.githubUrl}
                    label="GitHub Profile"
                    placeholderLabel="GitHub (Configure)"
                    configHint="Set NEXT_PUBLIC_GITHUB_URL in .env.local or src/config/portfolio.ts"
                    icon={<Github className="h-4 w-4 text-purple-400" aria-hidden="true" />}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-purple-500/50 hover:text-white"
                  />
                </div>
              </div>

              {/* Resume Download in Contact Section */}
              <div className="mt-8 border-t border-slate-800/80 pt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
                  Curriculum Vitae
                </p>
                <ResumeButton
                  variant="primary"
                  label="Download Resume"
                  className="w-full"
                />
              </div>
            </div>
          </Reveal>

          {/* Working Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-50">
                  Send a Message
                </h3>
                {!emailServiceConfigured ? (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                    Email service env vars not configured yet
                  </span>
                ) : (
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                    Direct delivery enabled
                  </span>
                )}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Recruiter / Hiring Manager Name"
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={160}
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Java Full Stack Developer Opportunity"
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={3000}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share role details, interview availability, or project discussion..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-700/80 bg-[#060913]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {/* Honeypot field for bot filtering */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-website">Company Website</label>
                <input
                  id="company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsite}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      companyWebsite: e.target.value,
                    }))
                  }
                />
              </div>

              {feedback ? (
                <div
                  role="alert"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    feedback.type === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>{feedback.text}</span>
                </div>
              ) : null}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all duration-200 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
