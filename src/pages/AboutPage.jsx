import {
  Briefcase,
  Cloud,
  Compass,
  GraduationCap,
  Languages,
  Network,
  Target,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function AboutPage() {
  const { about, profile } = PORTFOLIO_DATA;

  return (
    <div className="relative overflow-hidden">
      {/* Superman-inspired theme: Deep blue, royal blue, subtle crimson & gold */}
      <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-60" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(220, 38, 38, 0.1) 48%, transparent 72%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.14) 0%, rgba(29, 78, 216, 0.18) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Page Header with Crystalline Geometric Visual */}
        <section className="animate-fade-up grid items-center gap-8 border-b border-blue-400/20 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.2em] text-amber-400 uppercase">
              About // Engineering Identity
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Grounded in Fundamentals, Built for Cloud Scale.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              {about.intro}
            </p>
          </div>

          {/* Abstract Geometric Facet Card (no copyrighted artwork) */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-blue-400/30 bg-[#0b1b3a]/80 p-6 shadow-xl">
              <svg
                viewBox="0 0 240 140"
                className="pointer-events-none absolute -top-4 -right-4 h-36 w-48 opacity-25"
                aria-hidden="true"
              >
                <polygon
                  points="120,8 220,52 180,130 60,130 20,52"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
                <polygon
                  points="120,24 195,58 164,116 76,116 45,58"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="1.5"
                />
                <line x1="120" y1="8" x2="120" y2="130" stroke="#60a5fa" strokeWidth="1" />
              </svg>
              <p className="font-mono text-[11px] tracking-widest text-blue-300 uppercase">
                Candidate Snapshot
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-blue-400/15 pb-2">
                  <span className="text-slate-400">Name</span>
                  <span className="font-semibold text-white">{profile.displayName}</span>
                </div>
                <div className="flex justify-between border-b border-blue-400/15 pb-2">
                  <span className="text-slate-400">Location</span>
                  <span className="text-slate-200">Chennai, Tamil Nadu</span>
                </div>
                <div className="flex justify-between border-b border-blue-400/15 pb-2">
                  <span className="text-slate-400">Degree</span>
                  <span className="text-amber-300">B.E. CSE (May 2026)</span>
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Languages className="h-3.5 w-3.5 text-blue-300" />
                    Languages
                  </span>
                  <span className="text-slate-200">{profile.languages.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Structured Sections */}
        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Academic Background */}
            <div className="rounded-2xl border border-blue-400/25 bg-[#0a1833]/85 p-6 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-blue-300 uppercase">
                    Academic Background
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">
                    Education
                  </h2>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {about.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className={`rounded-xl border p-4 ${
                      edu.primary
                        ? 'border-blue-400/40 bg-blue-950/60'
                        : 'border-white/10 bg-black/20'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-xs text-amber-300">
                        {edu.date}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-blue-200">{edu.institution}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{edu.location}</span>
                      <span className="font-mono font-semibold text-white">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Networking Foundation */}
            <div className="rounded-2xl border border-blue-400/25 bg-[#0a1833]/85 p-6 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-blue-300">
                  <Network className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-blue-300 uppercase">
                    Infrastructure Core
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">
                    Networking Foundation
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {about.networkingFoundation}
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Internship Experience */}
            <div className="rounded-2xl border border-red-500/30 bg-[#0a1833]/85 p-6 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/35 bg-red-500/15 text-red-300">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-red-300 uppercase">
                    Professional Background
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">
                    Internship Experience
                  </h2>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-black/25 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    Cloud Engineer Intern
                  </h3>
                  <span className="font-mono text-xs text-amber-300">
                    July 2026 – Present
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-blue-200">
                  BDreamz Global Solution Private Limited, Chennai
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {about.internshipSummary}
                </p>
              </div>
            </div>

            {/* Cloud & DevOps Learning Journey */}
            <div className="rounded-2xl border border-blue-400/25 bg-[#0a1833]/85 p-6 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-blue-300">
                  <Cloud className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-blue-300 uppercase">
                    Continuous Growth
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">
                    Cloud &amp; DevOps Learning Journey
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {about.journey}
              </p>
            </div>

            {/* Career Goals */}
            <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#0d1f42] to-[#13172c] p-6 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-amber-300 uppercase">
                    Forward Trajectory
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">
                    Career Goals
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                {about.careerGoals}
              </p>
              <div className="mt-4 flex items-center gap-2 font-mono text-xs text-amber-300">
                <Compass className="h-3.5 w-3.5" />
                <span>Entry-Level Cloud Engineer · DevOps · Cloud Support</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
