import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, CreditCard, HelpCircle } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is root canal treatment really painless at Srikanth Dental Hospital?',
      a: 'Yes! We use single-sitting rotary Endodontics combined with computer-controlled local anesthesia. The procedure is virtually painless, and patients can resume normal activity immediately.'
    },
    {
      q: 'How long do dental implants last?',
      a: 'Dental implants placed at Srikanth Dental Hospital are made of bio-compatible titanium and ceramic crowns. With routine brushing and flossing, implants can last 25+ years to a lifetime.'
    },
    {
      q: 'Do you accept health insurance and cashless payments?',
      a: 'We support all major health & corporate dental insurance claims, Credit/Debit cards, UPI payments (Google Pay, PhonePe, Paytm), and zero-percent interest EMI payment options for major treatments.'
    },
    {
      q: 'Are clear aligners suitable for all age groups?',
      a: 'Yes! Clear aligners work effectively for teenagers and adults to correct teeth gaps, crowding, and bite alignment without traditional metal braces.'
    },
    {
      q: 'What COVID / Hygiene safety precautions are followed in the clinic?',
      a: 'We follow Class-B 6-step autoclave sterilization, disposable barriers for every patient, UV room disinfections, and air purifiers throughout the facility.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Patient Guide
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Find instant answers to common questions about dental procedures, pricing, insurance claims, and clinic protocols.
        </p>
      </div>

      {/* Accordions */}
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all"
          >
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full p-5 text-left font-bold text-sm text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50 transition-colors"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-hospital-600 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
            </button>

            {openIdx === idx && (
              <div className="p-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 animate-fadeIn">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Insurance & Payment Modes */}
      <div className="bg-hospital-950 text-white rounded-3xl p-8 border-t-4 border-gold-500 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-gold-400" />
          <span>Insurance & Flexible Payment Options</span>
        </h3>
        <p className="text-xs text-slate-300">
          We want quality dental care to be accessible. Choose from multiple payment modes or opt for monthly zero-interest EMI plans.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
          <div className="bg-hospital-900 p-3 rounded-xl border border-hospital-800 text-center font-bold text-gold-300">
            UPI / GPay / PhonePe
          </div>
          <div className="bg-hospital-900 p-3 rounded-xl border border-hospital-800 text-center font-bold text-gold-300">
            Credit & Debit Cards
          </div>
          <div className="bg-hospital-900 p-3 rounded-xl border border-hospital-800 text-center font-bold text-gold-300">
            0% Interest EMI
          </div>
          <div className="bg-hospital-900 p-3 rounded-xl border border-hospital-800 text-center font-bold text-gold-300">
            Corporate Insurance
          </div>
        </div>
      </div>
    </div>
  );
};
