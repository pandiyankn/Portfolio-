import { useState } from 'react';
import {
  Cloud,
  GitBranch,
  Network,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const CATEGORY_ICONS = {
  aws: Cloud,
  devops: GitBranch,
  linux: Terminal,
  networking: Network,
  tools: Wrench,
};

export default function SkillsPage() {
  const { skillCategories } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="relative overflow-hidden">
      {/* Flash-inspired theme: Deep red, crimson, gold, dark charcoal + speed lines */}
      <div className="pointer-events-none absolute inset-0 bg-speed-lines opacity-90" />
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-[480px] w-[580px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(225, 29, 72, 0.22) 0%, rgba(250, 204, 21, 0.08) 50%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Header */}
        <section className="animate-fade-up border-b border-rose-500/20 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-rose-950/50 px-3.5 py-1">
            <Zap className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase">
              Technical Capabilities
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Skills &amp; Engineering Stack
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Hands-on technical areas developed through academic coursework, Besant Technologies training, Cisco Packet Tracer labs, and internship tasks. Listed transparently without inflated proficiency scores.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                selectedCategory === 'all'
                  ? 'border-amber-400/60 bg-rose-600/30 text-amber-200'
                  : 'border-white/10 bg-[#181215] text-slate-300 hover:border-rose-400/40 hover:text-white'
              }`}
            >
              All Categories ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-medium transition ${
                  selectedCategory === cat.id
                    ? 'border-amber-400/60 bg-rose-600/30 text-amber-200'
                    : 'border-white/10 bg-[#181215] text-slate-300 hover:border-rose-400/40 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </section>

        {/* Skill Category Cards */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Zap;
            return (
              <article
                key={category.id}
                className="group relative overflow-hidden rounded-2xl border border-rose-500/25 bg-[#151114]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-xl hover:shadow-rose-950/40"
              >
                {/* Kinetic accent bar on hover */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-rose-600 via-amber-400 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/15 text-amber-300 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-widest text-rose-300 uppercase">
                        {category.code}
                      </p>
                      <h2 className="font-display text-xl font-bold text-white">
                        {category.title}
                      </h2>
                    </div>
                  </div>
                  <span className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                    {category.skills.length} items
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-400">{category.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#1d161a] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-200 group-hover:border-rose-400/30 hover:border-amber-400/50 hover:text-amber-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
