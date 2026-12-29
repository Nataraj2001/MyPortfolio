import {
  Briefcase,
  Calendar,
  CheckCircle2,
  FolderGit2,
  Globe,
  MapPin,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  const { experiences } = portfolioConfig;

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work Experience"
          title="Professional"
          highlight="Engineering Timeline"
          description="Hands-on enterprise software engineering experience building scalable backend services and full stack features."
        />

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-blue-500 via-indigo-500/60 to-purple-500/20 sm:left-4"
          />

          {experiences.map((exp) => {
            const hasConfiguredDates = Boolean(exp.startDate && exp.endDate);
            const dateDisplay = hasConfiguredDates
              ? `${exp.startDate} – ${exp.endDate}`
              : "Joining Date – Last Working Date (Configurable)";

            return (
              <Reveal key={exp.id} className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-400 bg-[#060913] shadow-[0_0_12px_rgba(59,130,246,0.6)] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <article className="glass-card rounded-2xl p-6 sm:p-8">
                  {/* Top Header */}
                  <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{exp.employmentNote}</span>
                      </div>

                      <h3 className="mt-3 text-2xl font-bold text-slate-50">
                        {exp.designation}
                      </h3>
                      <p className="mt-1 text-lg font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-slate-300 lg:items-end">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-medium">
                        <Calendar
                          className="h-4 w-4 text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{dateDisplay}</span>
                      </span>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-semibold text-blue-300">
                          Duration: {exp.durationLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project & Domain Meta */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3">
                      <FolderGit2
                        className="h-5 w-5 shrink-0 text-blue-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">
                          Project
                        </p>
                        <p className="text-sm font-semibold text-slate-100">
                          {exp.project}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3">
                      <Globe
                        className="h-5 w-5 shrink-0 text-purple-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">
                          Client Domain
                        </p>
                        <p className="text-sm font-semibold text-slate-100">
                          {exp.clientDomain}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Key Responsibilities &amp; Impact
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 border-t border-slate-800/80 pt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Technologies Used
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-200 transition hover:border-blue-500/40 hover:text-blue-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
