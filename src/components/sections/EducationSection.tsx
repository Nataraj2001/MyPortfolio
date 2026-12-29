import { Award, GraduationCap, School, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  const { education, highlights } = portfolioConfig;

  return (
    <section
      id="education"
      className="scroll-mt-24 border-t border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Highlights"
          title="Academic Foundation &"
          highlight="Verified Impact"
          description="Computer science fundamentals paired with measurable production contributions."
        />

        {/* Education Grid */}
        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <StaggerItem key={item.id} className="flex">
              <article className="glass-card glass-card-hover flex w-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                      {item.type === "Degree" ? (
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <School className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {item.yearLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-50">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-indigo-300">
                    {item.field}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <p className="text-sm font-semibold text-slate-200">
                    {item.institution}
                  </p>
                  {item.location ? (
                    <p className="mt-0.5 text-xs text-slate-400">
                      {item.location}
                    </p>
                  ) : null}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Achievements / Highlights Subsection */}
        <Reveal className="mt-14">
          <div className="mb-6 flex items-center gap-2.5">
            <Award className="h-5 w-5 text-purple-400" aria-hidden="true" />
            <h3 className="text-xl font-bold text-slate-100 sm:text-2xl">
              Key Achievements &amp; Highlights
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {highlights.map((metric) => (
              <div
                key={metric.id}
                className="glass-card glass-card-hover flex flex-col rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-xl font-extrabold text-transparent">
                    {metric.value}
                  </span>
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-indigo-400/80"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="mt-2 text-sm font-semibold text-slate-100">
                  {metric.label}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
