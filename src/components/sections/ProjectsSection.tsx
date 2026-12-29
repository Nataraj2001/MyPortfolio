import Image from "next/image";
import { CheckCircle2, ExternalLink, Github, Lock } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SocialActionLink } from "@/components/ui/SocialActionLink";

export function ProjectsSection() {
  const { projects } = portfolioConfig;

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Enterprise &"
          highlight="Full Stack Projects"
          description="Production-grade backend architectures and full stack applications engineered with Java, Spring Boot, React.js, and relational databases."
        />

        <StaggerContainer className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.id} className="flex">
              <article className="glass-card glass-card-hover flex w-full flex-col overflow-hidden rounded-2xl">
                {/* Visual Preview */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/80 bg-[#070B19]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b1120] to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-blue-500/35 bg-[#060913]/85 px-3 py-1 text-xs font-semibold text-blue-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-slate-50 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {project.description}
                  </p>

                  {/* Contributions / Key Features */}
                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {project.highlightsHeading}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Confidentiality Note if present */}
                  {project.confidentialityNote ? (
                    <p className="mt-4 flex items-center gap-2 rounded-lg border border-slate-800/80 bg-slate-900/60 px-3 py-2 text-xs text-slate-400">
                      <Lock className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                      <span>{project.confidentialityNote}</span>
                    </p>
                  ) : null}

                  {/* Tech Stack */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Repository & Demo Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                    <SocialActionLink
                      href={project.githubUrl}
                      label="GitHub Repo"
                      placeholderLabel="GitHub Repo (Configure)"
                      configHint={`Configure GitHub URL for ${project.title} in src/config/portfolio.ts or .env.local`}
                      icon={<Github className="h-4 w-4" aria-hidden="true" />}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                    />
                    <SocialActionLink
                      href={project.demoUrl}
                      label="Live Demo"
                      placeholderLabel="Live Demo (Configure)"
                      configHint={`Configure Live Demo URL for ${project.title} in src/config/portfolio.ts or .env.local`}
                      icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
                      className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/15 px-4 py-2 text-xs font-semibold text-indigo-200 transition hover:border-indigo-400/70 hover:bg-indigo-500/25"
                    />
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
