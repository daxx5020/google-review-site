import { useEffect, useRef } from 'react';
import { ArrowRight, Play, Star, TrendingUp, MessageSquare, BarChart3, Shield, ChevronUp, Clock, XCircle } from 'lucide-react';

function AnimatedDashboard() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 via-primary-500/10 to-transparent rounded-3xl blur-3xl" />

      {/* Main card */}
      <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl shadow-glow-lg border border-primary-100 p-6 animate-float">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs font-medium text-dark-600 uppercase tracking-wide">Google Business</p>
            <p className="text-lg font-display font-bold text-dark">Review Dashboard</p>
          </div>
          <div className="flex items-center gap-1 bg-green-50 text-green-600 text-xs font-semibold px-2.5 py-1 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Live
          </div>
        </div>

        {/* Rating row */}
        <div className="flex items-center gap-3 mb-4 bg-primary-50 rounded-xl p-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-xs text-dark-600">Google Rating</p>
              <span className="text-xs font-semibold text-green-600">+0.8 this month</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xl font-bold text-dark">4.9</span>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gradient-to-br from-blue-50 to-primary-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-primary-600" />
              <p className="text-xs text-dark-600">Replies Sent</p>
            </div>
            <p className="text-xl font-bold text-dark">47</p>
            <p className="text-xs text-green-600 font-medium">All within 24hrs</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-primary-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="w-3.5 h-3.5 text-primary-600" />
              <p className="text-xs text-dark-600">Response Rate</p>
            </div>
            <p className="text-xl font-bold text-dark">100%</p>
            <p className="text-xs text-green-600 font-medium">Every review replied</p>
          </div>
        </div>

        {/* Chart bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-dark">Review Activity</p>
            <span className="text-xs text-primary-600 font-medium">Last 6 months</span>
          </div>
          <div className="flex items-end gap-1.5 h-14">
            {[25, 40, 35, 55, 70, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-primary-600 to-primary-400 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {['Jan','Feb','Mar','Apr','May','Jun'].map(m => (
              <span key={m} className="text-[10px] text-dark-600">{m}</span>
            ))}
          </div>
        </div>

        {/* Review reply */}
        <div className="flex items-start gap-2 bg-white rounded-xl p-3 border border-primary-100 shadow-card">
          <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center shrink-0 mt-0.5">
            <MessageSquare className="w-3 h-3 text-primary-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-dark">Review Replied</p>
            <p className="text-xs text-dark-600 leading-relaxed mt-0.5">"Thank you for your kind words! We look forward to serving you again."</p>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -top-3 -right-3 bg-white rounded-xl shadow-glass border border-primary-100 px-3 py-2 flex items-center gap-1.5 animate-float-delayed">
        <Clock className="w-3.5 h-3.5 text-green-500" />
        <span className="text-xs font-bold text-dark">24hr Reply</span>
      </div>
      <div className="absolute -bottom-3 -left-3 bg-white rounded-xl shadow-glass border border-primary-100 px-3 py-2 flex items-center gap-1.5 animate-bounce-slow">
        <Shield className="w-3.5 h-3.5 text-primary-500" />
        <span className="text-xs font-bold text-dark">100% Human Written</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = heroRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-white via-primary-50 to-white"
    >
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-primary-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Pill badge */}
            <div className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-100 inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              Google Review Management Specialist
            </div>

            {/* Headline */}
            <h1 className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-200 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-dark leading-[1.1] tracking-tight mb-6">
              Turn Your{' '}
              <span className="relative">
                <span className="text-primary-600">Google Reviews</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 8C50 4 150 2 298 6" stroke="#BFDBFE" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>{' '}
              Into Your{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                Biggest Sales Tool
              </span>
            </h1>

            {/* Subheadline */}
            <p className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-300 text-lg text-dark-600 leading-relaxed mb-8 max-w-lg">
              We help local cafes and restaurants reply to every Google review professionally — building trust, improving reputation, and bringing more customers through your door.
            </p>

            {/* CTA buttons */}
            <div className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-400 flex flex-col sm:flex-row gap-3 mb-10">
              <button
                onClick={() => handleNav('#contact')}
                className="group flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 active:scale-95"
              >
                Get Free Audit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => handleNav('#how-it-works')}
                className="group flex items-center justify-center gap-2 bg-white hover:bg-primary-50 border border-primary-200 text-dark font-semibold px-7 py-3.5 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                  <Play className="w-3.5 h-3.5 text-primary-600 fill-primary-600 ml-0.5" />
                </div>
                See How It Works
              </button>
            </div>

            {/* Trust badges */}
            <div className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-500 flex flex-wrap gap-4">
              {[
                { icon: Clock, text: '24hr Review Reply Guarantee' },
                { icon: XCircle, text: 'No Contract, Cancel Anytime' },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 bg-white/80 backdrop-blur border border-primary-100 rounded-xl px-3 py-2 shadow-card"
                >
                  <badge.icon className="w-4 h-4 text-primary-600" />
                  <span className="text-xs font-semibold text-dark-700">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-300 flex justify-center lg:justify-end">
            <AnimatedDashboard />
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C360 0 1080 60 1440 30V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
