'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight, HelpCircle, Sparkles, Clock } from 'lucide-react';
import RequestQuoteModal from '@/components/RequestQuoteModal';
import type { ArticleFaq, SeoArticle } from '@/lib/articles-data';

interface ArticleCtaAndFaqProps {
  articleTitle: string;
  faqs: ArticleFaq[];
  relatedServiceAnchor: string;
  relatedServiceTitle: string;
  relatedProductHref: string;
  relatedProductLabel: string;
  relatedArticles: SeoArticle[];
}

export default function ArticleCtaAndFaq({
  articleTitle,
  faqs,
  relatedServiceAnchor,
  relatedServiceTitle,
  relatedProductHref,
  relatedProductLabel,
  relatedArticles,
}: ArticleCtaAndFaqProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <div className="space-y-12 pt-8">
      {/* Mini FAQ Accordion */}
      {faqs && faqs.length > 0 && (
        <section className="border-t border-slate-200 pt-10 space-y-5">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-amber-600">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Quick Answers</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-xl overflow-hidden transition-colors ${
                    isOpen ? 'border-amber-500 bg-amber-50/30' : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-700 leading-relaxed border-t border-slate-200/70">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* High-Conversion Internal Link & CTA Box */}
      <section className="bg-slate-900 text-white rounded-2xl p-7 sm:p-9 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight">
              Turn This Guide Into Action With Techsol International
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Speak directly with our Biratnagar-5 engineering and food science desk for turnkey layouts, multi-TPH grain milling machinery, or custom wholesale flavour sample kits across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="min-h-[46px] bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Request a Quote / Request Custom Samples</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            href={relatedServiceAnchor}
            className="min-h-[46px] bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors inline-flex items-center gap-1.5"
          >
            <span>Service: {relatedServiceTitle}</span>
          </Link>
          <Link
            href={relatedProductHref}
            className="min-h-[46px] bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors inline-flex items-center gap-1.5"
          >
            <span>{relatedProductLabel}</span>
          </Link>
        </div>
      </section>

      {/* Related Industrial Guides */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-slate-200 pt-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
            Related Industrial Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                href={`/blogs/${rel.id}`}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-amber-500 transition-colors flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-slate-500">
                    <span className="font-bold text-amber-700">{rel.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {rel.read_time}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug group-hover:text-amber-600 transition-colors">
                    {rel.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <RequestQuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        itemName={articleTitle}
        itemType="service"
      />
    </div>
  );
}
