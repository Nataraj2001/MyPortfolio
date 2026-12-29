"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Braces,
  Database,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialActionLink } from "@/components/ui/SocialActionLink";

export function HeroSection() {
  const { personal, contact } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Ambient Radial Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/5 -z-10 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Immediate Joining Indicator */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {personal.availabilityBadge}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              {personal.name}
            </span>
            .
          </h1>

          <p className="mt-4 text-lg font-semibold text-slate-200 sm:text-xl">
            {personal.heroRoles}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            &ldquo;{personal.tagline}&rdquo;
          </p>

          {/* Key Quick Facts */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Server className="h-4 w-4 text-blue-400" aria-hidden="true" />
              {personal.experienceYears} Experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              Ex-{personal.previousDesignation} @ {personal.previousCompany}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-purple-400" aria-hidden="true" />
              {personal.currentLocation} • {personal.preferredLocations}
            </span>
          </div>

          {/* Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all duration-200 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <ResumeButton variant="secondary" label="Download Resume" />

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-purple-400/60 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Profile Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800/70 pt-6">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Profiles:
            </span>
            <SocialActionLink
              href={contact.linkedinUrl}
              label="LinkedIn"
              placeholderLabel="LinkedIn (Configure URL)"
              configHint="Add your LinkedIn URL via NEXT_PUBLIC_LINKEDIN_URL in .env.local or src/config/portfolio.ts"
              icon={<Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50 hover:bg-slate-800"
            />
            <SocialActionLink
              href={contact.githubUrl}
              label="GitHub"
              placeholderLabel="GitHub (Configure URL)"
              configHint="Add your GitHub URL via NEXT_PUBLIC_GITHUB_URL in .env.local or src/config/portfolio.ts"
              icon={<Github className="h-4 w-4 text-purple-400" aria-hidden="true" />}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-purple-500/50 hover:bg-slate-800"
            />
          </div>
        </motion.div>

        {/* Right Abstract Full-Stack Architecture Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/15 blur-2xl"
            />

            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                FullStackArchitecture.java
              </span>
            </div>

            {/* Code Snapshot */}
            <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800/90 bg-[#050811]/90 p-4 font-mono text-xs leading-relaxed text-slate-300">
              <code>
                <span className="text-purple-400">@RestController</span>
                {"\n"}
                <span className="text-purple-400">@RequestMapping</span>
                <span className="text-slate-400">(</span>
                <span className="text-emerald-300">&quot;/api/v1/services&quot;</span>
                <span className="text-slate-400">)</span>
                {"\n"}
                <span className="text-blue-400">public class</span>{" "}
                <span className="text-amber-300">DeveloperProfile</span>{" "}
                <span className="text-slate-400">{"{"}</span>
                {"\n  "}
                <span className="text-slate-500">{"// Core Stack"}</span>
                {"\n  "}
                <span className="text-blue-400">String</span> backend ={" "}
                <span className="text-emerald-300">&quot;Java + Spring Boot&quot;</span>;
                {"\n  "}
                <span className="text-blue-400">String</span> frontend ={" "}
                <span className="text-emerald-300">&quot;React.js + TypeScript&quot;</span>;
                {"\n  "}
                <span className="text-blue-400">String</span> comms ={" "}
                <span className="text-emerald-300">&quot;REST + Feign Client&quot;</span>;
                {"\n  "}
                <span className="text-blue-400">double</span> sqlLatencyGain ={" "}
                <span className="text-purple-300">0.30</span>;
                {"\n"}
                <span className="text-slate-400">{"}"}</span>
              </code>
            </pre>

            {/* Architecture Layer Mini Cards */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3">
                <Braces className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-slate-100">
                  React UI
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Responsive SPA
                </p>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3">
                <Server className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-slate-100">
                  Spring Boot
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Microservices
                </p>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3">
                <Database className="h-4 w-4 text-purple-400" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-slate-100">
                  SQL &amp; NoSQL
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  -30% Query Time
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
