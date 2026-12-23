'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Factory, Settings, ShieldCheck, FlaskConical } from 'lucide-react';
import RequestQuoteModal from '@/components/RequestQuoteModal';
import { CORE_SERVICES, type ServiceBlockItem } from '@/lib/seo-data';

const SERVICE_ICONS = [Factory, Settings, ShieldCheck, FlaskConical];

export default function ServicesClient() {
  const [services, setServices] = useState<ServiceBlockItem[]>(CORE_SERVICES);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    let mounted = true;
    async function syncServices() {
      try {
        const res = await fetch('/api/content?scope=services');
        if (res.ok) {
          const result = await res.json();
          if (mounted && result.success && Array.isArray(result.data) && result.data.length > 0) {
            const byId = new Map<string, any>();
            result.data.forEach((row: any) => {
              if (row?.id) byId.set(row.id, row);
            });
            setServices(
              CORE_SERVICES.map((base) => {
                const dbRow = byId.get(base.id);
                if (!dbRow) return base;
                const parsedDeliverables =
                  typeof dbRow.details === 'string' && dbRow.details.includes('\n')
                    ? dbRow.details
                        .split('\n')
                        .map((line: string) => line.replace(/^[-*•]\s*/, '').trim())
                        .filter(Boolean)
                    : base.deliverables;
                return {
                  ...base,
                  title: dbRow.title?.trim() || base.title,
                  description: dbRow.description?.trim() || base.description,
                  image: dbRow.image_url?.trim() || base.image,
                  deliverables: parsedDeliverables.length > 0 ? parsedDeliverables : base.deliverables,
                };
              })
            );
          }
        }
      } catch {
        // Retain clean defaults
      }
    }
    syncServices();
    return () => {
      mounted = false;
    };
  }, []);

  const handleRequestConsultation = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setQuoteOpen(true);
  };

  return (
    <div className="flex-1 bg-slate-50 py-10 sm:py-14 md:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Page Header (SSR H1 always visible) */}
        <div className="border-b border-slate-200 pb-8 space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
            Engineering, Plant Automation &amp; Flavour R&amp;D
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight uppercase">
            Turnkey Food Factory Setup, Grain Mill Engineering &amp; Flavour Support in Nepal
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            From DPR feasibility blueprints and DFTQC-compliant plant layouts to automated rice, flour, and dal mill erection plus on-site food technologist trials across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.
          </p>

          {/* Quick-Jump Anchor Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {services.map((srv, idx) => (
              <a
                key={srv.id}
                href={`#${srv.anchor}`}
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50 text-slate-800 hover:text-amber-700 border border-slate-200 hover:border-amber-400 rounded-lg text-xs font-bold transition-colors"
              >
                <span className="text-[10px] font-mono text-amber-600">0{idx + 1}</span>
                <span>{srv.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 4 Dedicated Scannable Service Blocks */}
        <div className="space-y-10 sm:space-y-12">
          {services.map((srv, index) => {
            const Icon = SERVICE_ICONS[index] ?? Factory;
            const isEven = index % 2 === 0;

            return (
              <section
                key={srv.id}
                id={srv.anchor}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-amber-400 transition-colors grid grid-cols-1 lg:grid-cols-12 scroll-mt-24"
              >
                {/* Text & Deliverables Column */}
                <div
                  className={`p-7 sm:p-10 lg:p-12 lg:col-span-7 flex flex-col justify-between space-y-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl shrink-0">
                        <Icon className="h-6 w-6 text-amber-600" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-600 block">
                          {srv.code} &middot; Service 0{index + 1}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight uppercase">
                          {srv.title}
                        </h2>
                        <p className="text-xs sm:text-sm font-semibold text-slate-500">
                          {srv.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                      {srv.description}
                    </p>

                    <div className="space-y-2.5 pt-1">
                      <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Key Deliverables
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-800">
                        {srv.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleRequestConsultation(srv.title)}
                      className="min-h-[46px] bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer shadow-xs"
                    >
                      <span>{srv.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      href={srv.relatedProductHref}
                      className="min-h-[46px] border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 text-slate-800 font-semibold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{srv.relatedProductLabel}</span>
                    </Link>
                  </div>
                </div>

                {/* High-Impact Photorealistic Visual Column */}
                <div
                  className={`lg:col-span-5 relative bg-slate-100 overflow-hidden aspect-[3/2] lg:aspect-auto ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={srv.image}
                    width={srv.width}
                    height={srv.height}
                    loading="lazy"
                    alt={srv.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-sm text-amber-400 font-mono text-[10px] font-bold uppercase px-3 py-1 rounded-md tracking-wider">
                    ISO 9001:2015 Aligned
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom Cross-Link Strip to Insights & Contact */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              Need a Site Assessment or DFTQC Layout Review?
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl">
              Explore our step-by-step industrial guides on food factory costs, grain milling planning, and flavour selection — or book an engineer directly to your plant site.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href="/blogs"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              Read Industrial Guides
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <RequestQuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        itemName={selectedService}
        itemType="service"
      />
    </div>
  );
}
