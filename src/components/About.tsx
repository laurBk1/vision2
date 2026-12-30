import { Award, Clock, Users, Zap, Instagram, Youtube, Facebook, Smartphone, Megaphone, Building2, Package, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Reveal from '../hooks/Reveal';

/** Număr care crește animat când ajunge în ecran (valoarea finală e în HTML pentru SEO). */
function CountUp({ target, suffix = '', dots = false, duration = 1400 }: { target: number; suffix?: string; dots?: boolean; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (n: number) => (dots ? Math.round(n).toLocaleString('de-DE') : String(Math.round(n)));
  const [value, setValue] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let started = false;
    const run = () => {
      started = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        setValue(target * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
        else setValue(target);
      };
      raf = requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          obs.disconnect();
          setValue(0);
          run();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return <span ref={ref} className="tabular-nums">{fmt(value)}{suffix}</span>;
}

const About = ({ asH1 = false }: { asH1?: boolean }) => {
  const TitleTag = asH1 ? 'h1' : 'h2';

  const achievements = [
    { icon: Award, label: 'Ani experiență', target: 3, dots: false },
    { icon: Users, label: 'Clienți mulțumiți', target: 150, dots: false },
    { icon: Clock, label: 'Proiecte finalizate', target: 2340, dots: true },
    { icon: Zap, label: 'Ore editare', target: 3000, dots: false },
  ];

  const categories = [
    { icon: Smartphone, text: 'Social media (Reels, TikTok, Shorts)' },
    { icon: Megaphone, text: 'Reclame video și campanii publicitare (Facebook, Instagram, YouTube, TikTok Ads)' },
    { icon: Package, text: 'Prezentări de produse și servicii' },
    { icon: Building2, text: 'Clipuri corporate și de prezentare a afacerii' },
  ];

  return (
    <section id="about" className="bg-paper text-ink py-20 md:py-28 border-t border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-paper-line">
          <div className="lg:col-span-6">
            <p className="eyebrow-light mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-brand-blue" />
              <span>Despre noi</span>
            </p>
            <TitleTag className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-ink">
              Despre VisionEdit
            </TitleTag>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <p className="text-base md:text-lg text-ink leading-relaxed font-medium">
              Creăm și edităm videoclipuri scurte, captivante, optimizate pentru{' '}
              <span className="whitespace-nowrap font-semibold">
                <svg aria-hidden="true" className="inline-block h-[0.95em] w-[0.95em] -mt-0.5 mr-1 text-ink" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
                TikTok,
              </span>{' '}
              <span className="whitespace-nowrap font-semibold">
                <Instagram aria-hidden="true" className="inline-block h-[0.95em] w-[0.95em] -mt-0.5 mr-1 text-ink" />
                Reels,
              </span>{' '}
              <span className="whitespace-nowrap font-semibold">
                <Youtube aria-hidden="true" className="inline-block h-[0.95em] w-[0.95em] -mt-0.5 mr-1 text-ink" />
                Shorts
              </span>{' '}
              și{' '}
              <span className="whitespace-nowrap font-semibold">
                <Facebook aria-hidden="true" className="inline-block h-[0.95em] w-[0.95em] -mt-0.5 mr-1 text-brand-blue" />
                Facebook Ads
              </span>.
            </p>
            <p className="text-sm md:text-base text-ink-muted leading-relaxed">
              Combinăm storytelling-ul autentic cu trendurile actuale, ca ideile tale să devină conținut care atrage și convertește.
            </p>
          </div>
        </Reveal>

        {/* Main split: Photo + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start py-12 md:py-16 border-b border-paper-line">
          <Reveal className="lg:col-span-6">
            <div className="rounded-frame overflow-hidden border border-paper-line bg-paper-deep">
              <div className="aspect-[3/2]">
                <img
                  src="/team.webp"
                  alt="Echipa VisionEdit România — editori video pentru TikTok, Reels și Shorts"
                  width={1200}
                  height={799}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-cinema text-white px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.12em] text-[#9DA4B2]">
                  Proiecte finalizate
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-white">
                  <CountUp target={2340} dots suffix="+" />
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-base md:text-lg text-ink leading-relaxed mb-4">
              Lucrăm cu <strong>antreprenori, business-uri, influenceri și creatori de conținut</strong> din beauty, educație, sănătate, imobiliare, comerț și multe altele. Fiecare video este adaptat <strong>publicului și obiectivului tău de marketing</strong>.
            </p>
            <p className="text-base md:text-lg text-ink-muted leading-relaxed mb-8">
              Tu trimiți materialele video — noi livrăm <strong className="text-ink">clipurile editate, gata de publicat</strong>, în formatul potrivit fiecărei platforme.
            </p>

            <h3 className="eyebrow-light mb-4">Editare video profesionistă pentru:</h3>
            <ul className="divide-y divide-paper-line border-y border-paper-line">
              {categories.map((item) => (
                <li key={item.text} className="flex items-start gap-3.5 py-3.5">
                  <item.icon aria-hidden="true" className="h-4 w-4 text-brand-blue mt-1 shrink-0" />
                  <span className="text-sm md:text-[15px] font-medium text-ink leading-snug">{item.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Clean architectural stats strip (no grey rounded card grid) */}
        <Reveal className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-paper-line border-b border-paper-line">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.label}
              className={`py-8 lg:px-8 first:lg:pl-0 last:lg:pr-0 ${index % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-4 lg:pr-8'}`}
            >
              <achievement.icon className="h-4 w-4 text-brand-blue mb-4" />
              <div className="font-display text-4xl md:text-5xl font-bold text-ink tracking-[-0.03em] leading-none mb-2">
                <CountUp target={achievement.target} dots={achievement.dots} suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-[0.12em] text-ink-muted font-medium">
                {achievement.label}
              </div>
            </div>
          ))}
        </Reveal>

        {/* Closing studio CTA slab */}
        <Reveal className="mt-14 bg-cinema text-white rounded-frame p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-amber mb-2">
              Tu de ce mai aștepți?
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
              Concurența ta se folosește deja de video marketing!
            </h3>
            <p className="text-sm md:text-base text-[#B4BAC6] leading-relaxed">
              Contactează-ne astăzi și du-ți afacerea la următorul nivel! Împreună, creăm videoclipuri care atrag clienți și aduc rezultate reale.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                const top = contactSection.getBoundingClientRect().top + window.scrollY - 76;
                window.scrollTo({ top, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold px-7 py-3.5 rounded-editorial text-sm md:text-[15px] transition-colors shrink-0"
          >
            <span>Contactează-ne!</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
