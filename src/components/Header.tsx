import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { canonicalPath } from '../seo';
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react';

const navItems = [
  { num: '01', name: 'Servicii', path: '/services' },
  { num: '02', name: 'Portofoliu', path: '/portfolio' },
  { num: '03', name: 'Proces', path: '/process' },
  { num: '04', name: 'Prețuri', path: '/pricing' },
  { num: '05', name: 'Despre', path: '/about' },
  { num: '06', name: 'FAQ', path: '/faq' },
  { num: '07', name: 'Contact', path: '/contact' },
];

const Header = ({ isSpecialPage = false }: { isSpecialPage?: boolean; currentPage?: string }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(isSpecialPage);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(isSpecialPage || window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSpecialPage]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const standalonePages = ['/faq', '/privacy', '/terms'];

  const handleSectionNav = (e: React.MouseEvent, path: string, sectionId: string) => {
    setIsMenuOpen(false);
    if (standalonePages.includes(path)) return;
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = () => {
    setIsMenuOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isActive = (path: string) => {
    const clean = location.pathname.replace(/\/+$/, '') || '/';
    return clean === path;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          isScrolled || isMenuOpen
            ? 'bg-cinema border-b border-white/10'
            : 'bg-cinema/80 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[76px] md:h-[84px]">
            {/* Logo — păstrat la rezoluție și calitate originale */}
            <Link
              to="/"
              className="flex items-center shrink-0 focus-visible:outline-offset-4"
              onClick={handleLogoClick}
              aria-label="VisionEdit România — Acasă"
            >
              <img
                src="/logo.webp"
                alt="VisionEdit România Logo"
                className="h-14 md:h-[68px] w-auto object-contain"
                width="274"
                height="153"
                loading="eager"
                {...{ fetchpriority: 'high' }}
              />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Navigare principală" className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={canonicalPath(item.path)}
                  onClick={(e) => handleSectionNav(e, item.path, item.path.replace('/', ''))}
                  className={`relative text-[14px] font-medium transition-colors duration-150 py-1 ${
                    isActive(item.path)
                      ? 'text-white'
                      : 'text-[#B4BAC6] hover:text-white'
                  }`}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-brand-amber" />
                  )}
                </Link>
              ))}

              <Link
                to="/contact/"
                onClick={(e) => handleSectionNav(e, '/contact', 'contact')}
                className="inline-flex items-center gap-1.5 bg-brand-btn hover:bg-brand-blueHover text-white px-5 py-2.5 rounded-editorial font-semibold text-[14px] transition-colors duration-150"
                aria-label="Începe proiectul tău"
              >
                <span>Începe proiectul</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-expanded={isMenuOpen}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-editorial border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <span>{isMenuOpen ? 'Închide' : 'Meniu'}</span>
              {isMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial mobile drawer */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-cinema pt-[76px] flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Meniu navigare"
        >
          <nav className="px-6 pt-8 pb-6 divide-y divide-white/10 border-t border-white/10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={canonicalPath(item.path)}
                onClick={(e) => handleSectionNav(e, item.path, item.path.replace('/', ''))}
                className="flex items-baseline justify-between py-4 group"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-sans text-xs tabular-nums text-[#7C8496]">
                    {item.num}
                  </span>
                  <span className="font-display text-2xl font-semibold text-white group-hover:text-brand-blue transition-colors">
                    {item.name === 'FAQ' ? 'FAQ — Întrebări frecvente' : item.name}
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#7C8496] group-hover:text-white transition-colors shrink-0" />
              </Link>
            ))}
          </nav>

          <div className="px-6 pb-24 pt-6 border-t border-white/10 bg-cinema-elevated space-y-5">
            <Link
              to="/contact/"
              onClick={(e) => handleSectionNav(e, '/contact', 'contact')}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold py-3.5 rounded-editorial text-base transition-colors"
            >
              <span>Începe proiectul</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <div className="grid grid-cols-1 gap-2.5 text-sm text-[#B4BAC6]">
              <a href="tel:+40767082106" className="inline-flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-brand-amber" />
                +40 767 082 106
              </a>
              <a href="mailto:contact@visionedit.ro" className="inline-flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 text-brand-blue" />
                contact@visionedit.ro
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile sticky contact bar — mereu accesibilă jos */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-cinema border-t border-white/15 h-[64px] px-4 flex items-center gap-3">
        <a
          href="tel:+40767082106"
          className="inline-flex items-center justify-center gap-2 px-4 h-11 rounded-editorial border border-white/20 text-white text-sm font-medium shrink-0 hover:bg-white/10 transition-colors"
          aria-label="Sună VisionEdit"
        >
          <Phone className="h-4 w-4 text-brand-amber" />
          <span>Sună</span>
        </a>
        <Link
          to="/contact/"
          onClick={(e) => handleSectionNav(e, '/contact', 'contact')}
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 rounded-editorial bg-brand-btn hover:bg-brand-blueHover text-white text-sm font-semibold transition-colors"
        >
          <span>Începe proiectul</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
};

export default Header;
