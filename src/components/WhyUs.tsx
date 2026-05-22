import { useEffect, useRef } from 'react';
import { Zap, Target, MessageSquare, BarChart3, DollarSign, Headphones as HeadphonesIcon, PenTool, XCircle } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast Response',
    description: 'Same-day review replies and profile updates. We act swiftly so you never miss a customer interaction.',
    size: 'normal',
    gradient: 'from-amber-400/10 to-orange-400/5',
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-50',
  },
  {
    icon: Target,
    title: 'Personalized Strategy',
    description: 'No cookie-cutter plans. Every strategy is built around your specific business, market, and goals.',
    size: 'wide',
    gradient: 'from-primary-400/10 to-blue-400/5',
    iconColor: 'text-primary-600',
    iconBg: 'bg-primary-50',
  },
  {
    icon: MessageSquare,
    title: 'Professional Review Handling',
    description: 'Every review — positive or negative — handled with professionalism that reflects your brand values.',
    size: 'normal',
    gradient: 'from-blue-400/10 to-primary-400/5',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
  },
  {
    icon: BarChart3,
    title: 'Transparent Reporting',
    description: 'Monthly reports with real numbers. You always know exactly what we did and what results it produced.',
    size: 'wide',
    gradient: 'from-primary-400/10 to-sky-400/5',
    iconColor: 'text-primary-600',
    iconBg: 'bg-primary-50',
  },
  {
    icon: DollarSign,
    title: 'Affordable Plans',
    description: 'Premium service shouldn\'t cost a fortune. Our tiered plans make professional management accessible for any business size.',
    size: 'normal',
    gradient: 'from-emerald-400/10 to-green-400/5',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Support',
    description: 'A real person on your account — not a chatbot. We\'re here when you need us.',
    size: 'normal',
    gradient: 'from-primary-400/10 to-blue-400/5',
    iconColor: 'text-primary-600',
    iconBg: 'bg-primary-50',
  },
  {
    icon: PenTool,
    title: 'Human Written',
    description: 'Every reply is written personally. Never automated, never copy-paste.',
    size: 'normal',
    gradient: 'from-purple-400/10 to-pink-400/5',
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50',
  },
  {
    icon: XCircle,
    title: 'No Contract',
    description: 'Cancel anytime. Zero risk, zero commitment.',
    size: 'normal',
    gradient: 'from-red-400/10 to-orange-400/5',
    iconColor: 'text-red-600',
    iconBg: 'bg-red-50',
  },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.querySelectorAll('.bento-card').forEach((el, i) => {
            setTimeout(() => {
              el.classList.add('opacity-100', 'scale-100');
              el.classList.remove('opacity-0', 'scale-95');
            }, i * 80);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-gradient-to-b from-white to-primary-50/40" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Why Choose Us
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-dark leading-tight mb-4">
            The Partner Local Businesses{' '}
            <span className="text-primary-600">Actually Need</span>
          </h2>
          <p className="text-dark-600 leading-relaxed">
            We combine expert knowledge, genuine care, and proven methods to deliver results you can actually see.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className={`bento-card opacity-0 scale-95 transition-all duration-400 group relative rounded-2xl p-6 border border-primary-50 hover:border-primary-200 shadow-card hover:shadow-card-hover overflow-hidden bg-gradient-to-br ${f.gradient} bg-white cursor-default ${
                f.size === 'wide' ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="absolute inset-0 bg-white/60 group-hover:bg-white/40 transition-colors duration-300" />
              <div className="relative">
                <div className={`w-11 h-11 rounded-xl ${f.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className={`w-5 h-5 ${f.iconColor}`} strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-base text-dark mb-2">{f.title}</h3>
                <p className="text-sm text-dark-600 leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
