'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Eye, CheckCircle2, ArrowRight, MapPin, ShieldCheck, Factory } from 'lucide-react';
import { ENTITY_SUMMARY, INDUSTRIAL_CORRIDORS } from '@/lib/seo-data';

const FALLBACK_TEAM = [
  {
    id: 'm1',
    name: 'Anup Khadka',
    position: 'Senior Plant Designer & Co-founder',
    image_url: '',
  },
  {
    id: 'm2',
    name: 'Akash Tiwari',
    position: 'Corporate Project Director',
    image_url: '',
  },
];

export default function AboutClient() {
  const [teamMembers, setTeamMembers] = useState<any[]>(FALLBACK_TEAM);
  const [cms, setCms] = useState({
    about_hero_title: 'About Techsol International',
    about_hero_subtitle:
      "Partnering with Nepal's food manufacturers and grain millers since 2014 to elevate product taste, optimize processing lines, and commission turnkey ISO-standard factories nationwide.",
    about_story: ENTITY_SUMMARY,
    about_mission:
      "To empower Nepal's food and grain processing industries with premium wholesale food flavours, reliable processing machinery, and hands-on engineering consultation that deliver consistent quality, compliance, and unit profitability.",
    about_vision:
      "To be Nepal's most trusted turnkey industrial food factory partner, grain mill engineering house, and flavour innovation hub—enabling local brands to achieve national scale and export competitiveness.",
    about_operational_framework:
      'Every plant layout, machinery package, and food flavour compound adheres to ISO 9001:2015 management standards and food-grade safety requirements for smooth DFTQC audits.',
    about_cert_1_title: 'DFTQC Hygiene-Zone Layouts',
    about_cert_1_desc: 'Unidirectional floor blueprints designed for faster regulatory inspection approval.',
    about_cert_2_title: 'ISO 9001:2015 Quality Standards',
    about_cert_2_desc: 'Traceable QA protocols across machinery sourcing, optical sorters, and ingredient lots.',
  });

  useEffect(() => {
    let mounted = true;
    async function loadAbout() {
      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const result = await res.json();
          if (mounted && result.success) {
            if (Array.isArray(result.team) && result.team.length > 0) {
              setTeamMembers(result.team);
            }
            if (Array.isArray(result.cms) && result.cms.length > 0) {
              setCms((prev) => {
                const next = { ...prev };
                result.cms.forEach((item: { key: string; value: string }) => {
                  if (item.key in next && item.value && item.value.trim()) {
                    next[item.key as keyof typeof prev] = item.value.trim();
                  }
                });
                return next;
              });
            }
          }
        }
      } catch {
        // Keep clean defaults
      }
    }
    loadAbout();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="flex-1 bg-slate-50 py-10 sm:py-14 md:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Hero Header (Always SSR visible) */}
        <div id="about-hero-header" className="border-b border-slate-200 pb-8 space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
            Corporate Identity &middot; Est. 2014 &middot; Biratnagar-5, Morang
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight uppercase">
            {cms.about_hero_title}
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl leading-relaxed">
            {cms.about_hero_subtitle}
          </p>
        </div>

        {/* AI-Extractable Entity Summary Card */}
        <div className="bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 rounded-xl p-6 sm:p-8 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-amber-800 block mb-2">
            Company Overview
          </span>
          <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed font-sans">
            {ENTITY_SUMMARY}
          </p>
        </div>

        {/* Story & Standards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
              Our Heritage &amp; Industrial Footprint
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              Founded in 2014 and headquartered in Biratnagar-5, Morang, Techsol International bridges the gap between global food ingredient chemistry, modern processing machinery, and Nepal&apos;s rapidly industrializing F&amp;B sector. Over more than a decade, we have built direct supply and engineering partnerships with over 125 manufacturing units across bakeries, beverage bottlers, dairies, extruded snack producers, instant noodle factories, and commercial grain mills.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
              By integrating wholesale food flavour distribution with turnkey plant layout design, grain milling machinery supply, and on-site food technologist trials, our clients avoid fragmented vendors and achieve faster DFTQC compliance, consistent taste standardization, and superior production yields.
            </p>

            {/* Corridors Grid */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4.5 w-4.5 text-amber-600" />
                <h3 className="text-xs font-bold font-mono text-slate-900 uppercase tracking-widest">
                  Industrial Corridors We Serve
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-semibold text-slate-800">
                {INDUSTRIAL_CORRIDORS.map((corridor) => (
                  <div
                    key={corridor}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{corridor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership Team */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="text-xs font-bold font-mono text-slate-900 uppercase tracking-widest">
                Leadership &amp; Engineering Team
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex gap-3 items-center"
                  >
                    {member.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.image_url}
                        width={48}
                        height={48}
                        loading="lazy"
                        alt={`${member.name} - ${member.position} at Techsol International`}
                        className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-slate-900 text-amber-400 font-black flex items-center justify-center shrink-0">
                        {member.name?.[0] || 'T'}
                      </div>
                    )}
                    <div className="space-y-0.5 font-sans">
                      <span className="font-extrabold text-slate-900 block text-xs uppercase">
                        {member.name}
                      </span>
                      <span className="text-slate-500 font-mono text-[10px] block uppercase">
                        {member.position}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Standards & Visual */}
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/food-processing-automation_ylefzn.webp"
                width={1200}
                height={800}
                loading="lazy"
                alt="ISO-standard automated stainless-steel food processing line commissioned by Techsol International in Nepal"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-white border border-slate-200 shadow-xs rounded-xl text-slate-900 p-7 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" />
                  Operational Standards
                </span>
                <h3 className="text-lg font-black text-slate-900 uppercase">
                  Quality, Hygiene &amp; Engineering Compliance
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cms.about_operational_framework}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200 text-xs">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">{cms.about_cert_2_title}</span>
                    <span className="text-slate-500">{cms.about_cert_2_desc}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">{cms.about_cert_1_title}</span>
                    <span className="text-slate-500">{cms.about_cert_1_desc}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Factory className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">125+ Active Manufacturing Partners</span>
                    <span className="text-slate-500">Supporting bakery, beverage, dairy, snack, noodle, rice, flour, and dal mill plants.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-200 pt-12">
          <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-9 space-y-3 shadow-xs">
            <div className="p-3 bg-amber-50 rounded-lg w-fit">
              <Target className="h-6 w-6 text-amber-600" />
            </div>
            <h2 className="text-lg font-black uppercase tracking-tight text-slate-900">
              Our Mission
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              {cms.about_mission}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-9 space-y-3 shadow-xs">
            <div className="p-3 bg-slate-100 rounded-lg w-fit">
              <Eye className="h-6 w-6 text-amber-600" />
            </div>
            <h2 className="text-lg font-black uppercase tracking-tight text-slate-900">
              Our Vision
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              {cms.about_vision}
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              Ready to Build or Scale Your Food Plant in Nepal?
            </h2>
            <p className="text-sm text-slate-300 max-w-xl">
              Explore our 6 product categories, 4 turnkey engineering services, or request custom flavour samples dispatched from Biratnagar-5.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              <span>Request Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
