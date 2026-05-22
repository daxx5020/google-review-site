import { ArrowRight } from 'lucide-react';

export default function Testimonials() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-gradient-to-b from-primary-50/40 to-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
          Early Access
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-dark leading-tight mb-5">
          Be One Of Our First{' '}
          <span className="text-primary-600">Featured Success Stories</span>
        </h2>
        <p className="text-dark-600 leading-relaxed mb-10 max-w-xl mx-auto">
          We are currently taking on our first clients in Australia and the UK. Every client gets personal attention, direct communication, and real results — documented and shared with their permission.
        </p>
        <button
          onClick={() => handleNav('#contact')}
          className="group inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 active:scale-95"
        >
          Claim Your Free 1-Week Trial
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
