import type React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Play } from 'lucide-react';
import VideoPlayer from './VideoPlayer';

const Hero = () => {
  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const platforms = [
    'TikTok',
    'Instagram Reels',
    'YouTube Shorts',
    'Facebook Ads',
    '+ Alte platforme sociale',
  ];

  const checks = [
    'Raport calitate-preț imbatabil',
    'Conținut livrat gata de publicat',
    'O revizie gratuită la fiecare video',
    '100% remote — livrăm oriunde în România',
  ];

  return (
    <section className="relative bg-cinema cinema-grid text-white pt-[108px] md:pt-[124px] pb-16 md:pb-24 overflow-hidden">
      {/* Subtle architectural cobalt ambient edge (no neon blobs, no purple) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[560px] h-[560px] rounded-full opacity-[0.09]"
        style={{ background: 'radial-gradient(circle, #2F80F6 0%, transparent 65%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
          {/* LEFT — Editorial headline, promises, actions */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start">
            <h1 className="ve-hero-in font-display font-bold text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.03em] text-white max-w-full">
              Vrei mai multe vânzări pentru afacerea ta?
              <span className="block mt-3 text-brand-blue">
                Video marketingul{' '}
                <span className="text-brand-amber whitespace-nowrap">e soluția!</span>
              </span>
            </h1>

            {/* 2x2 aligned checklist (zero broken wrap on 360px/390px) */}
            <ul className="ve-hero-in-delay-1 mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 w-full max-w-xl border-t border-white/10 pt-5">
              {checks.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm md:text-[15px] text-[#E4E7EC]">
                  <CheckCircle className="h-4 w-4 text-brand-blue shrink-0 mt-1" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            {/* Direct CTA row */}
            <div className="ve-hero-in-delay-2 mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 w-full sm:w-auto">
              <Link
                to="/pricing/"
                onClick={(e) => handleScrollTo(e, 'pricing')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold px-6 py-3.5 rounded-editorial text-sm md:text-[15px] whitespace-nowrap transition-colors"
              >
                <span>Vezi prețurile</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                to="/portfolio/"
                onClick={(e) => handleScrollTo(e, 'portfolio')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium px-6 py-3.5 rounded-editorial text-sm md:text-[15px] whitespace-nowrap transition-colors"
              >
                <Play className="h-4 w-4 text-brand-amber shrink-0" />
                <span>Vezi portofoliul</span>
              </Link>
            </div>

            {/* Quiet trust strip anchored right under CTAs */}
            <div className="ve-hero-in-delay-2 mt-8 pt-5 border-t border-white/10 w-full flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
              <div>
                <p className="font-display font-semibold text-sm text-white">Calitate garantată</p>
                <p className="text-xs text-[#9DA4B2]">Satisfacție 100%</p>
              </div>
              <div className="hidden sm:block h-7 w-px bg-white/10" aria-hidden="true" />
              <div>
                <p className="font-display font-semibold text-sm text-white">Livrare flexibilă</p>
                <p className="text-xs text-[#9DA4B2]">Adaptată proiectului tău</p>
              </div>
            </div>
          </div>

          {/* RIGHT — Real vertical video player as the absolute visual hero */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end ve-hero-in-delay-1">
            <div className="w-full max-w-[330px] sm:max-w-[340px]">
              <VideoPlayer
                title="VisionEdit — Despre noi"
                aspectClass="aspect-[9/16]"
                className="shadow-2xl"
              />
              <p className="mt-4 text-[#B4BAC6] text-sm md:text-[15px] leading-relaxed">
                Edităm conținut video profesional pentru orice platformă, gata de publicat.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5 justify-start">
                {platforms.map((p) => (
                  <span
                    key={p}
                    className="px-2.5 py-1 text-[11px] font-medium text-[#C5CAD4] bg-white/[0.04] border border-white/10 rounded-editorial"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
