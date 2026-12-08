import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { PAGE_THEMES } from '../data/themes';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const theme = PAGE_THEMES[pathname] || PAGE_THEMES['/'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div
      className={`relative flex min-h-screen flex-col ${theme.bgClass} text-slate-100 transition-colors duration-500`}
    >
      <Navbar />
      <main className="relative flex-1">{children}</main>
      <Footer />
    </div>
  );
}
