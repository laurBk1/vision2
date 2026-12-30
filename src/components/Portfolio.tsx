import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import Reveal from '../hooks/Reveal';

const Portfolio = ({ asH1 = false }: { asH1?: boolean }) => {
  const TitleTag = asH1 ? 'h1' : 'h2';
  const location = useLocation();

  const handleSectionLink = (e: React.MouseEvent, id: string) => {
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="portfolio" className="bg-cinema cinema-grid text-white py-20 md:py-28 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT — Screening room custom video player (no floating stickers!) */}
          <Reveal className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[340px]">
              <VideoPlayer
                title="VisionEdit — Despre noi"
                aspectClass="aspect-[9/16]"
                className="shadow-2xl"
              />
              <div className="mt-4 pt-3 border-t border-white/10 flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-sm text-white">Despre noi</p>
                  <p className="text-xs text-[#9DA4B2] mt-0.5">
                    Transformăm viziunea ta în conținut video de impact
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.12em] text-brand-amber shrink-0 tabular-nums">
                  00:57
                </span>
              </div>
            </div>
          </Reveal>

          {/* RIGHT — Editorial confidentiality statement & trust anchor */}
          <Reveal className="lg:col-span-7">
            <p className="eyebrow-dark mb-4 flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-brand-amber" />
              <span>Portofoliu confidențial</span>
            </p>

            <TitleTag className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.06] text-white mb-5">
              Confidențialitatea este prioritatea noastră
            </TitleTag>

            <p className="text-base md:text-lg text-[#C5CAD4] leading-relaxed mb-6">
              La VisionEdit, <strong className="text-white">confidențialitatea și discreția</strong> sunt fundamentale în relația cu clienții noștri.
            </p>

            <div className="space-y-4 text-sm md:text-base text-[#9DA4B2] leading-relaxed border-l border-white/15 pl-5 mb-10">
              <p>
                Respectăm confidențialitatea fiecărui client și tratăm fiecare proiect cu maximă discreție. <strong className="text-[#E4E7EC]">Toate materialele realizate rămân proprietatea exclusivă a clientului.</strong>
              </p>
              <p>
                Multe dintre proiectele noastre conțin informații de business, strategii de marketing sau alte materiale confidențiale. Din acest motiv, <strong className="text-[#E4E7EC]">nu folosim și nu publicăm niciun proiect fără acordul explicit al clientului.</strong>
              </p>
              <p>
                Ne concentrăm pe livrarea unor videoclipuri de înaltă calitate și pe construirea unor colaborări bazate pe <strong className="text-[#E4E7EC]">încredere, profesionalism și confidențialitate.</strong>
              </p>
            </div>

            {/* Clean architectural metric row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-7 border-y border-white/10 mb-10 items-center">
              <div className="sm:col-span-4">
                <div className="font-display text-5xl font-bold tabular-nums text-brand-blue leading-none">
                  100%
                </div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#9DA4B2] mt-2">
                  Confidențialitate
                </p>
              </div>
              <div className="sm:col-span-8">
                <h3 className="font-display text-lg font-bold text-white mb-1">
                  Rezultatele noastre vorbesc de la sine!
                </h3>
                <p className="text-sm text-[#9DA4B2] leading-relaxed">
                  Chiar dacă nu afișăm portofoliul public, rezultatele demonstrează calitatea și profesionalismul nostru.
                </p>
              </div>
            </div>

            {/* Action block — working Link routes (fixes dead button on /portfolio/) */}
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Vrei un partener de încredere pentru proiectul tău?
                </h3>
                <p className="text-sm text-[#9DA4B2] mt-1">
                  Hai să vorbim! Confidențialitate 100%, rezultate clare.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact/"
                  onClick={(e) => handleSectionLink(e, 'contact')}
                  className="inline-flex items-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold px-6 py-3.5 rounded-editorial text-sm transition-colors"
                >
                  <span>Discută confidențial</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services/"
                  onClick={(e) => handleSectionLink(e, 'services')}
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium px-6 py-3.5 rounded-editorial text-sm transition-colors"
                >
                  <span>Vezi serviciile</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
