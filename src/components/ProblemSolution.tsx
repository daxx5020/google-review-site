import { useEffect, useRef } from 'react';
import { X, Check, AlertCircle, TrendingUp } from 'lucide-react';

const problems = [
  { text: 'Unanswered reviews sitting for months' },
  { text: 'Customers see silence and choose competitors' },
  { text: 'Negative reviews damage reputation with no response' },
  { text: 'Google ranks you lower than active profiles' },
  { text: 'Potential customers lost every single day' },
];

const solutions = [
  { text: 'Every review replied to within 24 hours' },
  { text: 'Customers see you care about their experience' },
  { text: 'Negative reviews handled professionally and empathetically' },
  { text: 'Google profile looks active and trustworthy' },
  { text: 'More customers choosing you over competitors' },
];

export default function ProblemSolution() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = sectionRef.current?.querySelectorAll('.ps-item');
          items?.forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('opacity-100', 'translate-x-0');
              item.classList.remove('opacity-0');
            }, i * 70);
          });
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            The Reality Check
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-dark leading-tight mb-4">
            Stop Losing Customers to Competitors
          </h2>
          <p className="text-dark-600 leading-relaxed">
            Most local businesses are invisible on Google. We change that — turning your profile into a lead-generating machine.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Problems */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-7 border border-red-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-dark">Without Review Management</h3>
                <p className="text-xs text-dark-600">What happens when reviews go unanswered</p>
              </div>
            </div>
            <div className="space-y-3">
              {problems.map((p, i) => (
                <div
                  key={i}
                  className="ps-item opacity-0 transition-all duration-500 flex items-start gap-3 bg-white/70 rounded-xl p-3.5 border border-red-100"
                >
                  <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-2.5 h-2.5 text-red-500" strokeWidth={3} />
                  </div>
                  <p className="text-sm text-dark-700 leading-snug">{p.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-7 border border-primary-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-dark">With LocalRank Pro</h3>
                <p className="text-xs text-dark-600">What we deliver for your business</p>
              </div>
            </div>
            <div className="space-y-3">
              {solutions.map((s, i) => (
                <div
                  key={i}
                  className="ps-item opacity-0 transition-all duration-500 flex items-start gap-3 bg-white/70 rounded-xl p-3.5 border border-primary-100 hover:border-primary-300 hover:shadow-glass transition-colors"
                >
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-primary-600" strokeWidth={3} />
                  </div>
                  <p className="text-sm text-dark-700 leading-snug font-medium">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
