import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setVisible(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300 && !dismissed) setVisible(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  const handleCTA = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setDismissed(true);
    setVisible(false);
  };

  if (dismissed) return null;

  return (
    <>
      {/* Mobile sticky */}
      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/95 backdrop-blur border-t border-primary-100 shadow-glass transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={handleCTA}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-xl shadow-glow transition-all duration-300 text-sm"
          >
            Book Free Consultation
          </button>
          <button
            onClick={() => { setDismissed(true); setVisible(false); }}
            className="w-11 h-11 rounded-xl border border-primary-100 flex items-center justify-center text-dark-600 hover:bg-primary-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Desktop floating notification */}
      <div
        className={`hidden lg:flex fixed bottom-6 right-6 z-40 transition-all duration-500 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-white rounded-2xl shadow-glow-lg border border-primary-100 p-4 max-w-xs">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-primary-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-dark mb-0.5">Free Google Audit</p>
              <p className="text-xs text-dark-600 leading-relaxed">See how your business ranks and what's holding you back.</p>
              <button
                onClick={handleCTA}
                className="mt-2.5 w-full bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors duration-200"
              >
                Get My Free Audit
              </button>
            </div>
            <button
              onClick={() => { setDismissed(true); setVisible(false); }}
              className="shrink-0 w-6 h-6 rounded-lg bg-primary-50 hover:bg-primary-100 flex items-center justify-center transition-colors"
            >
              <X className="w-3 h-3 text-dark-600" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
