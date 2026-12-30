import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Video, Phone, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Pagina nu a fost găsită | VisionEdit România';
  }, []);

  return (
    <div className="min-h-screen bg-cinema cinema-grid text-white flex items-center justify-center px-4">
      <div className="max-w-xl w-full border border-white/10 bg-cinema-elevated rounded-frame p-8 sm:p-12 text-center">
        <p className="font-display text-7xl sm:text-8xl font-bold tabular-nums tracking-[-0.04em] text-white/15 leading-none mb-4 select-none">
          404
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
          Ups! Pagina nu există
        </h1>
        <p className="text-[#9DA4B2] text-sm sm:text-base mb-8 leading-relaxed">
          Se pare că pagina pe care o cauți a fost mutată sau nu există.
          Dar serviciile noastre de editare video sunt la un click distanță!
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center gap-2 bg-brand-btn hover:bg-brand-blueHover text-white font-semibold px-5 py-3 rounded-editorial text-sm transition-colors"
          >
            <Home className="h-4 w-4" />
            Pagina Principală
          </button>
          <button
            type="button"
            onClick={() => navigate('/pricing/')}
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-medium px-5 py-3 rounded-editorial text-sm border border-white/20 transition-colors"
          >
            <Video className="h-4 w-4 text-brand-amber" />
            Vezi Prețuri
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact/')}
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-medium px-5 py-3 rounded-editorial text-sm border border-white/20 transition-colors"
          >
            <Phone className="h-4 w-4" />
            Contact
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-8 inline-flex items-center gap-2 text-[#8E95A5] hover:text-white transition-colors text-xs"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Înapoi la pagina anterioară
        </button>
      </div>
    </div>
  );
};

export default NotFound;
