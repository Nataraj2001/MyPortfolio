import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { navSections, portfolioConfig } from "@/config/portfolio";
import { SocialActionLink } from "@/components/ui/SocialActionLink";

export function Footer() {
  const { personal, contact } = portfolioConfig;

  return (
    <footer className="border-t border-slate-800/80 bg-[#050811]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 font-mono text-xs font-bold text-blue-300">
                {personal.initials}
              </span>
              <span className="text-base font-bold text-slate-100">
                {personal.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              {personal.heroRoles} • {personal.experienceYears} Experience •{" "}
              {personal.employmentStatus}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              {personal.currentLocation} • Open to {personal.preferredLocations}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navSections.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-slate-400 transition hover:text-blue-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <SocialActionLink
              href={contact.linkedinUrl}
              label="LinkedIn"
              placeholderLabel="LinkedIn"
              configHint="Set NEXT_PUBLIC_LINKEDIN_URL in .env.local or src/config/portfolio.ts"
              icon={<Linkedin className="h-4 w-4" aria-hidden="true" />}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white"
            />
            <SocialActionLink
              href={contact.githubUrl}
              label="GitHub"
              placeholderLabel="GitHub"
              configHint="Set NEXT_PUBLIC_GITHUB_URL in .env.local or src/config/portfolio.ts"
              icon={<Github className="h-4 w-4" aria-hidden="true" />}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-purple-500/50 hover:text-white"
            />
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-indigo-500/50 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/60 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {personal.name}. Built with Next.js,
            TypeScript & Tailwind CSS.
          </p>
          <p>Deployed for production on Vercel.</p>
        </div>
      </div>
    </footer>
  );
}
