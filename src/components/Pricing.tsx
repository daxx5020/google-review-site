import { useEffect, useRef } from 'react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    tagline: 'Cafes and restaurants just getting started',
    price: 80,
    description: 'Perfect for businesses with an existing Google profile who want reviews managed professionally.',
    features: [
      'Google Business Profile Audit (one time)',
      'Reply to all existing unanswered reviews (backlog cleared in week 1)',
      'Reply to every new review within 24 hours',
      'Monthly performance report',
      'Direct WhatsApp communication',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
    badge: null,
  },
  {
    name: 'Growth',
    tagline: 'Businesses serious about Google reputation',
    price: 120,
    description: 'Everything in Starter plus active profile management to improve your visibility over time.',
    features: [
      'Everything in Starter',
      'Weekly Google Business Post (keeps profile active)',
      'Profile photo management and suggestions',
      'Q&A section management',
      'Priority 12hr reply turnaround',
      'Bi-weekly check-in message',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Premium',
    tagline: 'Multi-location businesses',
    price: 200,
    description: 'Full management for businesses with up to 3 locations or high review volume.',
    features: [
      'Everything in Growth',
      'Up to 3 locations managed',
      'Competitor review monitoring',
      'Monthly strategy call (30 mins)',
      'Dedicated account management',
    ],
    cta: 'Contact Us',
    highlighted: false,
    badge: null,
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.querySelectorAll('.price-card').forEach((el, i) => {
            setTimeout(() => {
              el.classList.add('opacity-100', 'translate-y-0');
              el.classList.remove('opacity-0', 'translate-y-8');
            }, i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Simple Pricing
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-dark leading-tight mb-4">
            Simple Pricing.{' '}
            <span className="text-primary-600">No Surprises.</span>
          </h2>
          <p className="text-dark-600 leading-relaxed">
            Transparent, affordable pricing. No contracts. Cancel anytime.
          </p>
        </div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`price-card opacity-0 translate-y-8 transition-all duration-500 relative rounded-2xl overflow-hidden flex flex-col ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-primary-600 to-primary-700 text-white shadow-glow-lg scale-[1.02] border-2 border-primary-500'
                  : 'bg-white border border-primary-100 shadow-card hover:shadow-card-hover hover:-translate-y-1'
              }`}
            >
              {plan.badge && (
                <div className="absolute top-5 right-5">
                  <span className="flex items-center gap-1 bg-white text-primary-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-glass">
                    <Star className="w-3 h-3 fill-primary-600" />
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className={`p-7 flex-1 ${plan.highlighted ? '' : ''}`}>
                <h3 className={`font-display font-bold text-xl mb-1 ${plan.highlighted ? 'text-white' : 'text-dark'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-5 ${plan.highlighted ? 'text-white/70' : 'text-dark-600'}`}>
                  {plan.tagline}
                </p>

                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-sm font-medium ${plan.highlighted ? 'text-white/70' : 'text-dark-600'}`}>$</span>
                  <span className={`text-4xl font-display font-extrabold ${plan.highlighted ? 'text-white' : 'text-dark'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlighted ? 'text-white/60' : 'text-dark-600'}`}>/month</span>
                </div>
                <p className={`text-xs mb-6 leading-relaxed ${plan.highlighted ? 'text-white/60' : 'text-dark-600'}`}>
                  {plan.description}
                </p>

                <div className="space-y-2.5 mb-7">
                  {plan.features.map((feature, fi) => (
                    <div key={fi} className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        plan.highlighted ? 'bg-white/20' : 'bg-primary-100'
                      }`}>
                        <Check className={`w-2.5 h-2.5 ${plan.highlighted ? 'text-white' : 'text-primary-600'}`} strokeWidth={3} />
                      </div>
                      <span className={`text-sm ${plan.highlighted ? 'text-white/85' : 'text-dark-700'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-7 pb-7">
                <button
                  onClick={() => handleNav('#contact')}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 active:scale-95 ${
                    plan.highlighted
                      ? 'bg-white text-primary-600 hover:bg-primary-50 shadow-lg hover:shadow-glow'
                      : 'bg-primary-600 text-white hover:bg-primary-700 shadow-glass hover:shadow-glow'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-dark-600 mt-8">
          All plans include a free 2-week trial. No credit card required to start.
        </p>
      </div>
    </section>
  );
}
