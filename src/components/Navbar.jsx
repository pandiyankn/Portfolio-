import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { NAV_LINKS, PAGE_THEMES } from '../data/themes';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const theme = PAGE_THEMES[pathname] || PAGE_THEMES['/'];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg border ${theme.accentBorder} bg-white/[0.04] transition-transform duration-300 group-hover:scale-105`}
          >
            <Terminal className={`h-4 w-4 ${theme.accentText}`} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
                {PORTFOLIO_DATA.profile.name}
              </span>
              <span className={`h-1.5 w-1.5 rounded-full ${theme.navDot} animate-pulse`} />
            </div>
            <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
              {theme.infraTag}
            </p>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg border px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? theme.pillActive
                    : 'border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={PORTFOLIO_DATA.profile.resumeFile}
            download={PORTFOLIO_DATA.profile.resumeDownloadName}
            className={`hidden items-center gap-2 rounded-lg border ${theme.accentBorder} bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white transition hover:bg-white/10 sm:inline-flex`}
          >
            <Download className={`h-3.5 w-3.5 ${theme.accentText}`} />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition hover:bg-white/10 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0d12]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? theme.pillActive
                      : 'border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-slate-500">0{NAV_LINKS.indexOf(item) + 1}</span>
              </NavLink>
            ))}
            <a
              href={PORTFOLIO_DATA.profile.resumeFile}
              download={PORTFOLIO_DATA.profile.resumeDownloadName}
              onClick={() => setMobileOpen(false)}
              className={`mt-2 flex items-center justify-center gap-2 rounded-lg border ${theme.accentBorder} bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white`}
            >
              <Download className={`h-4 w-4 ${theme.accentText}`} />
              Download Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
