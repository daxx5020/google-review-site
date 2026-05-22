import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const SUBMIT_ENDPOINT = 'https://artisanstech.com/wp-json/custom/v1/submit-form';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', business: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          business: form.business,
          goals: form.message,
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Form submission failed:', err);
      setError('Something went wrong while sending your request. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Get In Touch
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-dark mb-3">
            Start Your Free <span className="text-primary-600">Business Audit</span>
          </h2>
          <p className="text-dark-600">Fill in your details and we'll get back to you within 24 hours.</p>
        </div>

        {submitted ? (
          <div className="bg-primary-50 rounded-2xl p-10 text-center border border-primary-100">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="font-display font-bold text-xl text-dark mb-2">We've Got Your Request!</h3>
            <p className="text-dark-600">Our team will reach out within 24 hours with your free audit details.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card-hover border border-primary-100 p-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-dark-700 mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="John Smith"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-primary-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-primary-50/30 text-dark placeholder-dark-600/50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-dark-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="john@yourbusiness.com"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-primary-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-primary-50/30 text-dark placeholder-dark-600/50"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-dark-700 mb-1.5">Business Name & Type</label>
              <input
                type="text"
                required
                value={form.business}
                onChange={e => setForm({ ...form, business: e.target.value })}
                placeholder="e.g. Smith's Dental Clinic"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-primary-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-primary-50/30 text-dark placeholder-dark-600/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-dark-700 mb-1.5">Tell Us About Your Goals</label>
              <textarea
                rows={4}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="What are your main challenges with Google visibility? What results are you hoping to achieve?"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-primary-100 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-primary-50/30 text-dark placeholder-dark-600/50 resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-semibold py-3.5 rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 active:scale-98"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {loading ? 'Sending...' : 'Request My Free Audit'}
            </button>

            {error && (
              <p className="text-sm text-red-600 text-center" role="alert">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
