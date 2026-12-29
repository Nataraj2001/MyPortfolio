import {
  Cloud,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const categoryIcons = {
  server: Server,
  layout: Layout,
  database: Database,
  wrench: Wrench,
  cloud: Cloud,
};

export function SkillsSection() {
  const { skillCategories } = portfolioConfig;

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core Engineering"
          highlight="Technology Stack"
          description="Practical expertise across Java enterprise backends, modern React interfaces, relational & NoSQL databases, and DevOps tooling."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.iconName];
            return (
              <StaggerItem key={category.id} className="flex">
                <div className="glass-card glass-card-hover flex w-full flex-col rounded-2xl p-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-50">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-indigo-400/50 hover:bg-slate-800/80 hover:text-white"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
