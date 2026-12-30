import { useState, useEffect, useRef, useCallback } from 'react';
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

// Animația scutului, apariția bannerului și feedback-ul subtil pe margine la încercarea de scroll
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
  @keyframes cookieNudge {
    0%   { transform: translateX(0); }
    18%  { transform: translateX(-4px); }
    42%  { transform: translateX(4px); }
    68%  { transform: translateX(-2px); }
    86%  { transform: translateX(1px); }
    100% { transform: translateX(0); }
  }

  .cookie-banner-anim { animation: cookieSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .cookie-overlay-anim { animation: cookieFade 0.4s ease both; }
  .cookie-icon-anim { animation: cookieSpin 1.8s ease-in-out 2, cookieGlow 1.2s ease-in-out 3; }

  .cookie-card {
    border-color: rgba(255, 255, 255, 0.15);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
    transition:
      border-color 0.6s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cookie-card--alert {
    border-color: rgba(248, 113, 113, 0.55);
    box-shadow:
      0 0 0 1px rgba(248, 113, 113, 0.28),
      0 0 28px -6px rgba(239, 68, 68, 0.38),
      0 25px 50px -12px rgba(0, 0, 0, 0.72);
    transition:
      border-color 0.16s ease-out,
      box-shadow 0.18s ease-out;
  }

  .cookie-nudge-run {
    animation: cookieNudge 0.56s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @media (prefers-reduced-motion: reduce) {
    .cookie-banner-anim, .cookie-overlay-anim, .cookie-icon-anim, .cookie-nudge-run { animation: none; }
    .cookie-card, .cookie-card--alert { transition: none; }
  }
`;

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [scrollAlert, setScrollAlert] = useState(false);
  const [nudgeActive, setNudgeActive] = useState(false);

  const alertTimeoutRef = useRef<number | null>(null);
  const nudgeTimeoutRef = useRef<number | null>(null);
  const lastNudgeRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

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

  const triggerScrollAlert = useCallback(() => {
    const now = Date.now();
    setScrollAlert(true);

    if (now - lastNudgeRef.current > 750) {
      lastNudgeRef.current = now;
      setNudgeActive(false);
      window.requestAnimationFrame(() => {
        setNudgeActive(true);
      });
      if (nudgeTimeoutRef.current !== null) {
        window.clearTimeout(nudgeTimeoutRef.current);
      }
      nudgeTimeoutRef.current = window.setTimeout(() => {
        setNudgeActive(false);
        nudgeTimeoutRef.current = null;
      }, 600);
    }

    if (alertTimeoutRef.current !== null) {
      window.clearTimeout(alertTimeoutRef.current);
    }
    alertTimeoutRef.current = window.setTimeout(() => {
      setScrollAlert(false);
      alertTimeoutRef.current = null;
    }, 520);
  }, []);

  // Blochează scroll-ul cât timp bannerul este afișat și declanșează avertizarea subtilă la încercarea de scroll
  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onWheel = () => triggerScrollAlert();

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      const startY = touchStartYRef.current;
      const currentY = e.touches[0]?.clientY;
      if (startY !== null && typeof currentY === 'number' && Math.abs(currentY - startY) > 10) {
        triggerScrollAlert();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
      if (scrollKeys.includes(e.key)) {
        triggerScrollAlert();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
      if (alertTimeoutRef.current !== null) {
        window.clearTimeout(alertTimeoutRef.current);
        alertTimeoutRef.current = null;
      }
      if (nudgeTimeoutRef.current !== null) {
        window.clearTimeout(nudgeTimeoutRef.current);
        nudgeTimeoutRef.current = null;
      }
    };
  }, [visible, triggerScrollAlert]);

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
        <div className="absolute inset-0 bg-black/60 cookie-overlay-anim" />
      </div>

      <div className="fixed inset-x-0 bottom-4 sm:bottom-6 z-[99999] flex justify-center px-3 sm:px-6 pointer-events-none">
        <div className="cookie-banner-anim pointer-events-auto w-full max-w-[420px] sm:w-[440px] sm:max-w-[460px]">
          <aside
            aria-label="Preferințe cookies"
            className={`cookie-card ${scrollAlert ? 'cookie-card--alert' : ''} ${nudgeActive ? 'cookie-nudge-run' : ''} w-full bg-cinema-elevated border text-white rounded-frame max-h-[85vh] overflow-y-auto`}
          >
            <div className="p-4 sm:p-6">
              <div className="flex items-start gap-3 min-w-0">
                <span className="cookie-icon-anim shrink-0 inline-flex rounded-full p-0.5">
                  <Shield className="h-[18px] w-[18px] sm:h-5 sm:w-5 text-brand-amber" />
                </span>
                <p className="text-[#C5CAD4] text-[13px] sm:text-[13.5px] leading-snug">
                  <strong className="text-white font-semibold">Confidențialitate &amp; Cookies:</strong>{' '}
                  Folosim cookie-uri esențiale și, cu acordul tău, cookie-uri de analiză (Google Analytics și Microsoft Clarity).{' '}
                  <button
                    type="button"
                    onClick={handlePrivacyClick}
                    className="text-white/90 hover:text-white underline underline-offset-2"
                  >
                    Politica de confidențialitate
                  </button>
                  {' · '}
                  <button
                    type="button"
                    onClick={() => setShowDetails((v) => !v)}
                    className="inline-flex items-center gap-0.5 text-white/90 hover:text-white underline underline-offset-2"
                  >
                    <span>{showDetails ? 'Ascunde detalii' : 'Detalii'}</span>
                    {showDetails ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                </p>
              </div>

              <div className="flex items-center gap-2.5 mt-4">
                <button
                  type="button"
                  onClick={handleDecline}
                  className="flex-1 bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium py-2.5 px-4 rounded-editorial text-[13px] whitespace-nowrap transition-colors"
                >
                  Doar esențiale
                </button>
                <button
                  type="button"
                  onClick={handleAccept}
                  className="flex-1 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold py-2.5 px-4 rounded-editorial text-[13px] whitespace-nowrap transition-colors"
                >
                  Accept toate
                </button>
              </div>

              {showDetails && (
                <div className="mt-3.5 bg-cinema border border-white/10 rounded-editorial p-3.5 space-y-3 text-xs text-[#B4BAC6]">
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
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default CookieBanner;