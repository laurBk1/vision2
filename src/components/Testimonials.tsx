import { Star } from 'lucide-react';
import Reveal from '../hooks/Reveal';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Andrei Popescu',
      role: 'Director Marketing',
      company: 'TechFlow Solutions',
      content: 'VisionEdit a transformat videoclipul de lansare al produsului nostru dincolo de așteptări. Atenția la detalii și viziunea creativă au dat viață poveștii brandului nostru în mod frumos.',
      rating: 5,
      image: '/testimonial-1.webp',
    },
    {
      name: 'Ana Petrescu',
      role: 'Fotografă',
      company: 'Studio Creative',
      content: 'Serviciile sunt adaptate perfect nevoilor noastre și comunicarea a fost impecabilă. Recomand cu încredere pentru profesionalism și rezultate de calitate.',
      rating: 5,
      image: '/testimonial-2.webp',
    },
    {
      name: 'Mihai Dumitrescu',
      role: 'Antreprenor',
      company: 'Beauty Studio',
      content: 'Echipa oferă un serviciu profesional care aduce valoare reală pentru orice tip de proiect video. Colaborarea a fost ușoară și rezultatele au depășit așteptările.',
      rating: 5,
      image: '/testimonial-3.webp',
    },
  ];

  return (
    <section className="bg-cinema cinema-grid text-white py-20 md:py-28 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-white/10">
          <div className="lg:col-span-6">
            <p className="eyebrow-dark mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-brand-amber" />
              <span>De ce ne aleg clienții noștri?</span>
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-white">
              Ce spun clienții noștri
            </h2>
          </div>
          <p className="lg:col-span-6 text-sm md:text-base text-[#9DA4B2] leading-relaxed">
            Nu e vorba doar despre videoclipuri, ci despre experiențe și rezultate. Iată ce spun clienții VisionEdit despre colaborarea cu noi:
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-b border-white/10">
          {testimonials.map((testimonial) => (
            <Reveal
              key={testimonial.name}
              className="py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8"
            >
              <div>
                <div role="img" className="flex items-center gap-1 mb-6" aria-label={`${testimonial.rating} din 5 stele`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-brand-amber fill-brand-amber" />
                  ))}
                </div>
                <blockquote className="text-base md:text-[17px] text-[#E4E7EC] leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center gap-3.5 pt-6 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-full object-cover object-center border border-white/20 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display font-bold text-white text-sm leading-tight truncate">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[#9DA4B2] truncate mt-0.5">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
