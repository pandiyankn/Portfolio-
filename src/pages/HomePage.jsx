import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Cloud,
  Cpu,
  Download,
  GitBranch,
  Layers,
  Mail,
  Network,
  Server,
  Shield,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const HIGHLIGHT_ICONS = {
  aws: Cloud,
  devops: GitBranch,
  linux: Terminal,
  networking: Network,
};

const PIPELINE_ICONS = [Cloud, Server, Cpu, Activity];

export default function HomePage() {
  const { profile, homeHighlights, workflowPipeline, projects } = PORTFOLIO_DATA;
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const activeStage = workflowPipeline[activeNodeIndex];

  return (
    <div className="relative overflow-hidden">
      {/* Gotham-inspired dark atmosphere: architectural grid & subtle top spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-80" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[560px] w-[760px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245, 197, 66, 0.14) 0%, rgba(27, 31, 39, 0.28) 45%, transparent 75%)',
        }}
      />
      <div
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] opacity-35"
        style={{
          background:
            'conic-gradient(from 200deg at 80% 0%, rgba(245, 197, 66, 0.16), transparent 35%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Hero Section */}
        <section className="animate-fade-up grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/25 bg-[#111318]/90 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-amber-300 uppercase">
                {profile.heroGreeting}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
              {profile.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium tracking-wide text-amber-400 sm:text-base">
              {profile.title}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-[#08090c] shadow-lg shadow-amber-500/15 transition hover:bg-amber-300"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={profile.resumeFile}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-[#111318] px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-400/60 hover:bg-[#1b1f27]"
              >
                <Download className="h-4 w-4 text-amber-400" />
                Download Resume
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right Abstract Infrastructure Console Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-amber-400/20 bg-[#111318]/90 p-5 shadow-2xl shadow-black/70 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                </div>
                <span className="font-mono text-[11px] tracking-wider text-slate-400">
                  INFRA // ARCHITECTURE_VIEW
                </span>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d11] px-3.5 py-2.5">
                  <span className="text-slate-400">role.current</span>
                  <span className="text-amber-300">Cloud Engineer Intern</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d11] px-3.5 py-2.5">
                  <span className="text-slate-400">base.location</span>
                  <span className="text-slate-200">Chennai, IN</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d11] px-3.5 py-2.5">
                  <span className="text-slate-400">core.domains</span>
                  <span className="text-slate-200">AWS · Linux · CCNA · DevOps</span>
                </div>
                <div className="rounded-lg border border-amber-400/20 bg-amber-400/[0.05] p-3.5">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Shield className="h-3.5 w-3.5" />
                    <span className="text-[11px] font-semibold tracking-wider uppercase">
                      Availability Status
                    </span>
                  </div>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-300">
                    Computer Science graduate (May 2026) — available to join immediately for entry-level Cloud, DevOps, or Cloud Support roles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Professional Highlights */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-amber-400 uppercase">
                Core Engineering Pillars
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Infrastructure &amp; Operations Focus
              </h2>
            </div>
            <Link
              to="/skills"
              className="hidden items-center gap-1.5 text-sm font-medium text-amber-300 transition hover:text-amber-200 sm:inline-flex"
            >
              Full Skill Matrix
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeHighlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.id] || Layers;
              return (
                <div
                  key={item.id}
                  className="group rounded-2xl border border-white/10 bg-[#111318]/90 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-[#171a22]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Abstract Infrastructure Workflow Dashboard: AWS -> Linux -> Automation -> Monitoring */}
        <section className="mt-16">
          <div className="rounded-2xl border border-white/10 bg-[#111318]/95 p-6 shadow-xl sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-widest text-amber-400 uppercase">
                  Technical Workflow Model
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  AWS → Linux → Automation → Monitoring
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Interactive architectural overview of how my core skills connect across an infrastructure lifecycle. Select any stage to inspect details.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 self-start rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300 sm:self-auto">
                STAGE {activeStage.step} / 04
              </span>
            </div>

            {/* Interactive Pipeline Nodes */}
            <div className="mt-6 grid gap-3 md:grid-cols-4">
              {workflowPipeline.map((stage, idx) => {
                const Icon = PIPELINE_ICONS[idx] || Layers;
                const isSelected = idx === activeNodeIndex;
                return (
                  <button
                    key={stage.node}
                    type="button"
                    onClick={() => setActiveNodeIndex(idx)}
                    className={`relative flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-amber-400/60 bg-[#1b1f27] shadow-lg shadow-amber-500/10'
                        : 'border-white/10 bg-[#0b0d11] hover:border-white/25 hover:bg-[#14171f]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          isSelected
                            ? 'border-amber-400/40 bg-amber-400/15 text-amber-300'
                            : 'border-white/10 bg-white/[0.04] text-slate-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-xs text-slate-500">{stage.step}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {stage.node}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{stage.subtitle}</p>
                  </button>
                );
              })}
            </div>

            {/* Selected Stage Inspection Bar */}
            <div className="mt-5 rounded-xl border border-amber-400/20 bg-[#0b0d11] p-4 sm:p-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-amber-400">
                    [{activeStage.node.toUpperCase()}]
                  </span>
                  <span className="text-sm font-medium text-white">
                    {activeStage.subtitle}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  Architecture Layer {activeStage.step}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{activeStage.detail}</p>
            </div>
          </div>
        </section>

        {/* Career Objective & Featured Projects */}
        <section className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-[#111318]/90 p-6 lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-amber-400 uppercase">
              Career Objective
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              Ready to Contribute in Cloud &amp; DevOps
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {profile.careerObjective}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
              >
                Read Full Background
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
              >
                View Internship &amp; Cert
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111318]/90 p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-xs tracking-widest text-amber-400 uppercase">
                  Featured Work
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-white">
                  Practical Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1 text-sm font-medium text-amber-300 hover:text-amber-200"
              >
                All Details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to="/projects"
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0d11] p-4 transition hover:border-amber-400/40 hover:bg-[#151821]"
                >
                  <div>
                    <span className="font-mono text-[11px] text-amber-400">
                      {project.duration}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-white group-hover:text-amber-200">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
