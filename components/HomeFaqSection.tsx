'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';
import { HOMEPAGE_FAQS } from '@/lib/seo-data';

export default function HomeFaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOMEPAGE_FAQS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="homepage-faq-section"
      aria-labelledby="homepage-faq-heading"
      className="bg-slate-50 py-16 sm:py-20 px-4 sm:px-8 border-t border-slate-200"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Heading Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-800 text-[11px] font-bold uppercase tracking-[0.22em] font-mono px-3 py-1 rounded-full border border-amber-200/80">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Answers for Nepal Manufacturers</span>
          </span>
          <h2
            id="homepage-faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight"
          >
            Frequently Asked Questions: Food Factory Setup &amp; Ingredients in Nepal
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
            Direct, practical answers on food flavours suppliers, turnkey factory setup, grain milling machinery, and DFTQC compliance across Nepal&apos;s major industrial corridors.
          </p>
        </div>

        {/* Accessible Expandable Accordion */}
        <div className="space-y-3">
          {HOMEPAGE_FAQS.map((faq, index) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;

            return (
              <div
                key={faq.id}
                className={`bg-white border rounded-xl transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-amber-500 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    <span className="flex items-start gap-3">
                      <span className="text-xs font-mono font-bold text-amber-600 shrink-0 mt-0.5">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 pt-1 pl-12 sm:pl-14 text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Conversion Strip */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-start gap-4 text-center md:text-left flex-col md:flex-row items-center md:items-start">
            <div className="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-slate-900">
                Planning a new food factory, grain mill, or custom flavour trial?
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Speak directly with Techsol International&apos;s engineers and food technologists from Biratnagar-5 serving all 6 Nepal industrial corridors.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              View Services
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              <span>Request Quote / Samples</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
