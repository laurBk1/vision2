import { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqSections } from './faqData';

const copyProtectionStyle = `
  .no-copy {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }
`;

// Păstrat intenționat la cererea proprietarului pentru protecția conținutului FAQ
const useCopyProtection = () => {
  useEffect(() => {
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      if (e.clipboardData) e.clipboardData.setData('text/plain', '');
    };
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('a')) e.preventDefault();
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ['c', 'a', 'u'].includes(e.key)) {
        e.preventDefault();
      }
    };
    document.addEventListener('copy', handleCopy);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
};

const FAQ = () => {
  useCopyProtection();
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({ '0-0': true });

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: copyProtectionStyle }} />
      <section className="no-copy pt-[124px] md:pt-[144px] pb-24 bg-paper text-ink min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-paper-line mb-12">
            <div className="lg:col-span-6">
              <p className="eyebrow-light mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-brand-blue" />
                <span>Întrebări frecvente</span>
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-ink">
                Întrebări Frecvente
              </h1>
            </div>
            <p className="lg:col-span-6 text-sm md:text-base text-ink-muted leading-relaxed">
              Găsiți aici răspunsuri la cele mai frecvente întrebări despre serviciile noastre de editare video,
              tarife, termene de livrare și procesul de colaborare cu VisionEdit SRL.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Index */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[108px] space-y-6">
              <div className="border-l-2 border-brand-blue pl-5 py-1">
                <h2 className="font-display text-xl font-bold text-ink mb-2">
                  Cum vă putem sprijini?
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed mb-3">
                  La VisionEdit, transparența și comunicarea clară sunt standarde ale fiecărei colaborări.
                  Indiferent că este primul dumneavoastră proiect video sau că vizați un parteneriat de lungă durată
                  pentru promovarea afacerii, suntem disponibili să răspundem oricărei întrebări anterior demarării colaborării.
                </p>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Dacă nu identificați răspunsul căutat în secțiunile de mai jos, nu ezitați să ne contactați
                  direct pe WhatsApp sau prin formularul de contact — răspundem în maximum 24 de ore.
                </p>
              </div>

              <nav aria-label="Categorii FAQ" className="hidden lg:block divide-y divide-paper-line border-y border-paper-line">
                {faqSections.map((section, idx) => (
                  <a
                    key={section.title}
                    href={`#faq-cat-${idx}`}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-ink-muted hover:text-brand-blue transition-colors"
                  >
                    <span>{section.title}</span>
                    <span className="text-xs tabular-nums text-ink-subtle">0{idx + 1}</span>
                  </a>
                ))}
              </nav>
            </aside>

            {/* Right Accordion Ledger */}
            <div className="lg:col-span-8 space-y-12">
              {faqSections.map((section, sectionIndex) => {
                const Icon = section.icon;
                return (
                  <div key={section.title} id={`faq-cat-${sectionIndex}`} className="scroll-mt-28">
                    <div className="flex items-center gap-3 pb-3 border-b border-ink">
                      <Icon className="h-4 w-4 text-brand-blue shrink-0" />
                      <h2 className="font-display text-lg md:text-xl font-bold text-ink">
                        {section.title}
                      </h2>
                    </div>

                    <div className="divide-y divide-paper-line border-b border-paper-line">
                      {section.faqs.map((faq, faqIndex) => {
                        const key = `${sectionIndex}-${faqIndex}`;
                        const isOpen = !!openItems[key];
                        return (
                          <div key={key}>
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleItem(key)}
                              className="w-full py-5 flex items-start justify-between gap-4 text-left group"
                            >
                              <span className="font-display text-base font-semibold text-ink group-hover:text-brand-blue transition-colors leading-snug pr-2">
                                {faq.q}
                              </span>
                              <span className="mt-0.5 text-ink-muted shrink-0">
                                {isOpen ? <Minus className="h-4 w-4 text-brand-blue" /> : <Plus className="h-4 w-4" />}
                              </span>
                            </button>
                            <div hidden={!isOpen} className="pb-5 pr-8 space-y-2">
                              {faq.a.split('\n').map((line, lineIndex) => (
                                <p
                                  key={lineIndex}
                                  className={`text-sm md:text-[15px] text-ink-muted leading-relaxed ${
                                    line.startsWith('•') ? 'ml-4' : ''
                                  } ${line === '' ? 'h-1.5' : ''}`}
                                >
                                  {line}
                                </p>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* CTA Bottom */}
              <div className="bg-cinema text-white rounded-frame p-8 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                    Nu ați identificat răspunsul căutat?
                  </h2>
                  <p className="text-sm text-[#B4BAC6]">
                    Contactați-ne direct și vă răspundem în maximum 24 de ore. Suntem disponibili Luni – Vineri, 09:00 – 18:00.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <a
                    href="https://wa.me/40767082106"
                    className="inline-flex items-center justify-center px-5 py-3 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold rounded-editorial text-sm transition-colors"
                  >
                    Scrieți-ne pe WhatsApp
                  </a>
                  <a
                    href="mailto:contact@visionedit.ro"
                    className="inline-flex items-center justify-center px-5 py-3 border border-white/25 hover:bg-white/10 text-white font-medium rounded-editorial text-sm transition-colors"
                  >
                    Trimiteți Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
