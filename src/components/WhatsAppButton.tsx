import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { track } from '../lib/analytics';

/**
 * Buton WhatsApp discret, fără sunete automate și fără animații agresive.
 * Poziționat mereu deasupra secțiunilor și footer-ului (z-50).
 */
const WhatsAppButton = () => {
  const [open, setOpen] = useState(false);

  const handleWhatsAppClick = () => {
    const phoneNumber = '40767082106';
    const message = encodeURIComponent(
      'Salut! Aș dori informații despre serviciile de editare video și cum am putea începe colaborarea.'
    );
    track('click_whatsapp', { location: 'floating_button' });
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-[76px] lg:bottom-2.5 right-4 lg:right-6 z-[55] lg:z-[65] flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-[272px] bg-cinema-elevated border border-white/15 rounded-frame shadow-2xl p-4 text-white">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <p className="font-display font-semibold text-sm leading-tight">VisionEdit România</p>
              <p className="text-[11px] text-[#9DA4B2] mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Luni - Vineri, 9:00 - 18:00
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Închide"
              className="p-1 text-[#9DA4B2] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs text-[#C5CAD4] leading-relaxed mb-3.5 bg-cinema border border-white/10 rounded-editorial p-3">
            Salut! Ai întrebări despre serviciile noastre de editare video? Scrie-ne, îți răspundem rapid!
          </p>

          <button
            type="button"
            onClick={handleWhatsAppClick}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1DAA52] hover:bg-[#178E44] text-white text-sm font-semibold py-2.5 rounded-editorial transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Scrie-ne pe WhatsApp</span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Contactează-ne pe WhatsApp"
        aria-expanded={open}
        title="Scrie-ne pe WhatsApp"
        className="w-12 h-12 rounded-full bg-[#1DAA52] hover:bg-[#178E44] text-white shadow-lg border border-white/15 flex items-center justify-center transition-colors"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.085" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default WhatsAppButton;
