import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const COOKIE_CONSENT_KEY = 'visionedit_cookie_consent';
const COOKIE_CONSENT_DATE_KEY = 'visionedit_cookie_consent_date';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    clarity: (...args: unknown[]) => void;
    enableClarity: () => void;
    disableClarity: () => void;
    _clarityEnabled: boolean;
  }
}

function enableGoogleAnalytics() {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
  }
}

function disableGoogleAnalytics() {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  }
}

function enableAllAnalytics() {
  enableGoogleAnalytics();
  if (typeof window.enableClarity === 'function') window.enableClarity();
  if (typeof window.clarity === 'function') window.clarity('consent', true);
}

function disableAllAnalytics() {
  disableGoogleAnalytics();
  if (typeof window.disableClarity === 'function') window.disableClarity();
  if (typeof window.clarity === 'function') window.clarity('consent', false);
}

// Animația care atrage atenția (rotire + pulsare luminoasă) și apariția bannerului
const BANNER_STYLES = `
  @keyframes cookieSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes cookieGlow {
    0%, 100% { box-shadow: 0 0 6px 2px rgba(245,158,11,0.3); }
    50%      { box-shadow: 0 0 18px 6px rgba(245,158,11,0.8); }
  }
  @keyframes cookieSlideUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cookieFade { from { opacity: 0; } to { opacity: 1; } }
  .cookie-banner-anim { animation: cookieSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .cookie-overlay-anim { animation: cookieFade 0.4s ease both; }
  .cookie-icon-anim { animation: cookieSpin 1.8s ease-in-out 2, cookieGlow 1.2s ease-in-out 3; }
  @media (prefers-reduced-motion: reduce) {
    .cookie-banner-anim, .cookie-overlay-anim, .cookie-icon-anim { animation: none; }
  }
`;

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
    const isPrivacyPage = cleanPath === '/privacy';

    if (isPrivacyPage) {
      setVisible(false);
    } else if (!consent) {
      setVisible(true);
    } else {
      setVisible(false);
      if (consent === 'accepted') enableAllAnalytics();
      else disableAllAnalytics();
    }
  }, [location.pathname]);

  // Blochează scroll-ul cât timp bannerul este afișat
  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    localStorage.setItem(COOKIE_CONSENT_DATE_KEY, new Date().toISOString());
    enableAllAnalytics();
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
    localStorage.setItem(COOKIE_CONSENT_DATE_KEY, new Date().toISOString());
    disableAllAnalytics();
    setVisible(false);
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/privacy/');
  };

  if (!visible) return null;

  return (
    <>
      <style>{BANNER_STYLES}</style>

      {/* Fundal blurat care blochează pagina până la alegere */}
      <div className="fixed inset-0 z-[99998]" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', transform: 'translateZ(0)' }}
        />
        <div className="absolute inset-0 bg-black/55 cookie-overlay-anim" />
      </div>

      {/* Bannerul, centrat pe ecran */}
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 pointer-events-none">
        <aside
          aria-label="Preferințe cookies"
          className="cookie-banner-anim pointer-events-auto w-full max-w-[420px] sm:max-w-[540px] max-h-full overflow-y-auto bg-cinema-elevated border border-white/15 text-white shadow-2xl rounded-frame p-6 sm:p-9 text-center"
        >
          <span className="cookie-icon-anim inline-flex rounded-full p-3 bg-brand-amber/10 border border-brand-amber/30">
            <Shield className="h-7 w-7 text-brand-amber" />
          </span>
          <h2 className="font-display text-[22px] sm:text-2xl font-bold text-white mt-4 mb-2.5">
            Confidențialitate &amp; Cookies
          </h2>
          <p className="text-[#C5CAD4] text-[15px] sm:text-base leading-relaxed">
            Folosim cookie-uri esențiale și, cu acordul tău, cookie-uri de analiză (Google Analytics și Microsoft Clarity).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 mt-3 text-sm">
            <button
              type="button"
              onClick={handlePrivacyClick}
              className="text-white/90 hover:text-white underline underline-offset-2 py-1"
            >
              Politica de confidențialitate
            </button>
            <span className="text-white/40">·</span>
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              aria-expanded={showDetails}
              className="inline-flex items-center gap-1 text-white/90 hover:text-white underline underline-offset-2 py-1"
            >
              <span>{showDetails ? 'Ascunde detalii' : 'Detalii'}</span>
              {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-2.5 mt-5">
            <button
              type="button"
              onClick={handleDecline}
              className="sm:flex-1 bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium py-3.5 px-5 rounded-editorial text-[15px] transition-colors"
            >
              Doar esențiale
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="sm:flex-1 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold py-3.5 px-5 rounded-editorial text-[15px] transition-colors"
            >
              Accept toate
            </button>
          </div>

          {showDetails && (
            <div className="mt-5 text-left bg-cinema border border-white/10 rounded-editorial p-4 space-y-3 text-[13px] leading-relaxed text-[#B4BAC6]">
              <div>
                <p className="text-white font-medium mb-0.5">Cookie-uri strict necesare — Mereu active</p>
                <p>Necesare pentru funcționarea de bază a site-ului. Nu pot fi dezactivate.</p>
              </div>
              <div>
                <p className="text-white font-medium mb-0.5">Cookie-uri de analiză — Google Analytics</p>
                <p>Cookie-urile _ga și _ga_* colectează date anonime despre vizitatori (pagini vizitate, durata sesiunii, sursa traficului). Durata: 2 ani. Operator: Google LLC.</p>
              </div>
              <div>
                <p className="text-white font-medium mb-0.5">Cookie-uri de comportament — Microsoft Clarity</p>
                <p>Cookie-urile _clsk și _clck înregistrează sesiunile anonime (heatmaps, înregistrări) pentru optimizarea experienței utilizatorilor. Durata: 1 an. Operator: Microsoft Corporation.</p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </>
  );
};

export default CookieBanner;
