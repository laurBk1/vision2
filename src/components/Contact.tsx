import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Clock, ChevronDown, Check, Star, X, CheckCircle } from 'lucide-react';
import Reveal from '../hooks/Reveal';
import { track } from '../lib/analytics';

// Pune aici cheia primită pe email de la web3forms.com
const WEB3FORMS_KEY = '4aaa2d4d-150d-49ff-b23e-90b76fa2668d';

type Package = {
  id: string;
  name: string;
  category: string;
  price?: string;
  description?: string;
  popular?: boolean;
};

const Contact: React.FC<{ asH1?: boolean }> = ({ asH1 = false }) => {
  const TitleTag = asH1 ? 'h1' : 'h2';
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    website: '',
    pachet: '',
    message: '',
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showRemoteInfo, setShowRemoteInfo] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [gdprPulse, setGdprPulse] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem('contact_form_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData((prev) => parsed.formData || prev);
        setGdprAccepted(parsed.gdprAccepted || false);
        const scrollY = parsed.scrollY || 0;
        sessionStorage.removeItem('contact_form_data');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
          });
        });
      } catch {
        /* ignore */
      }
    }
  }, []);

  const navigateToPage = (path: string) => {
    sessionStorage.setItem(
      'contact_form_data',
      JSON.stringify({ formData, gdprAccepted, scrollY: window.scrollY })
    );
    navigate(path);
  };

  const packages: Package[] = [
    { id: 'none', name: '-- Nu am nevoie de pachet --', category: 'Altele' },
    {
      id: 'Start Smart',
      name: 'Start Smart',
      category: 'Editare cu materialele tale',
      price: '249 lei/video',
      description: '1-5 videoclipuri pe lună',
      popular: false,
    },
    {
      id: 'Creștere Accelerată',
      name: 'Creștere Accelerată',
      category: 'Editare cu materialele tale',
      price: '210 lei/video',
      description: '6-12 videoclipuri pe lună',
      popular: true,
    },
    {
      id: 'Vizibilitate Max',
      name: 'Vizibilitate Max',
      category: 'Editare cu materialele tale',
      price: '185 lei/video',
      description: '13+ videoclipuri pe lună',
      popular: false,
    },
    {
      id: 'Start Smart Complet',
      name: 'Start Smart Complet',
      category: 'Pachete Complete — Videoclipuri de la A la Z',
      price: '280-350 lei/video',
      description: '1-5 videoclipuri pe lună',
      popular: false,
    },
    {
      id: 'Creștere Accelerată Complet',
      name: 'Creștere Accelerată Complet',
      category: 'Pachete Complete — Videoclipuri de la A la Z',
      price: '255-315 lei/video',
      description: '6-12 videoclipuri pe lună',
      popular: true,
    },
    {
      id: 'Vizibilitate Max Complet',
      name: 'Vizibilitate Max Complet',
      category: 'Pachete Complete — Videoclipuri de la A la Z',
      price: '240-295 lei/video',
      description: '13+ videoclipuri pe lună',
      popular: false,
    },
  ];

  const groupedPackages: Record<string, Package[]> = packages.reduce((acc, pkg) => {
    if (!acc[pkg.category]) acc[pkg.category] = [];
    acc[pkg.category].push(pkg);
    return acc;
  }, {} as Record<string, Package[]>);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsDropdownOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePackageSelect = (packageId: string) => {
    setFormData((prev) => ({ ...prev, pachet: packageId }));
    setIsDropdownOpen(false);
  };

  const selectedPackage = packages.find((pkg) => pkg.id === formData.pachet);

  const [isSending, setIsSending] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;
    if (!gdprAccepted) {
      setGdprPulse(true);
      setTimeout(() => setGdprPulse(false), 900);
      return;
    }

    const selectedPkg = formData.pachet || 'none';
    const payload = new FormData(e.currentTarget);
    payload.set('pachet', selectedPkg);
    payload.set('access_key', WEB3FORMS_KEY);
    payload.set('subject', 'Cerere nouă de pe VisionEdit.ro');
    payload.set('from_name', 'VisionEdit.ro - Formular website');
    // Permite răspuns direct către persoana care a completat formularul.
    payload.set('replyto', formData.email.trim());

    setIsSending(true);
    setSubmitError(false);

    // Nu lăsăm butonul blocat minute întregi dacă serviciul nu răspunde.
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) {
        console.error('Web3Forms response:', res.status, data);
        throw new Error(data.message || 'Web3Forms nu a confirmat trimiterea.');
      }

      // Afișăm confirmarea numai după confirmarea explicită primită de la Web3Forms.
      track('generate_lead', { method: 'contact_form', package: selectedPkg });
      setShowConfirmation(true);
      setFormData({ name: '', phone: '', email: '', website: '', pachet: '', message: '' });
      setGdprAccepted(false);
    } catch (err) {
      console.error('Error submitting form:', err);
      setSubmitError(true);
      track('form_error', { method: 'contact_form' });
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 bg-white border border-paper-line rounded-editorial text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors';

  return (
    <section id="contact" className="bg-paper text-ink py-20 md:py-28 border-t border-paper-line">
      {/* Confirmation overlay */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4">
          <div className="bg-white rounded-frame border border-paper-line p-8 max-w-md w-full shadow-2xl relative text-center">
            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              className="absolute top-4 right-4 text-ink-muted hover:text-ink transition-colors"
              aria-label="Închide mesajul"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 mx-auto mb-5 flex items-center justify-center">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-bold text-ink mb-3">
              Mesaj trimis cu succes!
            </h3>
            <p className="text-sm text-ink-muted mb-6 leading-relaxed">
              Mulțumim pentru mesajul tău! Am primit cererea ta și îți vom răspunde în cel mai scurt timp posibil.
            </p>
            <div className="bg-paper rounded-editorial border border-paper-line p-4 mb-6 text-left">
              <h4 className="font-semibold text-ink text-sm mb-2">Ce urmează:</h4>
              <ul className="text-sm text-ink-muted space-y-1">
                <li>• Verificăm cererea ta în detaliu</li>
                <li>• Îți trimitem o ofertă personalizată</li>
                <li>• Stabilim detaliile colaborării</li>
                <li>• Începem proiectul tău video</li>
              </ul>
            </div>
            <p className="text-xs text-ink-muted mb-5">
              Pentru urgențe, ne poți contacta direct:{' '}
              <a href="tel:+40767082106" className="font-semibold text-brand-blue hover:underline tabular-nums">
                +40 767 082 106
              </a>
            </p>
            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              className="w-full bg-cinema hover:bg-brand-blue text-white font-semibold py-3 rounded-editorial text-sm transition-colors"
            >
              Perfect, Mulțumesc!
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-paper-line">
          <div className="lg:col-span-6">
            <p className="eyebrow-light mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-brand-blue" />
              <span>Hai să Colaborăm</span>
            </p>
            <TitleTag className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-[1.05] text-ink">
              Contactează-ne
            </TitleTag>
          </div>
          <div className="lg:col-span-6 space-y-1.5">
            <p className="text-base md:text-lg font-medium text-ink leading-relaxed">
              Ești gata să-ți transformi ideile în videoclipuri care atrag și convertesc?
            </p>
            <p className="text-sm md:text-base text-ink-muted leading-relaxed">
              Contactează-ne astăzi pentru servicii de editare video profesionale!
            </p>
          </div>
        </Reveal>

        {/* Main 2-column conversion desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-12">
          {/* LEFT — Direct contact ledger + Google Map + Why us */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div className="divide-y divide-paper-line border-b border-paper-line">
              <div className="pb-5 flex items-start gap-4">
                <Phone className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-1">
                    Sună-ne acum
                  </p>
                  <a
                    href="tel:+40767082106"
                    className="font-display text-xl font-bold text-ink hover:text-brand-blue transition-colors tabular-nums"
                  >
                    +40 767 082 106
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-1">
                    Trimite email
                  </p>
                  <a
                    href="mailto:contact@visionedit.ro"
                    className="font-display text-lg font-bold text-ink hover:text-brand-blue transition-colors break-all"
                  >
                    contact@visionedit.ro
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-1">
                    Locația noastră
                  </p>
                  <a
                    href="https://www.google.com/maps/place/București-Ilfov,+România"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg font-bold text-ink hover:text-brand-blue transition-colors"
                  >
                    București - Ilfov, România
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="h-5 w-5 text-brand-amber mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-1">
                    Timp de Răspuns
                  </p>
                  <p className="font-display text-lg font-bold text-ink">În 24 de ore</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Program: Luni - Vineri, 9:00 - 18:00
                  </p>
                </div>
              </div>
            </div>

            {/* Framed Google Map (păstrată pentru site-ul live București - Ilfov) */}
            <div className="rounded-frame overflow-hidden border border-paper-line bg-paper-card">
              <div className="px-4 py-3 border-b border-paper-line flex items-center justify-between gap-3">
                <span className="font-display font-semibold text-sm text-ink">Unde ne găsești?</span>
                <span className="text-xs text-ink-muted">București - Ilfov, România</span>
              </div>
              <iframe
                src="https://www.google.com/maps?q=București-Ilfov,+România&output=embed"
                width="100%"
                height="240"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Locația VisionEdit în București-Ilfov"
                className="block w-full"
              />
              <div className="px-4 py-3 border-t border-paper-line bg-paper">
                <button
                  type="button"
                  onClick={() => setShowRemoteInfo((v) => !v)}
                  aria-expanded={showRemoteInfo}
                  aria-controls="remote-info"
                  className="w-full flex items-center justify-between text-xs font-semibold text-ink hover:text-brand-blue transition-colors"
                >
                  <span>Cum lucrăm împreună?</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showRemoteInfo ? 'rotate-180' : ''}`} />
                </button>
                <p id="remote-info" hidden={!showRemoteInfo} className="mt-2.5 text-xs text-ink-muted leading-relaxed">
                  La VisionEdit oferim servicii profesionale de editare video pentru clienți din toată România, indiferent de locație. Lucrăm 100% remote, astfel încât să putem livra rapid și eficient, oriunde v-ați afla.
                </p>
              </div>
            </div>

            {/* Why choose us */}
            <div>
              <h3 className="font-display text-lg font-bold text-ink mb-3">
                De ce să alegi VisionEdit?
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink-muted">
                {[
                  'Calitate profesională garantată',
                  'Termene de livrare rapide',
                  'O revizie gratuită / video',
                  'Soluții personalizate',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* RIGHT — Architectural Form */}
          <Reveal className="lg:col-span-7 contact__form bg-paper-card border border-paper-line rounded-frame p-6 sm:p-8 md:p-10 h-fit">
            <div className="mb-8 pb-6 border-b border-paper-line">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
                Să începem colaborarea!
              </h3>
              <p className="text-sm text-ink-muted">
                Completează formularul și îți vom răspunde în cel mai scurt timp
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleFormSubmit}>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />

              {submitError && (
                <div role="alert" className="rounded-editorial border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  Nu am putut trimite mesajul. Te rugăm să încerci din nou sau să ne scrii direct la{' '}
                  <a href="mailto:contact@visionedit.ro" className="font-semibold underline">
                    contact@visionedit.ro
                  </a>{' '}
                  ori pe WhatsApp / telefon la{' '}
                  <a href="tel:+40767082106" className="font-semibold underline tabular-nums">
                    +40 767 082 106
                  </a>.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink mb-2">
                    Nume *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Numele tău complet"
                    autoComplete="name"
                    className={inputClass}
                    required
                    ref={nameInputRef}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+40 xxx xxx xxx"
                    autoComplete="tel"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@exemplu.ro"
                    autoComplete="email"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="website" className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink mb-2">
                    Website <span className="text-ink-subtle font-normal normal-case">(opțional)</span>
                  </label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="www.site-ul-tau.ro"
                    autoComplete="url"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Package selector */}
              <div>
                <div id="pachet-label" className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink mb-2">
                  Alege Pachetul *
                </div>
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    role="combobox"
                    aria-labelledby="pachet-label"
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="listbox"
                    onClick={() => setIsDropdownOpen((v) => !v)}
                    className="w-full px-4 py-3 bg-white border border-paper-line rounded-editorial text-sm text-left flex items-center justify-between hover:border-ink/40 focus:outline-none focus:border-brand-blue transition-colors"
                  >
                    <span className={selectedPackage ? 'text-ink font-medium' : 'text-ink-subtle'}>
                      {selectedPackage ? selectedPackage.name : 'Selectează un pachet...'}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-ink/15 rounded-editorial shadow-xl z-40 max-h-80 overflow-y-auto">
                      {Object.entries(groupedPackages).map(([category, categoryPackages]) => (
                        <div key={category}>
                          {category !== 'Altele' && (
                            <div className="px-4 py-2.5 bg-paper border-b border-paper-line sticky top-0 z-10 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                              {category}
                            </div>
                          )}
                          {categoryPackages.map((pkg) => (
                            <button
                              type="button"
                              key={pkg.id}
                              onClick={() => handlePackageSelect(pkg.id)}
                              className={`w-full px-4 py-3 text-left hover:bg-paper transition-colors border-b border-paper-line last:border-b-0 flex items-center justify-between gap-3 ${
                                formData.pachet === pkg.id ? 'bg-paper' : ''
                              }`}
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-sm text-ink">{pkg.name}</span>
                                  {pkg.popular && (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-brand-amberDark">
                                      <Star className="h-3 w-3 fill-brand-amber text-brand-amber" />
                                      Popular
                                    </span>
                                  )}
                                </div>
                                {(pkg.description || pkg.price) && (
                                  <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                                    {pkg.description} {pkg.price ? `· ${pkg.price}` : ''}
                                  </p>
                                )}
                              </div>
                              {formData.pachet === pkg.id && (
                                <Check className="h-4 w-4 text-brand-blue shrink-0" />
                              )}
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input type="hidden" name="pachet" value={formData.pachet} />
              </div>

              {selectedPackage && selectedPackage.id !== 'none' && (
                <div className="bg-paper border border-paper-line rounded-editorial px-4 py-3 flex items-center justify-between gap-3 text-sm">
                  <div>
                    <span className="text-xs uppercase tracking-[0.1em] text-ink-muted block">Pachet selectat</span>
                    <span className="font-semibold text-ink">{selectedPackage.name}</span>
                    {selectedPackage.description && (
                      <span className="text-ink-muted"> · {selectedPackage.description}</span>
                    )}
                  </div>
                  {selectedPackage.price && (
                    <span className="font-semibold text-brand-blueHover shrink-0 tabular-nums">{selectedPackage.price}</span>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.08em] text-ink mb-2">
                  Mesajul Tău *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Descrie-ne proiectul tău, obiectivele și orice detalii importante..."
                  rows={5}
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              {/* GDPR Checkbox */}
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setGdprAccepted((v) => !v)}
                  aria-label="Acceptă politica de confidențialitate și termenii și condițiile"
                  aria-checked={gdprAccepted}
                  role="checkbox"
                  className={`mt-0.5 w-5 h-5 rounded-editorial border flex items-center justify-center shrink-0 transition-colors ${
                    gdprAccepted
                      ? 'bg-brand-blue border-brand-blue text-white'
                      : gdprPulse
                      ? 'border-red-500 bg-red-50 ring-2 ring-red-200'
                      : 'border-ink/30 bg-white hover:border-brand-blue'
                  }`}
                >
                  {gdprAccepted && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </button>
                <p
                  onClick={() => setGdprAccepted((v) => !v)}
                  className={`text-xs sm:text-sm leading-relaxed cursor-pointer select-none ${
                    gdprPulse ? 'text-red-600 font-medium' : 'text-ink-muted'
                  }`}
                >
                  Am citit și sunt de acord cu{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateToPage('/privacy/');
                    }}
                    className="text-ink font-semibold underline underline-offset-2 hover:text-brand-blue"
                  >
                    Politica de confidențialitate &amp; GDPR
                  </button>{' '}
                  și cu{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateToPage('/terms/');
                    }}
                    className="text-ink font-semibold underline underline-offset-2 hover:text-brand-blue"
                  >
                    Termenii și Condițiile
                  </button>
                  . *
                </p>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-btn hover:bg-brand-blueHover disabled:opacity-60 text-white font-semibold py-4 rounded-editorial text-sm md:text-[15px] transition-colors"
              >
                <span>{isSending ? 'Se trimite...' : 'Trimite mesajul'}</span>
                <Send className="h-4 w-4" />
              </button>

              <p className="text-xs text-ink-muted text-center">
                * Câmpurile marcate sunt obligatorii. Îți vom răspunde în maxim 24 de ore.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
