import React, { useState, type ElementType } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Scissors,
  Palette,
  Zap,
  Type,
  Sparkles,
  Layers,
  Flame,
  Plus,
  Minus,
  MessageSquare,
  FileText,
  CheckCircle,
  Clapperboard,
  Music2,
  ImagePlus,
  Stamp,
  Repeat2,
  ZoomIn,
  Wand2,
  ScanLine,
  Crop,
  Smartphone,
  TrendingUp,
  BarChart2,
  Mic,
  UserRound,
  Library,
  PenLine,
  ArrowRight,
} from 'lucide-react';
import Reveal from '../hooks/Reveal';

interface ServiceItem {
  icon: ElementType;
  title: string;
  description: string;
  features: string[];
  highlight?: string;
}

const Services = ({ asH1 = false }: { asH1?: boolean }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [openCompleteIndex, setOpenCompleteIndex] = useState<number | null>(0);
  const location = useLocation();
  const TitleTag = asH1 ? 'h1' : 'h2';

  const handleSectionLink = (e: React.MouseEvent, id: string) => {
    if (location.pathname === '/' || location.pathname === '/services' || location.pathname === '/services/') {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const services: ServiceItem[] = [
    {
      icon: Clapperboard,
      title: 'Montaj video și editare profesională',
      description: 'Asigurăm un flow dinamic și captivant, cu tăieturi precise, care menține interesul și implicarea publicului de la început până la sfârșit.',
      features: ['Tăieturi precise și ritmice', 'Flow dinamic optimizat', 'Sincronizare perfectă'],
      highlight: 'Pro Editing',
    },
    {
      icon: Flame,
      title: 'Hook viral în primele 3 secunde',
      description: 'Algoritmul măsoară câți oameni rămân după primele 3 secunde. Dacă pleacă, videoclipul nu mai e promovat. Dacă rămân, explozia de views începe. Noi ne specializăm exact pe aceste 3 secunde.',
      features: ['Hook vizual + text + audio în primele 3 secunde', 'Variante multiple testate pe trenduri actuale', 'Strategie bazată pe datele de retenție ale platformelor'],
      highlight: 'Viral Trigger',
    },
    {
      icon: Type,
      title: 'Subtitrare și texte personalizate',
      description: 'Asigurăm accesibilitate și impact maxim prin texte clare și subtitrări complete, sincronizate perfect cu mesajul videoclipului tău.',
      features: ['Subtitrări sincronizate', 'Texte animate', 'Design tipografic'],
      highlight: 'Accessible',
    },
    {
      icon: Music2,
      title: 'Sound design și efecte audio profesionale',
      description: 'Îmbogățim conținutul videoclipului tău cu sunete și efecte care intensifică emoția și completează perfect mesajul vizual.',
      features: ['Efecte audio premium', 'Sincronizare audio-video', 'Mixaj profesional'],
      highlight: 'Audio Pro',
    },
    {
      icon: ImagePlus,
      title: 'Copertă captivantă',
      description: 'Înainte ca cineva să vadă videoclipul tău, vede imaginea de copertă. Dacă aceasta nu îl oprește din scroll în prima secundă, videoclipul tău nu există pentru el. Un thumbnail bun poate dubla sau tripla vizualizările fără să schimbi nimic altceva.',
      features: ['Design custom adaptat nișei tale', 'Text emoțional și compoziție care oprește scroll-ul', '2-3 variante gata de testat, tu alegi câștigătoarea'],
      highlight: 'Click Boost',
    },
    {
      icon: Sparkles,
      title: 'Tranziții și efecte vizuale impactante',
      description: 'Captăm atenția publicului tău din primele secunde, sporind considerabil șansele videoclipului tău de a deveni viral prin efecte vizuale spectaculoase și tranziții fluide.',
      features: ['Efecte de tranziție cinematice', 'Animații captivante', 'Elemente vizuale virale'],
      highlight: 'Viral Ready',
    },
    {
      icon: Palette,
      title: 'Corecție de culori și filtre profesionale',
      description: 'Transformăm estetic videoclipul tău prin ajustarea profesională a culorilor, luminozității și contrastului, asigurând un aspect vizual impecabil și captivant.',
      features: ['Color grading avansat', 'Filtre cinematice', 'Echilibrare cromatică'],
      highlight: 'Visual Pro',
    },
    {
      icon: Stamp,
      title: 'Branding și elemente grafice integrate',
      description: 'Întărim identitatea și prezența online a afacerii tale prin încorporarea strategică a logo-ului, watermark-ului și a elementelor grafice pe care ni le furnizezi.',
      features: ['Integrare logo profesională', 'Watermark personalizat', 'Elemente de brand'],
      highlight: 'Brand Focus',
    },
    {
      icon: Repeat2,
      title: 'Transformare conținut lung în Shorts',
      description: 'Ai un podcast, un vlog lung, un interviu sau un live? Nu trebuie să filmezi nimic nou. Luăm ce ai deja și transformăm cele mai bune momente în Shorts separate, gata de postat pe toate platformele.',
      features: ['Extragere manuală a celor mai bune momente', 'Hook, subtitrări și efecte pentru fiecare short', 'Același brand, conținut nou, fără filmare extra'],
      highlight: 'Content x10',
    },
    {
      icon: ZoomIn,
      title: 'Efecte de zoom dinamice',
      description: 'Intensificăm impactul vizual și menținem publicul angajat prin utilizarea strategică a efectelor de zoom in/out, evidențiind detalii esențiale și oferind context exact când este nevoie.',
      features: ['Zoom cinematografic', 'Focus dinamic', 'Evidențiere strategică'],
      highlight: 'Dynamic',
    },
    {
      icon: Wand2,
      title: 'Animații și efecte grafice creative',
      description: 'Îmbogățim vizual videoclipul tău cu emoji-uri animate, stickere, texte dinamice și alte elemente grafice, transformându-l într-o experiență mai atractivă și memorabilă pentru public.',
      features: ['Emoji-uri animate', 'Stickere personalizate', 'Grafică dinamică'],
      highlight: 'Creative',
    },
    {
      icon: ScanLine,
      title: 'Stabilizare video și blur selectiv',
      description: 'Eliminăm tremurul pentru un aspect fluid și profesionist. Aplicăm estompare (blur) strategic, pentru a masca elemente nedorite sau a direcționa atenția către ceea ce contează cu adevărat.',
      features: ['Stabilizare avansată', 'Blur selectiv strategic', 'Focus directing'],
      highlight: 'Smooth Pro',
    },
    {
      icon: Crop,
      title: 'Crop & Reframe — orice format',
      description: 'Adaptăm materialul filmat la formatul de care ai nevoie — vertical 9:16, pătrat 1:1 sau 4:5, ori orizontal 16:9 — păstrând subiectul clar și în centru. Evităm marginile negre și menținem aspectul profesional, indiferent de platformă.',
      features: ['Reîncadrare dinamică (motion tracking pe subiect)', 'Zoom adaptiv pentru diferite scene', 'Eliminarea spațiilor moarte', 'Centrare automată pe acțiune'],
      highlight: 'Smart Crop',
    },
    {
      icon: Layers,
      title: 'Green Screen & Keying',
      description: 'Folosim tehnici avansate de chroma key pentru a elimina fundalul și a integra subiectul în scene mai dinamice, virale sau creative, oferind posibilități nelimitate de personalizare.',
      features: ['Eliminare fundal cu keying curat', 'Adăugare fundaluri animate sau branded', 'Shadow + edge refinement pentru realism'],
      highlight: 'Advanced',
    },
    {
      icon: Zap,
      title: 'Livrare rapidă',
      description: 'Proiecte urgente cu livrare în aceeași zi sau în 24 de ore pentru necesități de editare video urgente.',
      features: ['Serviciu express', 'Suport prioritar', 'Program flexibil'],
      highlight: 'Fast Track',
    },
  ];

  const completeServices: ServiceItem[] = [
    {
      icon: PenLine,
      title: 'Script personalizat și copywriting',
      description: 'Pornim de la ideea ta și scriem scriptul: hook, mesaj și call-to-action, adaptate nișei tale și formatului scurt. Nu trebuie să știi ce să spui în fața camerei sau în voiceover.',
      features: ['Hook scris pentru primele 3 secunde', 'Mesaj clar și call-to-action adaptat nișei', 'Ton potrivit brandului tău'],
    },
    {
      icon: Mic,
      title: 'Voiceover profesional',
      description: 'Voce naturală, clară și expresivă, care transmite mesajul exact cum trebuie. Fără să te înregistrezi tu și fără echipament audio.',
      features: ['Voce naturală, impact maxim', 'Sincronizat cu montajul și subtitrările', 'Fără să te înregistrezi tu'],
    },
    {
      icon: UserRound,
      title: 'Avatar UGC virtual',
      description: 'Un personaj virtual care prezintă produsul sau serviciul tău ca un creator real. Ideal dacă nu vrei sau nu poți să apari pe cameră.',
      features: ['Avatar din stoc, disponibil imediat', 'Avatar adaptat nișei și publicului tău', 'Potrivit pentru orice nișă și tip de conținut'],
    },
    {
      icon: Library,
      title: 'Materiale video și foto stock (B-roll)',
      description: 'Completăm videoclipul cu imagini și secvențe potrivite nișei tale, ca să nu ai nevoie să filmezi nimic.',
      features: ['B-roll video și foto pentru nișa ta', 'Integrate în montaj, în limita materialelor disponibile', 'Fără filmări din partea ta'],
    },
  ];

  const specialFeatures = [
    {
      icon: Smartphone,
      title: 'Orice format ai nevoie: 9:16, 1:1, 4:5, 16:9',
      description: 'Vertical, pătrat sau orizontal — livrăm în formatul potrivit pentru fiecare platformă și obiectiv de campanie.',
      stats: '100% optimizat social',
    },
    {
      icon: TrendingUp,
      title: 'Strategii de engagement',
      description: 'Implementăm tehnici dovedite pentru a maximiza rata de vizionare, like-uri, share-uri și comentarii.',
      stats: '3x mai mult engagement',
    },
    {
      icon: BarChart2,
      title: 'Optimizare pentru algoritmi',
      description: 'Creăm conținut adaptat algoritmilor platformelor sociale pentru a maximiza reach-ul organic.',
      stats: '5x mai multă vizibilitate',
    },
  ];

  const miniProcess = [
    { step: '01', title: 'Briefing', desc: 'Înțelegem viziunea ta', icon: MessageSquare },
    { step: '02', title: 'Planificare', desc: 'Creăm strategia video', icon: FileText },
    { step: '03', title: 'Producție', desc: 'Editare profesională', icon: Scissors },
    { step: '04', title: 'Livrare', desc: 'Rezultat final perfect', icon: CheckCircle },
  ];

  return (
    <section id="services" className="bg-paper text-ink py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric editorial header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-paper-line">
          <div className="lg:col-span-7">
            <p className="eyebrow-light mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-brand-blue" />
              <span>Servicii complete</span>
            </p>
            <TitleTag className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-ink">
              Servicii de editare video
            </TitleTag>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="text-base md:text-lg font-semibold text-ink leading-snug">
              Editare video pentru social media: <span className="text-brand-blueHover">TikTok, Reels și Shorts</span> + alte formate scurte.
            </p>
            <p className="text-sm md:text-base text-ink-muted leading-relaxed">
              Edităm conținut video care construiește audiențe fidele, generează engagement real și transformă urmăritorii în clienți, accelerând vânzările în mod organic.
            </p>
          </div>
        </Reveal>

        {/* 3 Ruled Editorial Highlights (no gradient SaaS boxes) */}
        <Reveal className="grid grid-cols-1 md:grid-cols-3 border-b border-paper-line md:divide-x divide-paper-line">
          {specialFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="py-8 md:py-10 md:px-7 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-paper-line last:border-b-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="h-5 w-5 text-brand-blue" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-ink leading-snug mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-paper-line text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                  {feature.stats}
                </p>
              </div>
            );
          })}
        </Reveal>

        {/* 15 Core Services — Interactive Architectural Ledger (all text in DOM for SEO) */}
        <div className="mt-16 md:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-ink">
            <h3 className="font-display text-xl md:text-2xl font-bold text-ink">
              Ce intră în fiecare editare
            </h3>
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted tabular-nums">
              15 servicii incluse
            </span>
          </div>

          <div className="divide-y divide-paper-line border-b border-paper-line">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isOpen = openIndex === index;
              const num = String(index + 1).padStart(2, '0');
              return (
                <div key={service.title} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-5 md:py-6 flex items-center justify-between gap-4 text-left group hover:bg-paper-deep/50 px-2 -mx-2 rounded-editorial transition-colors"
                  >
                    <div className="flex items-center gap-4 md:gap-6 min-w-0">
                      <span className="text-xs font-semibold tabular-nums text-ink-subtle w-6 shrink-0">
                        {num}
                      </span>
                      <Icon className={`h-5 w-5 shrink-0 transition-colors ${isOpen ? 'text-brand-blue' : 'text-ink-muted group-hover:text-brand-blue'}`} />
                      <span className="font-display text-base sm:text-lg md:text-xl font-semibold text-ink leading-snug">
                        {service.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs font-medium text-ink-muted">
                        {isOpen ? 'Ascunde' : 'Vezi ce include'}
                      </span>
                      <span className={`w-8 h-8 rounded-editorial border flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-ink border-ink text-white'
                          : 'border-paper-line text-ink group-hover:border-ink'
                      }`}>
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </div>
                  </button>

                  <div hidden={!isOpen} className="pb-7 pt-1 pl-12 md:pl-[76px] pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      <p className="md:col-span-7 text-sm md:text-[15px] text-ink-muted leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="md:col-span-5 space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Complete A–Z Packages — Dark Cinema Inset Band */}
        <Reveal className="mt-20 md:mt-24 bg-cinema text-white rounded-frame p-6 sm:p-10 lg:p-12 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <p className="eyebrow-dark mb-3 flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-brand-amber" />
                  <span>Pachete complete A–Z</span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-[-0.025em] text-white mb-4">
                  Nu ai materiale filmate? Noi creăm tot videoclipul
                </h3>
                <p className="text-[#B4BAC6] text-sm md:text-base leading-relaxed mb-6">
                  Pe lângă editare, pachetele complete includ tot ce e nevoie ca să ai un videoclip gata de publicat, fără să filmezi sau să scrii nimic.
                </p>
              </div>

              <div className="space-y-6">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-editorial border border-white/10 bg-cinema-elevated">
                  <img
                    src="/workspace-visionedit.webp"
                    alt="VisionEdit — Studio editare video profesional"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Link
                  to="/pricing/"
                  onClick={(e) => handleSectionLink(e, 'pricing')}
                  className="inline-flex items-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold px-6 py-3 rounded-editorial text-sm transition-colors"
                >
                  <span>Vezi pachetele complete și prețurile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {completeServices.map((service, i) => {
                const Icon = service.icon;
                const isOpen = openCompleteIndex === i;
                return (
                  <div key={service.title}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenCompleteIndex(isOpen ? null : i)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-xs tabular-nums text-[#7C8496] w-6 shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <Icon className="h-5 w-5 text-brand-amber shrink-0" />
                        <span className="font-display text-lg font-semibold text-white group-hover:text-brand-blue transition-colors">
                          {service.title}
                        </span>
                      </div>
                      <span className="w-8 h-8 rounded-editorial border border-white/15 flex items-center justify-center text-white shrink-0">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    <div hidden={!isOpen} className="pb-6 pl-10 pr-2 space-y-4">
                      <p className="text-sm text-[#C5CAD4] leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-1.5">
                        {service.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-sm text-white/90">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-amber mt-2 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Compact horizontal process overview */}
        <Reveal className="mt-16 md:mt-20 pt-10 border-t border-paper-line">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h3 className="font-display text-2xl font-bold text-ink">
              Procesul nostru de lucru:
            </h3>
            <p className="text-sm md:text-base text-ink-muted max-w-md">
              Fiecare proiect urmează un proces structurat pentru a asigura calitatea și satisfacția clientului.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {miniProcess.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="border-t-2 border-ink/15 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-2xl font-bold tabular-nums text-brand-blue">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-ink-muted" />
                  </div>
                  <h4 className="font-display text-base font-bold text-ink mb-1">{item.title}</h4>
                  <p className="text-sm text-ink-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Bottom CTA */}
        <Reveal className="mt-16 md:mt-20 bg-paper-card border border-paper-line rounded-frame p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
              Vrei conținut care aduce rezultate?
            </h3>
            <p className="text-sm md:text-base text-ink-muted leading-relaxed">
              Alege din serviciile noastre profesionale și vezi cum videoclipurile tale devin virale și aduc rezultate reale pentru afacerea ta.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/pricing/"
              onClick={(e) => handleSectionLink(e, 'pricing')}
              className="inline-flex items-center justify-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold px-6 py-3.5 rounded-editorial text-sm md:text-[15px] transition-colors"
            >
              <span>Vezi Prețurile</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact/"
              onClick={(e) => handleSectionLink(e, 'contact')}
              className="inline-flex items-center justify-center bg-transparent hover:bg-ink hover:text-white text-ink border border-ink/25 font-semibold px-6 py-3.5 rounded-editorial text-sm md:text-[15px] transition-colors"
            >
              Contactează-ne!
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
