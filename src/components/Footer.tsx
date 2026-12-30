import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const location = useLocation();

  const handleSectionNav = (e: React.MouseEvent, _path: string, sectionId: string) => {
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
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-cinema text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center mb-5"
              onClick={handleLogoClick}
              aria-label="VisionEdit România — Acasă"
            >
              <img
                src="/logo.webp"
                alt="VisionEdit România Logo"
                className="h-14 w-auto object-contain"
                width="274"
                height="153"
                loading="lazy"
              />
            </Link>

            <p className="text-[#C5CAD4] text-base mb-6 max-w-sm">
              VisionEdit – Viziunea ta, editată.
            </p>

            <div className="space-y-3 text-sm text-[#B4BAC6]">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-amber shrink-0" />
                <a href="tel:+40767082106" className="hover:text-white transition-colors tabular-nums">
                  +40 767 082 106
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-blue shrink-0" />
                <a href="mailto:contact@visionedit.ro" className="hover:text-white transition-colors">
                  contact@visionedit.ro
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#7C8496] shrink-0" />
                <span>București - Ilfov, România</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E95A5] mb-5">
              Link-uri rapide
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C5CAD4]">
              {[
                { label: 'Servicii', to: '/services/', id: 'services' },
                { label: 'Portofoliu', to: '/portfolio/', id: 'portfolio' },
                { label: 'Proces', to: '/process/', id: 'process' },
                { label: 'Prețuri', to: '/pricing/', id: 'pricing' },
                { label: 'Despre', to: '/about/', id: 'about' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={(e) => handleSectionNav(e, link.to, link.id)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/faq/" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/contact/"
                  onClick={(e) => handleSectionNav(e, '/contact', 'contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal + Social */}
          <div className="md:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E95A5] mb-5">
                Informații utile
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C5CAD4]">
                <li>
                  <Link to="/faq/" className="hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/privacy/" className="hover:text-white transition-colors">
                    Confidențialitate și GDPR
                  </Link>
                </li>
                <li>
                  <Link to="/terms/" className="hover:text-white transition-colors">
                    Termeni și condiții
                  </Link>
                </li>
              </ul>
              <p className="mt-5 text-xs text-[#8E95A5]">
                Program: Luni - Vineri, 9:00 - 18:00
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E95A5] mb-3">
                Urmărește-ne pe social media
              </h3>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.facebook.com/share/1b1MVuEKH2/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-editorial border border-white/15 flex items-center justify-center text-[#C5CAD4] hover:text-white hover:border-brand-blue hover:bg-brand-blue/15 transition-colors"
                  aria-label="Urmărește-ne pe Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/laur_visionedit?igsh=MXRjbHozY3NidW1rdg%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-editorial border border-white/15 flex items-center justify-center text-[#C5CAD4] hover:text-white hover:border-white/40 hover:bg-white/10 transition-colors"
                  aria-label="Urmărește-ne pe Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.tiktok.com/@laur_visionedit.ro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-editorial border border-white/15 flex items-center justify-center text-[#C5CAD4] hover:text-white hover:border-white/40 hover:bg-white/10 transition-colors"
                  aria-label="Urmărește-ne pe TikTok"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com/@laur_visionedit?si=FsGDHSF9gbsEjUwR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-editorial border border-white/15 flex items-center justify-center text-[#C5CAD4] hover:text-white hover:border-red-500/60 hover:bg-red-500/10 transition-colors"
                  aria-label="Urmărește-ne pe YouTube"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
              <p className="text-xs text-[#8E95A5] mt-2.5">
                Conectează-te cu noi pentru ultimele noutăți!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom legal & ANPC/SOL */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#8E95A5]">
          <div className="text-center md:text-left space-y-1">
            <p className="text-[#C5CAD4]">
              © 2026 VISIONEDIT SRL. Toate drepturile rezervate.
            </p>
            <p>
              Creat cu <span className="text-brand-amber">♥</span> de Laur Bk.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <span className="text-[11px] text-[#7C8496]">
              Protecția consumatorului - Conform legislației din România și UE
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://reclamatiisal.anpc.ro/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="ANPC - Soluționarea alternativă a litigiilor"
              >
                <img
                  src="/anpc-visionedit.ro.webp"
                  alt="ANPC - Soluționarea alternativă a litigiilor"
                  className="h-9 w-auto object-contain"
                  loading="lazy"
                  width="120"
                  height="40"
                />
              </a>
              <a
                href="https://consumer-redress.ec.europa.eu/site-relocation_en?event=main.home2.show&lng=RO"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="SOL - Soluționarea online a litigiilor UE"
              >
                <img
                  src="/sol-visionedit.ro.png"
                  alt="SOL - Soluționarea online a litigiilor UE"
                  className="h-9 w-auto object-contain"
                  loading="lazy"
                  width="120"
                  height="40"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
