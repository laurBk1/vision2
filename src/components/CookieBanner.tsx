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

// Animația care atrage atenția (rotire + pulsare luminoasă), apariția bannerului și trigger-ul subtil la scroll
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
    0%, 100% { transform: translateX(0); }
    20%      { transform: translateX(-5px); }
    45%      { transform: translateX(5px); }
    70%      { transform: translateX(-3px); }
    88%      { transform: translateX(2px); }
  }
  .cookie-banner-anim { animation: cookieSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .cookie-overlay-anim { animation: cookieFade 0.4s ease both; }
  .cookie-icon-anim { animation: cookieSpin 1.8s ease-in-out 2, cookieGlow 1.2s ease-in-out 3; }

  .cookie-nudge-card {
    animation: cookieNudge 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    border-color: rgba(248, 113, 113, 0.65) !important;
    box-shadow:
      0 0 0 1px rgba(248, 113, 113, 0.35),
      0 0 26px -4px rgba(239, 68, 68, 0.45),
      0 25px 50px -12px rgba(0, 0, 0, 0.75) !important;
  }

  @media (prefers-reduced-motion: reduce) {
    .cookie-banner-anim, .cookie-overlay-anim, .cookie-icon-anim, .cookie-nudge-card { animation: none; }
  }
`;

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [scrollAlert, setScrollAlert] = useState(false);
  const [nudgeKey, setNudgeKey] = useState(0);

  const alertTimeoutRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<number>(0);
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
    if (now - lastTriggerRef.current > 240) {
      lastTriggerRef.current = now;
      setNudgeKey((k) => k + 1);
    }
    setScrollAlert(true);

    if (alertTimeoutRef.current !== null) {
      window.clearTimeout(alertTimeoutRef.current);
    }
    alertTimeoutRef.current = window.setTimeout(() => {
      setScrollAlert(false);
      alertTimeoutRef.current = null;
    }, 650);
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
        <aside
          key={scrollAlert ? `nudge-${nudgeKey}` : 'idle'}
          aria-label="Preferințe cookies"
          className={`cookie-banner-anim ${scrollAlert ? 'cookie-nudge-card' : ''} pointer-events-auto w-full max-w-[420px] sm:w-[440px] sm:max-w-[460px] bg-cinema-elevated border border-white/15 text-white shadow-2xl rounded-frame max-h-[85vh] overflow-y-auto transition-colors duration-200`}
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
    </>
  );
};

export default CookieBanner;