import { MapPin, ArrowRight, Mail } from 'lucide-react';

const CONTACT_EMAIL = 'localrankpro.info@gmail.com';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button onClick={() => handleNav('#home')} className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-glow">
                <MapPin className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-extrabold text-xl text-white">
                Local<span className="text-primary-400">Rank</span> Pro
              </span>
            </button>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs mb-5">
              Your dedicated Google Business growth partner. We help local businesses rank higher, earn more trust, and win more customers.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary-600 group-hover:border-primary-500 transition-all">
                <Mail className="w-4 h-4 text-primary-400 group-hover:text-white transition-colors" />
              </span>
              {CONTACT_EMAIL}
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">Explore</h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <h4 className="font-display font-bold text-base text-white mb-1.5">
              Ready to grow on Google?
            </h4>
            <p className="text-sm text-white/50 mb-4 leading-relaxed">
              Get a free audit of your Google Business Profile — no strings attached.
            </p>
            <button
              onClick={() => handleNav('#contact')}
              className="group inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 active:scale-95"
            >
              Get Free Audit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10 text-xs text-white/30">
          <p>&copy; 2026 LocalRank Pro. All rights reserved.</p>
          <p>Built for local businesses who want to grow on Google.</p>
        </div>
      </div>
    </footer>
  );
}
