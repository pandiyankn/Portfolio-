import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  FileImage,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ExperiencePage() {
  const { experience, certifications, learningDomains } = PORTFOLIO_DATA;

  return (
    <div className="relative overflow-hidden">
      {/* Green Lantern-inspired theme: Dark emerald, green, neon green accents, black */}
      <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-60" />
      <div
        className="pointer-events-none absolute -top-28 right-1/4 h-[500px] w-[500px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(34, 197, 94, 0.08) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Page Header */}
        <section className="animate-fade-up border-b border-emerald-400/20 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/60 px-3.5 py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#4ade80]" />
            <span className="font-mono text-xs tracking-[0.18em] text-emerald-300 uppercase">
              Experience &amp; Credentials
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Internship Timeline &amp; Certification
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Practical cloud engineering internship exposure at BDreamz Global Solution Private Limited alongside foundational training across AWS, DevOps, Linux, Python, and CCNA networking.
          </p>
        </section>

        {/* Vertical Timeline Section */}
        <section className="mt-12">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
            Vertical Career Timeline
          </h2>

          <div className="relative mt-6 space-y-8 pl-8 sm:pl-10">
            {/* Glowing Vertical Spine */}
            <div className="absolute top-2 bottom-2 left-3 w-px bg-gradient-to-b from-emerald-400 via-emerald-500/50 to-transparent shadow-[0_0_12px_rgba(74,222,128,0.5)] sm:left-4" />

            {/* Internship Timeline Entry */}
            {experience.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Glowing Beacon Node */}
                <div className="absolute top-6 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border border-emerald-300 bg-[#04130d] shadow-[0_0_16px_rgba(74,222,128,0.75)] sm:-left-[32px]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>

                <div className="rounded-2xl border border-emerald-400/30 bg-[#061a12]/90 p-6 shadow-xl sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                        <Briefcase className="h-3 w-3" />
                        {exp.type}
                      </span>
                      <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm text-emerald-200">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-4 w-4 text-emerald-400" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-black/40 px-3.5 py-1 font-mono text-xs text-emerald-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.duration}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Internship Responsibilities &amp; Exposure
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-emerald-400/15 pt-4">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-emerald-400/20 bg-[#04130d] px-2.5 py-1 font-mono text-xs text-emerald-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Certification Timeline Entry */}
            {certifications.map((cert) => (
              <div key={cert.id} className="relative">
                <div className="absolute top-6 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border border-emerald-300 bg-[#04130d] shadow-[0_0_14px_rgba(74,222,128,0.6)] sm:-left-[32px]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>

                <div className="rounded-2xl border border-emerald-400/30 bg-[#061a12]/90 p-6 shadow-xl sm:p-8">
                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                        <Award className="h-3 w-3" />
                        Certification
                      </span>
                      <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-emerald-200">
                        Training Provider: {cert.provider}
                      </p>
                      <p className="mt-1 font-mono text-xs text-slate-400">
                        Completion Date: {cert.completionDate}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {cert.note}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {cert.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-md border border-emerald-400/25 bg-[#04130d] px-2.5 py-1 font-mono text-xs text-emerald-200"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Certificate Image Placeholder */}
                    <div className="lg:col-span-4">
                      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-emerald-400/35 bg-[#04130d]/90 p-6 text-center">
                        <FileImage className="h-8 w-8 text-emerald-400/80" />
                        <p className="mt-3 font-mono text-xs font-semibold text-emerald-200">
                          Certificate Image Placeholder
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Besant Technologies · {cert.completionDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Learning Section */}
        <section className="mt-16">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                Structured Training Domains
              </p>
              <h2 className="font-display text-2xl font-bold text-white">
                Professional Learning &amp; Core Track
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {learningDomains.map((domain) => (
              <div
                key={domain.name}
                className="rounded-2xl border border-emerald-400/20 bg-[#061a12]/85 p-5 transition hover:border-emerald-400/45 hover:bg-[#082218]"
              >
                <span className="font-mono text-xs font-semibold text-emerald-400 uppercase">
                  {domain.name}
                </span>
                <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                  {domain.focus}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {domain.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
