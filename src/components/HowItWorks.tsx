import { useEffect, useRef } from 'react';
import { ClipboardList, UserPlus, MessageSquare, BarChart2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Free Profile Audit',
    description: 'We check your Google Business Profile and review history — identify gaps and show you exactly what needs improving.',
    color: 'from-sky-500 to-primary-600',
  },
  {
    number: '02',
    icon: UserPlus,
    title: 'You Add Us As Manager',
    description: 'You give us manager access to your Google Business Profile in 2 minutes. You can remove us anytime with one click.',
    color: 'from-primary-500 to-blue-600',
  },
  {
    number: '03',
    icon: MessageSquare,
    title: 'We Start Replying',
    description: 'We clear your full review backlog first (within 1 week), then reply to every new review within 24 hours. You see everything in real time.',
    color: 'from-blue-500 to-primary-600',
  },
  {
    number: '04',
    icon: BarChart2,
    title: 'Monthly Report',
    description: 'Every month we send you a clear summary of work done, reviews replied, and rating changes. You always know exactly what we did.',
    color: 'from-primary-600 to-sky-500',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = sectionRef.current?.querySelectorAll('.step-card');
          cards?.forEach((card, i) => {
            setTimeout(() => {
              card.classList.add('opacity-100', 'translate-y-0');
              card.classList.remove('opacity-0', 'translate-y-10');
            }, i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gradient-to-b from-primary-50/40 to-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            How It Works
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-dark leading-tight mb-4">
            Your Path to{' '}
            <span className="text-primary-600">Better Google Reputation</span>
          </h2>
          <p className="text-dark-600 leading-relaxed">
            A simple, transparent process. No technical knowledge needed from your side.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, i) => (
              <div
                key={i}
                className="step-card opacity-0 translate-y-10 transition-all duration-600 flex flex-col items-center text-center group"
              >
                {/* Number + Icon */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-glow group-hover:shadow-glow-lg group-hover:scale-105 transition-all duration-300 relative z-10`}>
                    <step.icon className="w-7 h-7 text-white" strokeWidth={1.8} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                    {step.number.slice(-1)}
                  </span>
                </div>

                {/* Content */}
                <div className="bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover border border-primary-50 hover:border-primary-200 transition-all duration-300 w-full flex-1 group-hover:-translate-y-1">
                  <p className="text-xs font-bold text-primary-500 uppercase tracking-widest mb-2">{step.number}</p>
                  <h3 className="font-display font-bold text-base text-dark mb-2 leading-snug">{step.title}</h3>
                  <p className="text-sm text-dark-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
