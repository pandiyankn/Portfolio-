import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderGit2,
  Info,
  Layers,
  Network,
  Server,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ProjectsPage() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <div className="relative overflow-hidden">
      {/* Aquaman-inspired theme: Ocean teal, deep blue, turquoise, gold */}
      <div className="pointer-events-none absolute inset-0 bg-ocean-grid opacity-80" />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[640px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(45, 212, 191, 0.16) 0%, rgba(13, 148, 136, 0.12) 45%, transparent 72%)',
        }}
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 179, 8, 0.1) 0%, rgba(6, 26, 46, 0.35) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Page Header */}
        <section className="animate-fade-up border-b border-teal-400/20 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-950/60 px-3.5 py-1">
            <Layers className="h-3.5 w-3.5 text-teal-300" />
            <span className="font-mono text-xs tracking-[0.18em] text-teal-200 uppercase">
              Practical Engineering Labs
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Projects &amp; System Architectures
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Two hands-on technical projects focused on Linux server health monitoring with Python and enterprise network simulation in Cisco Packet Tracer, presented with clear separation between implemented behavior and planned cloud integrations.
          </p>
        </section>

        {/* Project Cards */}
        <section className="mt-10 space-y-10">
          {projects.map((project, index) => {
            const isMonitoring = project.id === 'aws-linux-monitoring';
            const ProjectIcon = isMonitoring ? Activity : Network;

            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-2xl border border-teal-400/25 bg-[#061a24]/90 shadow-2xl shadow-black/50 backdrop-blur-md"
              >
                {/* Top Card Header */}
                <div className="border-b border-teal-400/15 bg-gradient-to-r from-[#072631] via-[#061a2e] to-[#051c24] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/35 bg-teal-400/10 text-teal-300">
                        <ProjectIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] tracking-widest text-amber-300 uppercase">
                          Project 0{index + 1} · {project.category}
                        </span>
                        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                          {project.title}
                        </h2>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-950/70 px-3.5 py-1 font-mono text-xs text-teal-200">
                      <Clock className="h-3.5 w-3.5 text-amber-300" />
                      {project.duration}
                    </span>
                  </div>

                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-teal-400/25 bg-[#04141c] px-3 py-1 font-mono text-xs font-medium text-teal-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Body */}
                <div className="space-y-8 p-6 sm:p-8">
                  {/* Visual Architecture Diagram */}
                  <div className="rounded-xl border border-teal-400/20 bg-[#04131a] p-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Server className="h-4 w-4 text-teal-300" />
                        <h3 className="font-mono text-xs font-semibold tracking-wider text-teal-300 uppercase">
                          Architecture Flow Diagram
                        </h3>
                      </div>
                      {isMonitoring && (
                        <div className="flex items-center gap-3 font-mono text-[10px]">
                          <span className="flex items-center gap-1.5 text-teal-300">
                            <span className="h-2 w-2 rounded-full bg-teal-400" />
                            Implemented
                          </span>
                          <span className="flex items-center gap-1.5 text-amber-300">
                            <span className="h-2 w-2 rounded-full bg-amber-400" />
                            Target Environment
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.architectureSteps.map((step, sIdx) => {
                        const isTarget = step.status === 'target';
                        return (
                          <div key={step.label} className="flex items-center gap-2.5">
                            <div
                              className={`rounded-lg border px-3.5 py-2.5 ${
                                isTarget
                                  ? 'border-dashed border-amber-400/60 bg-amber-400/10'
                                  : 'border-teal-400/30 bg-[#08222d]'
                              }`}
                            >
                              <p
                                className={`font-mono text-xs font-semibold ${
                                  isTarget ? 'text-amber-200' : 'text-white'
                                }`}
                              >
                                {step.label}
                              </p>
                              <p
                                className={`mt-0.5 text-[10px] ${
                                  isTarget ? 'text-amber-300/90' : 'text-teal-300/80'
                                }`}
                              >
                                {step.note}
                              </p>
                            </div>
                            {sIdx < project.architectureSteps.length - 1 && (
                              <ArrowRight className="h-4 w-4 shrink-0 text-teal-400/70" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Implementation Details & Planned Scope */}
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className={project.plannedFeatures.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
                      <h3 className="font-display text-lg font-semibold text-white">
                        Implemented Features &amp; Details
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {project.implementedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.plannedFeatures.length > 0 && (
                      <div className="rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-5 lg:col-span-5">
                        <div className="flex items-center gap-2 text-amber-300">
                          <Info className="h-4 w-4 shrink-0" />
                          <h3 className="font-mono text-xs font-semibold tracking-wider uppercase">
                            Planned Cloud Integration
                          </h3>
                        </div>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
                          {project.plannedFeatures.map((plan) => (
                            <li key={plan}>{plan}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Repository & Demo Placeholders */}
                  <div className="flex flex-col justify-between gap-3 border-t border-teal-400/15 pt-5 sm:flex-row sm:items-center">
                    <div className="inline-flex items-center gap-2.5 rounded-lg border border-dashed border-teal-400/35 bg-[#04141c] px-4 py-2 text-xs text-teal-200">
                      <FolderGit2 className="h-4 w-4 text-amber-300" />
                      <span className="font-mono">{project.githubPlaceholder}</span>
                    </div>
                    <p className="font-mono text-xs text-slate-400">
                      {project.liveDemoNote}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
