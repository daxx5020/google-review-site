import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'What happens during the free trial?',
    a: 'During the first week we clear your full review backlog, fix your Google Business Profile, and reply to any new reviews that come in. You see the work done before you pay anything.',
  },
  {
    q: 'Do you reply to reviews manually?',
    a: 'Yes — every reply is written by a real person, personalised to the specific review. We never use automated or copy-paste responses.',
  },
  {
    q: 'How do I give you access to my Google profile?',
    a: 'You add us as a Manager on Google Business Profile — it takes 2 minutes and we send you the exact steps. You can remove our access anytime with one click. We can only reply to reviews and add posts — we cannot change your address, phone, or any account settings.',
  },
  {
    q: 'How quickly do you reply to reviews?',
    a: 'Within 24 hours for Starter plan, within 12 hours for Growth and Premium plans. We check every profile daily.',
  },
  {
    q: 'Is there a contract or minimum commitment?',
    a: 'No contract, no minimum commitment. Cancel anytime. We earn your business every month by delivering real results.',
  },
  {
    q: 'Which countries do you work with?',
    a: 'We currently work with businesses in Australia and the UK. We are accepting a limited number of new clients.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-gradient-to-b from-primary-50/40 to-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            FAQ
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-dark leading-tight mb-4">
            Questions? We Have{' '}
            <span className="text-primary-600">Answers</span>
          </h2>
          <p className="text-dark-600 leading-relaxed">
            Everything you need to know before getting started.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-primary-50 shadow-card overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-primary-50/50 transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-semibold text-sm leading-snug ${open === i ? 'text-primary-600' : 'text-dark'}`}>
                  {faq.q}
                </span>
                <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  open === i ? 'bg-primary-600 text-white' : 'bg-primary-50 text-primary-600'
                }`}>
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  open === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 pb-5">
                  <div className="w-full h-px bg-primary-100 mb-4" />
                  <p className="text-sm text-dark-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
