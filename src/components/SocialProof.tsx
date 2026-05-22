import { useEffect, useRef, useState } from 'react';
import { Star, Clock, Users, PenTool, Gift, Award } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { icon: Clock, value: 24, suffix: 'hr', label: 'Reply turnaround on every review', color: 'text-primary-600' },
  { icon: Users, value: 22, suffix: '%', label: 'Customers skip businesses with no replies', color: 'text-red-500' },
  { icon: PenTool, value: 100, suffix: '%', label: 'Human written replies, never automated', color: 'text-green-500' },
  { icon: Gift, value: 1, suffix: ' Week', label: 'Free trial before you pay anything', color: 'text-amber-500' },
];

export default function SocialProof() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-primary-50 hover:border-primary-200 transition-all duration-300 text-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-primary-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className={`text-3xl font-display font-extrabold ${stat.color} mb-1`}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs text-dark-600 font-medium leading-snug">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Industry strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <p className="text-xs text-dark-600 font-semibold uppercase tracking-wider w-full text-center mb-2">Built for local businesses in</p>
          {['Cafes', 'Restaurants', 'Salons', 'Gyms', 'Clinics', 'Hotels', 'Retail Shops'].map((type) => (
            <div key={type} className="flex items-center gap-1.5 text-sm text-dark-600 font-medium">
              <Award className="w-3.5 h-3.5 text-primary-400" />
              {type}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
