import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Star, Eye, Users, MapPin, ArrowUp } from 'lucide-react';

interface MetricProps {
  end: number;
  suffix: string;
  prefix?: string;
}

function Counter({ end, suffix, prefix = '' }: MetricProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const startTime = performance.now();
          const animate = (t: number) => {
            const elapsed = t - startTime;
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
  }, [end]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

const metrics = [
  {
    icon: TrendingUp,
    label: 'Ranking Growth',
    value: 127,
    suffix: '%',
    sub: 'Average improvement',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    icon: Star,
    label: 'Reviews Generated',
    value: 5000,
    suffix: '+',
    sub: 'Authentic reviews managed',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
  },
  {
    icon: Eye,
    label: 'Visibility Increase',
    value: 3,
    suffix: 'X',
    sub: 'Local search impressions',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Users,
    label: 'New Customers',
    value: 40,
    suffix: '%',
    sub: 'More inbound calls',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10',
  },
];

const keywords = [
  { keyword: 'Best Restaurant Near Me', position: 1, change: +5 },
  { keyword: 'Hair Salon Downtown', position: 2, change: +8 },
  { keyword: 'Dental Clinic Reviews', position: 1, change: +12 },
  { keyword: 'Gym Membership Near Me', position: 3, change: +4 },
  { keyword: 'Hotel Best Rated', position: 2, change: +7 },
];

export default function Results() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.querySelectorAll('.reveal-item').forEach((el, i) => {
            setTimeout(() => {
              el.classList.add('opacity-100', 'translate-y-0');
              el.classList.remove('opacity-0', 'translate-y-6');
            }, i * 100);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="results" className="py-20 lg:py-28 bg-dark relative overflow-hidden" ref={sectionRef}>
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary-900 text-primary-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase border border-primary-700">
            Proven Results
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-4">
            Real Growth You Can{' '}
            <span className="text-primary-400">Measure</span>
          </h2>
          <p className="text-dark-600 text-white/60 leading-relaxed">
            Every metric tracked, every improvement documented. Transparent results that speak for themselves.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="reveal-item opacity-0 translate-y-6 transition-all duration-500 bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 hover:border-primary-500/40 hover:bg-white/8 transition-all duration-300 group"
            >
              <div className={`w-10 h-10 rounded-xl ${m.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <m.icon className={`w-5 h-5 ${m.color}`} />
              </div>
              <p className={`text-3xl font-display font-extrabold ${m.color} mb-1`}>
                <Counter end={m.value} suffix={m.suffix} />
              </p>
              <p className="text-sm font-semibold text-white mb-1">{m.label}</p>
              <p className="text-xs text-white/50">{m.sub}</p>
            </div>
          ))}
        </div>

        {/* Keyword ranking table */}
        <div className="reveal-item opacity-0 translate-y-6 transition-all duration-500 bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-5 border-b border-white/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary-600/20 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Local Keyword Rankings</p>
              <p className="text-xs text-white/40">Sample client performance</p>
            </div>
          </div>
          <div className="divide-y divide-white/5">
            {keywords.map((kw, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5 hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/40 font-mono w-5">{i + 1}</span>
                  <p className="text-sm text-white/80">{kw.keyword}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-bold ${kw.position === 1 ? 'text-amber-400' : kw.position === 2 ? 'text-sky-400' : 'text-white/60'}`}>
                    #{kw.position}
                  </span>
                  <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
                    <ArrowUp className="w-3 h-3" />
                    {kw.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
