import { ArrowRight, ClipboardCheck, Gift } from 'lucide-react';

export default function FinalCTA() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary-600 via-primary-700 to-dark overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating dots */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/20 animate-float"
          style={{
            top: `${15 + (i * 11) % 70}%`,
            left: `${5 + (i * 13) % 90}%`,
            animationDelay: `${i * 0.7}s`,
            animationDuration: `${5 + (i % 3)}s`,
          }}
        />
      ))}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block bg-white/10 text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase border border-white/20">
          Ready to Grow?
        </span>

        <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-5 tracking-tight">
          Your Customers Are Leaving{' '}
          <span className="text-primary-300">Reviews Right Now</span>
        </h2>

        <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
          Every unanswered review is a missed opportunity to show you care. Let us handle it — so you can focus on running your business.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={() => handleNav('#contact')}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            <Gift className="w-4 h-4" />
            Start Your Free 1-Week Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => handleNav('#contact')}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white/40 hover:border-white/80 hover:bg-white/10 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
          >
            <ClipboardCheck className="w-4 h-4" />
            Get Free Audit
          </button>
        </div>

        {/* Mini trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-white/50 text-xs font-medium">
          <span>No credit card required</span>
          <span className="w-1 h-1 rounded-full bg-white/30" />
          <span>Free 1-week trial included</span>
          <span className="w-1 h-1 rounded-full bg-white/30" />
          <span>Cancel anytime</span>
        </div>
      </div>
    </section>
  );
}
