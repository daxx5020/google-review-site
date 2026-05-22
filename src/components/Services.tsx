import { useEffect, useRef } from 'react';
import { MessageSquare, Settings, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: 'Review Reply Management',
    description: 'We reply to every Google review within 24 hours — positive, negative, or neutral. Professional, personalised responses that show customers you care.',
    gradient: 'from-primary-500 to-blue-600',
  },
  {
    icon: Settings,
    title: 'Google Business Profile Audit',
    description: 'We check your entire Google Business Profile — hours, description, categories, photos, and missing information — and fix everything that could be hurting your visibility.',
    gradient: 'from-blue-500 to-primary-600',
  },
  {
    icon: BarChart3,
    title: 'Monthly Performance Report',
    description: 'Every month you receive a clear report showing how many reviews were replied to, your rating change, and what customers are saying most. Simple numbers, no fluff.',
    gradient: 'from-sky-500 to-primary-600',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = sectionRef.current?.querySelectorAll('.service-card');
            cards?.forEach((card, i) => {
              setTimeout(() => {
                card.classList.add('opacity-100', 'translate-y-0');
                card.classList.remove('opacity-0', 'translate-y-8');
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-white via-primary-50/30 to-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Our Services
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-dark leading-tight mb-4">
            Simple, Focused Services That{' '}
            <span className="text-primary-600">Actually Move The Needle</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            No bloated packages. Just the things that directly improve your Google reputation and bring more customers in.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {services.map((service, i) => (
            <div
              key={i}
              className="service-card opacity-0 translate-y-8 transition-all duration-500 group relative bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-primary-50 hover:border-primary-200 cursor-default overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 via-primary-50/40 to-primary-100/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              <div className="relative">
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-glass group-hover:scale-110 group-hover:shadow-glow transition-all duration-300`}>
                  <service.icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>

                <h3 className="font-display font-bold text-base text-dark mb-2 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-dark-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
