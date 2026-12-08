import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const { profile } = PORTFOLIO_DATA;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);

  function validate(values) {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form });
  }

  function buildMailtoHref(data) {
    const body = `From: ${data.name} (${data.email})\n\n${data.message}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleCopyDraft() {
    if (!submittedData) return;
    const text = `To: ${profile.email}\nSubject: ${submittedData.subject}\nFrom: ${submittedData.name} <${submittedData.email}>\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const { linkedin, github } = profile.socialLinks;

  return (
    <div className="relative overflow-hidden">
      {/* Wonder Woman-inspired theme: Dark navy, red, gold, subtle white */}
      <div className="pointer-events-none absolute inset-0 bg-fine-grid opacity-55" />
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[500px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(220, 38, 38, 0.12) 48%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Header */}
        <section className="animate-fade-up border-b border-amber-400/20 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-[#111c3d]/80 px-3.5 py-1">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
            <span className="font-mono text-xs tracking-[0.18em] text-amber-200 uppercase">
              Direct Communication
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Open to entry-level opportunities in Cloud Engineering, DevOps, and Cloud Support. Reach out directly by email or phone, or compose a message below.
          </p>
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details & Social Placeholders */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-amber-400/30 bg-[#0d1736]/90 p-6 shadow-xl">
              <div className="border-b border-white/10 pb-4">
                <p className="font-mono text-xs tracking-widest text-amber-300 uppercase">
                  Candidate Contact Card
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {profile.displayName}
                </h2>
                <p className="mt-1 text-sm text-slate-300">{profile.title}</p>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-slate-400 uppercase">Location</p>
                    <p className="font-medium text-white">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-400/30 bg-red-500/15 text-red-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-slate-400 uppercase">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium text-white transition hover:text-amber-300 hover:underline"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-slate-400 uppercase">Phone</p>
                    <a
                      href={`tel:${profile.phone}`}
                      className="font-medium text-white transition hover:text-amber-300 hover:underline"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links (Editable Placeholders) */}
            <div className="rounded-2xl border border-white/15 bg-[#0d1736]/90 p-6 shadow-xl">
              <p className="font-mono text-xs tracking-widest text-amber-300 uppercase">
                Professional Profiles
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Editable URL placeholders configured in <code className="text-slate-200">src/data/portfolioData.js</code>.
              </p>

              <div className="mt-4 space-y-3">
                {/* LinkedIn */}
                {linkedin.url ? (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-[#081028] px-4 py-3 text-sm font-medium text-white transition hover:border-amber-400/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-amber-300" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-amber-400/35 bg-[#081028] px-4 py-3">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                      <Linkedin className="h-4 w-4 text-amber-300" />
                      <span>LinkedIn</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">
                      {linkedin.placeholderText}
                    </p>
                  </div>
                )}

                {/* GitHub */}
                {github.url ? (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-[#081028] px-4 py-3 text-sm font-medium text-white transition hover:border-amber-400/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-amber-300" />
                      GitHub
                    </span>
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-amber-400/35 bg-[#081028] px-4 py-3">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                      <Github className="h-4 w-4 text-amber-300" />
                      <span>GitHub</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">
                      {github.placeholderText}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-amber-400/30 bg-[#0d1736]/90 p-6 shadow-xl sm:p-8">
              <div className="border-b border-white/10 pb-4">
                <p className="font-mono text-xs tracking-widest text-red-300 uppercase">
                  Message Composer
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  Send a Message
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Note: This static frontend validates your message and prepares an email draft — no backend email server is configured yet.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold tracking-wide text-slate-200 uppercase">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`mt-2 w-full rounded-xl border bg-[#070d20] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                        errors.name
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-white/15 focus:border-amber-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold tracking-wide text-slate-200 uppercase">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`mt-2 w-full rounded-xl border bg-[#070d20] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                        errors.email
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-white/15 focus:border-amber-400'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold tracking-wide text-slate-200 uppercase">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g., Cloud / DevOps Engineer Opportunity"
                    className={`mt-2 w-full rounded-xl border bg-[#070d20] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-white/15 focus:border-amber-400'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold tracking-wide text-slate-200 uppercase">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share role details, interview schedule, or questions..."
                    className={`mt-2 w-full rounded-xl border bg-[#070d20] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-white/15 focus:border-amber-400'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-950/40 transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    Submit Message
                  </button>
                  <span className="font-mono text-[11px] text-slate-400">
                    Client-side validation enabled
                  </span>
                </div>
              </form>

              {/* Honest Submission Feedback Banner */}
              {submittedData && (
                <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-400/10 p-5">
                  <p className="font-display text-base font-semibold text-amber-200">
                    Draft Validated — Backend Email Service Not Configured
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    Because this portfolio is currently a static frontend without a backend mail endpoint, your message has not been transmitted automatically. Use either option below to deliver it directly to{' '}
                    <span className="font-mono text-amber-200">{profile.email}</span>:
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildMailtoHref(submittedData)}
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-[#080f24] transition hover:bg-amber-300"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email App
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          Copied Draft
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
