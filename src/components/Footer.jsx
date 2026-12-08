import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { NAV_LINKS, PAGE_THEMES } from '../data/themes';

export default function Footer() {
  const { pathname } = useLocation();
  const theme = PAGE_THEMES[pathname] || PAGE_THEMES['/'];
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Terminal className={`h-4 w-4 ${theme.accentText}`} />
              <span className="font-display text-base font-bold tracking-wider text-white">
                {profile.name}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">{profile.title}</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
              Focused on reliable AWS cloud foundations, Linux system operations, DevOps automation, and enterprise networking.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Direct Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <MapPin className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                <span>{profile.location}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                <a href={`mailto:${profile.email}`} className="hover:text-white hover:underline">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                <a href={`tel:${profile.phone}`} className="hover:text-white hover:underline">
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Pandiyan KN. Built for Cloud &amp; DevOps Engineering.</p>
          <p className="font-mono">Available to join immediately · Chennai, IN</p>
        </div>
      </div>
    </footer>
  );
}
