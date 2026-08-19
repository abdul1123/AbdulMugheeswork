import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQS } from '../data/neonData';

interface FaqSectionProps {
  onOpenQuoteModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenQuoteModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-slate-800/80">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-pink-400" />
          Got Questions?
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Frequently Asked Questions
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Everything you need to know about our custom neon signs, Melbourne manufacturing, shipping & warranty.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full p-5 text-left font-bold text-sm sm:text-base text-white hover:text-pink-300 flex items-center justify-between gap-4 transition-colors"
                id={`faq-btn-${index}`}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-pink-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3 animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still need help? */}
      <div className="mt-8 text-center bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <h4 className="font-bold text-white text-base mb-1">Have a question not listed here?</h4>
        <p className="text-xs text-slate-400 mb-4">Our Melbourne customer support team is available Mon–Sat 8am–7pm AEST.</p>
        <button
          onClick={onOpenQuoteModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-pink-300 font-bold text-xs uppercase tracking-wider transition-all border border-slate-700"
        >
          <MessageCircle className="w-4 h-4 text-pink-400" />
          Chat with Melbourne Team
        </button>
      </div>
    </section>
  );
};
