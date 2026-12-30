import { MessageSquare, FileText, Scissors, CheckCircle } from 'lucide-react';
import Reveal from '../hooks/Reveal';

const Process = ({ asH1 = false }: { asH1?: boolean }) => {
  const TitleTag = asH1 ? 'h1' : 'h2';

  const steps = [
    {
      num: '01',
      icon: MessageSquare,
      title: 'Consultare',
      description: 'Discutăm viziunea ta, obiectivele și cerințele pentru a înțelege nevoile proiectului.',
      details: ['Briefing proiect', 'Planificare timeline', 'Discuție buget'],
    },
    {
      num: '02',
      icon: FileText,
      title: 'Planificare',
      description: 'Creăm un plan detaliat al proiectului cu storyboard, timeline și livrabile.',
      details: ['Creare storyboard', 'Alocare resurse', 'Stabilire milestone-uri'],
    },
    {
      num: '03',
      icon: Scissors,
      title: 'Producție',
      description: 'Editare profesională, color grading și post-producție pentru proiectul tău.',
      details: ['Editare video', 'Corecție culori', 'Îmbunătățire audio'],
    },
    {
      num: '04',
      icon: CheckCircle,
      title: 'Livrare',
      description: 'Revizie finală, modificări și livrarea proiectului video finalizat.',
      details: ['Revizie calitate', 'Feedback client', 'Livrare finală'],
    },
  ];

  return (
    <section id="process" className="bg-paper text-ink py-20 md:py-28 border-t border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-paper-line">
          <div className="lg:col-span-7">
            <p className="eyebrow-light mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-brand-blue" />
              <span>Proces Creativ</span>
            </p>
            <TitleTag className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-ink">
              Procesul nostru
            </TitleTag>
          </div>
          <p className="lg:col-span-5 text-sm md:text-base text-ink-muted leading-relaxed">
            De la conceptul inițial la livrarea finală, urmăm un proces dovedit care asigură rezultate de calitate și satisfacția clientului de fiecare dată.
          </p>
        </Reveal>

        {/* Clean 4-column architectural sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:divide-x divide-paper-line border-b border-paper-line">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.num}
                className="group py-10 md:px-7 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-paper-line last:border-b-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-4xl font-bold tabular-nums text-ink/20 group-hover:text-brand-blue transition-colors">
                      {step.num}
                    </span>
                    <Icon className="h-5 w-5 text-brand-blue" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-5 border-t border-paper-line">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-amber shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
