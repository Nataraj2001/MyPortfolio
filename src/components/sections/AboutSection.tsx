import {
  Building2,
  CheckCircle2,
  Gauge,
  MapPin,
  Network,
  ShieldCheck,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const pillarIcons = {
  building: Building2,
  gauge: Gauge,
  network: Network,
  shieldCheck: ShieldCheck,
};

export function AboutSection() {
  const { personal, aboutPillars } = portfolioConfig;

  const coreFocusAreas = [
    "Java & Spring Boot Backend Development",
    "React.js Frontend Development",
    "REST API Design & Integration",
    "Microservices Architecture",
    "SQL & Database Optimization",
    "Agile / Scrum Methodology",
  ];

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Reliable"
          highlight="Full Stack Systems"
          description="Focused on clean backend architecture, database performance, and responsive frontend experiences."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative & Core Competencies */}
          <Reveal className="lg:col-span-7">
            <div className="glass-card h-full rounded-2xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                {personal.summary}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                During my tenure as an{" "}
                <span className="font-semibold text-slate-200">
                  {personal.previousDesignation}
                </span>{" "}
                at{" "}
                <span className="font-semibold text-slate-200">
                  {personal.previousCompany}
                </span>
                , I worked across backend services, frontend interfaces, and
                inter-service integrations in an Agile delivery environment—partnering
                with cross-functional teams from sprint planning through production
                release.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {coreFocusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/50 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>

              {/* Candidate Logistics Strip */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800/80 pt-5 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-semibold text-emerald-300">
                  Status: {personal.employmentStatus}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  Current: {personal.currentLocation}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
                  Preferred Locations: {personal.preferredLocations}
                </span>
              </div>
            </div>
          </Reveal>

          {/* 4 Professional Highlights Cards */}
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {aboutPillars.map((pillar) => {
              const Icon = pillarIcons[pillar.iconName];
              return (
                <StaggerItem key={pillar.title}>
                  <div className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
