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

/**
 * Cărticel GDPR ne-blocant, ancorat în colțul din stânga-jos (nu bară pe toată lățimea).
 * Stânga-jos e aleasă deliberat: opusă butonului WhatsApp (dreapta-jos) și departe de zona
 * în care majoritatea extensiilor de browser (VPN, traducere, adnotare) își injectează
 * iconițele flotante — de obicei tot în dreapta-jos. Pe mobil stă deasupra barei fixe de
 * contact (Sună / Începe proiectul). Vizitatorul vede imediat Hero-ul și videoclipul;
 * consimțământul rămâne complet conform.
 */
const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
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

  // Starea restrânsă (implicită): un singur rând compact, acțiune imediată posibilă.
  // Amprenta e minimă ca să nu poată acoperi mai mult de o linie de conținut din spate.
  if (!expanded) {
    return (
      <aside
        aria-label="Preferințe cookies"
        className="fixed z-[60] left-4 right-4 bottom-36 sm:right-auto sm:left-6 sm:w-auto lg:bottom-6 bg-cinema-elevated border border-white/15 text-white shadow-2xl rounded-frame px-3.5 py-2.5 flex items-center gap-2.5 flex-wrap sm:flex-nowrap"
      >
        <Shield className="h-3.5 w-3.5 text-brand-amber shrink-0" />
        <p className="text-[#C5CAD4] text-xs whitespace-nowrap">Folosim cookie-uri.</p>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="text-white/90 hover:text-white underline underline-offset-2 text-xs whitespace-nowrap"
        >
          Setări
        </button>
        <div className="flex items-center gap-2 ml-auto sm:ml-1">
          <button
            type="button"
            onClick={handleDecline}
            className="bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium py-1.5 px-3 rounded-editorial text-xs whitespace-nowrap transition-colors"
          >
            Doar esențiale
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="bg-brand-btn hover:bg-brand-blueHover text-white font-semibold py-1.5 px-3 rounded-editorial text-xs whitespace-nowrap transition-colors"
          >
            Accept toate
          </button>
        </div>
      </aside>
    );
  }

  // Starea extinsă: doar la cerere (click pe „Setări”), cu toate detaliile legale.
  return (
    <aside
      aria-label="Preferințe cookies"
      className="fixed z-[60] left-4 right-4 bottom-36 sm:right-auto sm:left-6 sm:w-[380px] lg:bottom-6 bg-cinema-elevated border border-white/15 text-white shadow-2xl rounded-frame max-h-[70vh] overflow-y-auto"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-2.5 min-w-0">
          <Shield className="h-4 w-4 text-brand-amber shrink-0 mt-0.5" />
          <p className="text-[#C5CAD4] text-xs leading-snug">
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

        <div className="flex items-center gap-2 mt-3.5">
          <button
            type="button"
            onClick={handleDecline}
            className="flex-1 bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium py-2 px-4 rounded-editorial text-xs whitespace-nowrap transition-colors"
          >
            Doar esențiale
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold py-2 px-4 rounded-editorial text-xs whitespace-nowrap transition-colors"
          >
            Accept toate
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="mt-2.5 text-[#8A90A0] hover:text-white text-[11px] underline underline-offset-2"
        >
          Înapoi
        </button>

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
  );
};

export default CookieBanner;
