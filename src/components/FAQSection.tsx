import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_LIST } from '../data/mockData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-14 sm:py-20 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-wide shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#FF4F4F]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Direct answers on curriculum structure, NMC CBME alignment, free showcase access, and track registration.
          </p>
          <div className="mx-auto h-1 w-20 bg-gradient-to-r from-[#FF4F4F] via-[#F59E0B] via-[#0284C7] to-[#10B981] rounded-full mt-3" />
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_LIST.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border bg-white overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? 'border-rose-200 border-l-4 border-l-[#FF4F4F] shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-2xs'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors min-h-[44px]"
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm sm:text-base font-bold pr-2 transition-colors ${isOpen ? 'text-[#FF4F4F]' : 'text-slate-900'}`}>
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen 
                      ? 'rotate-180 bg-rose-50 text-[#FF4F4F] border border-rose-200' 
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5 bg-white animate-in fade-in slide-in-from-top-1 duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
