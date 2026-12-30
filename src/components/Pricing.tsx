import React, { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, ArrowRight, ChevronDown, ChevronUp, Clock, Info, Star } from 'lucide-react';
import Reveal from '../hooks/Reveal';

interface PackageData {
  name: string;
  subtitle: string;
  popular: boolean;
  price: string;
  description: string;
  priceDetails?: { duration: string; price: string }[];
  features: ReactNode[];
  buttonText: string;
}

type ViewChoice = 'editing' | 'complete' | 'both';
type VolumeFilter = null | '1-5' | '6-12' | '13+';

const PriceTable = () => (
  <div className="mt-16 pt-12 border-t border-paper-line">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
      <div>
        <h3 className="font-display text-2xl font-bold text-ink mb-1">
          Prețuri editare video pe scurt (fără TVA)
        </h3>
        <p className="text-sm md:text-base text-ink-muted">
          Prețul final per videoclip scade odată cu numărul de videoclipuri comandate pe lună.
        </p>
      </div>
      <p className="text-xs font-medium text-ink-muted max-w-xs md:text-right">
        Include o revizie gratuită per videoclip. VisionEdit SRL nu este plătitor de TVA — prețurile afișate sunt finale.
      </p>
    </div>

    {/* Desktop / tablet table */}
    <div className="hidden md:block overflow-x-auto border-y border-ink/15">
      <table className="w-full text-left text-sm md:text-base">
        <caption className="sr-only">Tarife VisionEdit pentru editare video, per videoclip</caption>
        <thead>
          <tr className="border-b border-ink/15 text-ink">
            <th scope="col" className="py-4 pr-6 font-display font-bold">Videoclipuri / lună</th>
            <th scope="col" className="py-4 pr-6 font-display font-bold">Editare (materiale de la tine)</th>
            <th scope="col" className="py-4 font-display font-bold">Pachet complet A–Z (script, voiceover, avatar UGC)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-paper-line text-ink-muted tabular-nums">
          <tr>
            <th scope="row" className="py-4 pr-6 font-semibold text-ink">1–5 · Start Smart</th>
            <td className="py-4 pr-6 font-semibold text-ink">249 lei/video</td>
            <td className="py-4">280 lei (sub 30 sec) – 350 lei (30 sec–1 min)</td>
          </tr>
          <tr>
            <th scope="row" className="py-4 pr-6 font-semibold text-ink">6–12 · Creștere Accelerată</th>
            <td className="py-4 pr-6 font-semibold text-ink">210 lei/video</td>
            <td className="py-4">255 lei (sub 30 sec) – 315 lei (30 sec–1 min)</td>
          </tr>
          <tr>
            <th scope="row" className="py-4 pr-6 font-semibold text-ink">13+ · Vizibilitate Max</th>
            <td className="py-4 pr-6 font-semibold text-ink">185 lei/video</td>
            <td className="py-4">240 lei (sub 30 sec) – 295 lei (30 sec–1 min)</td>
          </tr>
        </tbody>
      </table>
    </div>

    {/* Mobile stacked rows (zero cramped columns on 360px/390px) */}
    <div className="md:hidden divide-y divide-paper-line border-y border-ink/15">
      {[
        {
          tier: '1–5 · Start Smart',
          edit: '249 lei/video',
          complete: '280 lei (sub 30 sec) – 350 lei (30 sec–1 min)',
        },
        {
          tier: '6–12 · Creștere Accelerată',
          edit: '210 lei/video',
          complete: '255 lei (sub 30 sec) – 315 lei (30 sec–1 min)',
        },
        {
          tier: '13+ · Vizibilitate Max',
          edit: '185 lei/video',
          complete: '240 lei (sub 30 sec) – 295 lei (30 sec–1 min)',
        },
      ].map((row) => (
        <div key={row.tier} className="py-4 space-y-2 tabular-nums">
          <p className="font-display font-bold text-ink text-base">{row.tier}</p>
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-ink-muted">Editare (materiale de la tine)</span>
            <span className="font-semibold text-ink shrink-0">{row.edit}</span>
          </div>
          <div className="text-sm">
            <span className="text-ink-muted block">Pachet complet A–Z</span>
            <span className="font-semibold text-ink">{row.complete}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Pricing = ({ asH1 = false }: { asH1?: boolean }) => {
  const TitleTag = asH1 ? 'h1' : 'h2';
  const location = useLocation();
  const [viewChoice, setViewChoice] = useState<ViewChoice>('both');
  const [volume, setVolume] = useState<VolumeFilter>(null);
  const [openNote, setOpenNote] = useState<string | null>(null);

  const toggleNote = (key: string) => setOpenNote((prev) => (prev === key ? null : key));

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const top = contactSection.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const recommendedTier = volume === '1-5' ? 0 : volume === '6-12' ? 1 : volume === '13+' ? 2 : null;

  const editingPackages: PackageData[] = [
    {
      name: 'Start Smart',
      subtitle: '1-5 videoclipuri pe lună',
      popular: false,
      price: '249 lei/video',
      description: '(249 lei — 1.245 lei / lună)',
      features: [
        <>
          Tot ce găsești în secțiunea „
          <Link
            to="/services/"
            onClick={(e) => {
              if (location.pathname === '/') scrollToSection(e, 'services');
            }}
            className="text-brand-blueHover underline underline-offset-2 font-semibold hover:text-brand-btn"
          >
            Servicii
          </Link>
          &rdquo; este inclus în editarea ta
        </>,
        'Montaj complet și optimizat',
        'Tranziții și efecte vizuale',
        'Subtitrări și texte personalizate',
        'Sound design & efecte sonore',
        'O revizie gratuită / video',
        'Livrare flexibilă comunicată în prealabil',
      ],
      buttonText: 'Începe colaborarea',
    },
    {
      name: 'Creștere Accelerată',
      subtitle: '6-12 videoclipuri pe lună',
      popular: true,
      price: '210 lei/video',
      description: '(1.260 lei — 2.520 lei / lună)',
      features: [
        <span key="all" className="font-semibold">Toate beneficiile din Start Smart</span>,
        'Preț redus per videoclip',
        'Suport prioritar',
        'Feedback rapid pe materialele trimise',
        'O revizie gratuită / video',
        'Livrare flexibilă comunicată în prealabil',
      ],
      buttonText: 'Cel mai popular',
    },
    {
      name: 'Vizibilitate Max',
      subtitle: '13+ videoclipuri pe lună',
      popular: false,
      price: '185 lei/video',
      description: '(de la 2.405 lei / lună)',
      features: [
        'Toate beneficiile anterioare',
        'Cel mai bun preț per videoclip',
        'Suport prioritar și comunicare directă',
        'Plan de editare video personalizat',
        'O revizie gratuită / video',
        'Livrare flexibilă comunicată în prealabil',
        'Raport lunar cu feedback și recomandări',
      ],
      buttonText: 'Maximizează impactul',
    },
  ];

  const completePackages: PackageData[] = [
    {
      name: 'Start Smart Complet',
      subtitle: '1-5 videoclipuri pe lună',
      popular: false,
      price: '280-350 lei/video',
      priceDetails: [
        { duration: 'Sub 30 secunde', price: '280 lei/video' },
        { duration: '30 sec - 1 min', price: '350 lei/video' },
      ],
      description: 'Videoclip complet, gata de publicat',
      features: [
        'Videoclipuri personalizate de la A la Z',
        'Montaj complet profesional',
        'Avatar UGC profesional inclus',
        'Voiceover profesional',
        'Script adaptat conținutului',
        'O revizie gratuită / video',
        'Livrare flexibilă comunicată în prealabil',
      ],
      buttonText: 'Pachet complet',
    },
    {
      name: 'Creștere Accelerată Complet',
      subtitle: '6-12 videoclipuri pe lună',
      popular: true,
      price: '255-315 lei/video',
      priceDetails: [
        { duration: 'Sub 30 secunde', price: '255 lei/video' },
        { duration: '30 sec - 1 min', price: '315 lei/video' },
      ],
      description: 'Videoclip complet, gata de publicat',
      features: [
        <span key="all" className="font-semibold">Toate beneficiile din Start Smart Complet</span>,
        'Preț redus per videoclip',
        'Suport prioritar',
        'Plan de editare video personalizat',
        'O revizie gratuită / video',
        'Livrare flexibilă comunicată în prealabil',
      ],
      buttonText: 'Cel mai popular complet',
    },
    {
      name: 'Vizibilitate Max Complet',
      subtitle: '13+ videoclipuri pe lună',
      popular: false,
      price: '240-295 lei/video',
      priceDetails: [
        { duration: 'Sub 30 secunde', price: '240 lei/video' },
        { duration: '30 sec - 1 min', price: '295 lei/video' },
      ],
      description: 'Videoclip complet, gata de publicat',
      features: [
        'Toate beneficiile anterioare',
        'Cel mai bun preț per videoclip',
        'Suport prioritar și comunicare directă',
        'Strategie de conținut inclusă',
        'O revizie gratuită / video',
        'Livrare flexibilă comunicată în prealabil',
        'Analiză performanță lunară',
      ],
      buttonText: 'Maximizează impactul complet',
    },
  ];

  const renderTierCard = (pkg: PackageData, index: number, isComplete: boolean) => {
    const isHighlighted = recommendedTier === index;
    const isDark = pkg.popular && recommendedTier === null ? true : isHighlighted;

    return (
      <div
        key={pkg.name}
        className={`flex flex-col rounded-frame p-7 md:p-8 border transition-colors ${
          isDark
            ? 'bg-cinema text-white border-cinema'
            : 'bg-paper-card text-ink border-paper-line'
        } ${isHighlighted ? 'ring-2 ring-brand-amber' : ''}`}
      >
        <div className="flex items-center justify-between gap-2 mb-5 min-h-[24px] flex-wrap sm:flex-nowrap">
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap ${
              isDark ? 'text-[#9DA4B2]' : 'text-ink-muted'
            }`}
          >
            {pkg.subtitle}
          </span>
          {isHighlighted ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-amber whitespace-nowrap shrink-0">
              <Star className="h-3 w-3 fill-brand-amber" />
              Recomandat
            </span>
          ) : pkg.popular ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-amber whitespace-nowrap shrink-0">
              Cel mai popular
            </span>
          ) : null}
        </div>

        <h3 className={`font-display text-2xl font-bold leading-tight mb-3 ${isDark ? 'text-white' : 'text-ink'}`}>
          {pkg.name}
        </h3>

        <div className={`font-display text-3xl font-bold tabular-nums tracking-[-0.02em] mb-1.5 ${isDark ? 'text-white' : 'text-ink'}`}>
          {pkg.price}
        </div>

        <p className={`text-xs font-medium mb-5 ${isDark ? 'text-[#9DA4B2]' : 'text-ink-muted'}`}>
          {pkg.description}
        </p>

        {isComplete && pkg.priceDetails && (
          <div
            className={`rounded-editorial p-3.5 mb-5 space-y-1.5 text-sm border ${
              isDark ? 'bg-cinema-elevated border-white/10' : 'bg-paper border-paper-line'
            }`}
          >
            {pkg.priceDetails.map((d) => (
              <div key={d.duration} className="flex justify-between gap-3 tabular-nums">
                <span className={isDark ? 'text-[#B4BAC6]' : 'text-ink-muted'}>{d.duration}</span>
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-ink'}`}>{d.price}</span>
              </div>
            ))}
          </div>
        )}

        <ul className={`space-y-2.5 pt-5 border-t mb-8 flex-1 ${isDark ? 'border-white/10' : 'border-paper-line'}`}>
          {pkg.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm leading-snug">
              <Check className={`h-4 w-4 mt-0.5 shrink-0 ${isDark ? 'text-brand-amber' : 'text-brand-blue'}`} />
              <span className={isDark ? 'text-[#E4E7EC]' : 'text-ink-muted'}>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleContactClick}
          aria-label={`Alege pachetul ${pkg.buttonText}`}
          className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-editorial font-semibold text-sm transition-colors ${
            isDark
              ? 'bg-brand-btn hover:bg-brand-blueHover text-white'
              : 'bg-ink hover:bg-brand-blue text-white'
          }`}
        >
          <span>{pkg.buttonText}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  };

  return (
    <section id="pricing" className="bg-paper-card text-ink py-20 md:py-28 border-t border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 border-b border-paper-line">
          <div className="lg:col-span-7">
            <p className="eyebrow-light mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-brand-blue" />
              <span>Prețuri</span>
            </p>
            <TitleTag className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-ink">
              Prețuri și pachete
            </TitleTag>
          </div>
          <div className="lg:col-span-5 space-y-1.5">
            <p className="text-base md:text-lg font-semibold text-ink">
              Prețuri transparente, fără surprize.
            </p>
            <p className="text-sm md:text-base text-ink-muted leading-relaxed">
              Alege planul care îți va transforma conținutul și îți va crește vizibilitatea online.
            </p>
          </div>
        </Reveal>

        {/* Direct filters — prices visible immediately, ZERO forced wizard gate */}
        <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-paper-line mb-12">
          {/* Package type segmented toggle */}
          <div className="inline-flex flex-wrap gap-1 p-1 bg-paper rounded-editorial border border-paper-line w-fit" role="tablist" aria-label="Tip pachete">
            {[
              { value: 'both' as ViewChoice, label: 'Ambele pachete' },
              { value: 'editing' as ViewChoice, label: 'Editare cu materialele tale' },
              { value: 'complete' as ViewChoice, label: 'Pachete Complete (A–Z)' },
            ].map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={viewChoice === tab.value}
                onClick={() => setViewChoice(tab.value)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-editorial transition-colors ${
                  viewChoice === tab.value
                    ? 'bg-cinema text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Optional volume recommender */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-ink-muted font-medium mr-1">Câte videoclipuri vrei pe lună?</span>
            {([
              { value: '1-5' as VolumeFilter, label: '1–5' },
              { value: '6-12' as VolumeFilter, label: '6–12' },
              { value: '13+' as VolumeFilter, label: '13+' },
              { value: null as VolumeFilter, label: 'Nu știu încă' },
            ]).map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setVolume(opt.value)}
                className={`px-3 py-1.5 rounded-editorial border font-semibold transition-colors tabular-nums ${
                  volume === opt.value
                    ? 'bg-brand-amber text-cinema border-brand-amber'
                    : 'border-paper-line text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editing Packages */}
        {(viewChoice === 'both' || viewChoice === 'editing') && (
          <div className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  Tu filmezi, noi edităm
                </h3>
                <p className="text-sm text-ink-muted mt-1 max-w-2xl">
                  Tu filmezi, noi edităm. Trimiți materialele raw și noi le transformăm în clipuri profesionale, optimizate pentru TikTok, Instagram Reels, YouTube Shorts și Facebook Ads.
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blueHover shrink-0 tabular-nums">
                De la 185 lei/video
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {editingPackages.map((pkg, idx) => renderTierCard(pkg, idx, false))}
            </div>

            <div className="mt-4 flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted bg-paper border border-paper-line rounded-editorial px-4 py-3">
              <Clock className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
              <p>
                <strong className="text-ink">Durată maximă:</strong> „Maxim 1 minut&rdquo; se referă la durata videoclipului final editat, nu la durata materialelor raw trimise spre editare. Putem edita și clipuri care depășesc această durată, însă prețul se poate modifica în funcție de complexitatea și durata finală a proiectului.
              </p>
            </div>
          </div>
        )}

        {/* Complete A-Z Packages */}
        {(viewChoice === 'both' || viewChoice === 'complete') && (
          <div className="mb-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  Pachete complete — videoclipuri de la A la Z
                </h3>
                <p className="text-sm text-ink-muted mt-1 max-w-2xl">
                  Nu ai materiale filmate? Nicio problemă. Noi ne ocupăm de tot: script, voiceover profesional, avatar UGC, materiale stock și editare profesională — gata de publicat.
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-amberDark shrink-0 tabular-nums">
                De la 240 lei/video
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {completePackages.map((pkg, idx) => renderTierCard(pkg, idx, true))}
            </div>
          </div>
        )}

        {/* Trust strip + Important Notes accordions */}
        <div className="border-y border-paper-line divide-y divide-paper-line">
          <div className="py-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-ink">
              <Check className="h-4 w-4 text-brand-blue" />
              Prețuri fără TVA
            </span>
            <span className="text-ink-muted">
              Nu suntem plătitori de TVA — plătești exact suma afișată
            </span>
          </div>

          <div>
            <button
              type="button"
              aria-expanded={openNote === 'ce-includ'}
              onClick={() => toggleNote('ce-includ')}
              className="w-full py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-ink"
            >
              <span>Ce includ pachetele</span>
              {openNote === 'ce-includ' ? (
                <ChevronUp className="h-4 w-4 text-ink-muted" />
              ) : (
                <ChevronDown className="h-4 w-4 text-ink-muted" />
              )}
            </button>
            <ul hidden={openNote !== 'ce-includ'} className="pb-5 space-y-2 text-sm text-ink-muted">
              <li>• O revizie gratuită per video, valabilă 48h de la primirea materialului editat</li>
              <li>• Livrare flexibilă comunicată în prealabil</li>
              <li>• Orice format necesar: 9:16, 1:1, 4:5, 16:9</li>
              <li>• Suport tehnic complet</li>
            </ul>
          </div>

          <div>
            <button
              type="button"
              aria-expanded={openNote === 'note-importante'}
              onClick={() => toggleNote('note-importante')}
              className="w-full py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-ink"
            >
              <span className="inline-flex items-center gap-2">
                <Info className="h-4 w-4 text-brand-amber" />
                Note importante
              </span>
              {openNote === 'note-importante' ? (
                <ChevronUp className="h-4 w-4 text-ink-muted" />
              ) : (
                <ChevronDown className="h-4 w-4 text-ink-muted" />
              )}
            </button>
            <ul hidden={openNote !== 'note-importante'} className="pb-5 space-y-2 text-sm text-ink-muted">
              <li>• <strong className="text-ink">Materialele B-roll (video/foto stock)</strong> — integrate în limita materialelor de care dispunem pentru nișa ta</li>
              <li>• Voiceover profesional — voce naturală, impact maxim</li>
              <li>• Revizie simplă: 30–50 RON / video</li>
              <li>• Revizie orară (modificări complexe): 50–100 RON / oră</li>
              <li>• Prețurile pot varia în funcție de complexitate</li>
            </ul>
          </div>
        </div>

        {/* Always-present comparison table */}
        <PriceTable />

        {/* Custom offer CTA */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-paper border border-paper-line rounded-frame p-6 md:p-8">
          <p className="text-sm md:text-base text-ink-muted max-w-xl">
            Fiecare videoclip este realizat cu atenție la detalii, pentru un impact maxim.
          </p>
          <button
            type="button"
            onClick={handleContactClick}
            className="inline-flex items-center justify-center gap-2 bg-cinema hover:bg-brand-blue text-white font-semibold px-6 py-3.5 rounded-editorial text-sm transition-colors shrink-0"
          >
            <span>Contactează-ne pentru o ofertă personalizată!</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
