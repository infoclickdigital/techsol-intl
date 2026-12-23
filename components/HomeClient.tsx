'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  Star,
  Quote,
  Cookie,
  CupSoda,
  Milk,
  Flame,
  MapPin,
  BookOpen,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import HeroSlider from '@/components/HeroSlider';
import HomeFaqSection from '@/components/HomeFaqSection';
import { ENTITY_SUMMARY } from '@/lib/seo-data';
import { SEO_ARTICLES } from '@/lib/articles-data';

const FALLBACK_TESTIMONIALS = [
  {
    id: 't_bakery',
    name: 'Production Manager',
    designation: 'Leading Bakery Company',
    company: 'Kathmandu Valley',
    quote:
      'Techsol has been our go-to flavour supplier for over 5 years. The consistency of their products and the technical support they provide is unmatched in Nepal.',
  },
  {
    id: 't_snack',
    name: 'Factory Owner',
    designation: 'Snack Food Manufacturer',
    company: 'Pokhara',
    quote:
      'Their machine consulting team helped us redesign our production line and reduce waste by nearly 20%. Highly recommended.',
  },
  {
    id: 't_noodle',
    name: 'R&D Head',
    designation: 'Noodle & Grain Manufacturing Group',
    company: 'Biratnagar',
    quote:
      'The custom spice blend they developed for our instant noodle range has become our bestselling product variant. Techsol truly understands our market.',
  },
];

const DEFAULT_HERO_SLIDER_IMAGES = [
  'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp',
  'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/food-processing-automation_ylefzn.webp',
  'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/grain-processing-industry-setup_guwxwn.webp',
  'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/snacks-noodles-namkeen-seasonings_sexv1y.webp',
  'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/packaging-turnkey-processing-lines_vbcwff.webp',
];

const DEFAULT_CMS = {
  home_hero_title: 'Food Flavours, Turnkey Food Factory & Grain Processing Setup in Nepal',
  home_hero_subtitle:
    "Nepal's trusted wholesale food flavours supplier, food processing machinery partner, and turnkey rice, flour & dal mill plant consultant serving 125+ manufacturing partners nationwide.",
  home_hero_description: 'Est. 2014 · Biratnagar-5 HQ · ISO 9001:2015 Standards',
  home_about_section_image:
    'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp',
  home_about_section_image_text: 'Headquartered in Biratnagar-5, Morang',
  home_about_section_heading: 'Your Complete Food Factory, Grain Mill & Flavour Partner',
  home_about_section_text: ENTITY_SUMMARY,
  home_about_section_subtext:
    'We unite global food ingredient science and ISO 9001:2015 mechanical engineering under one roof — helping Nepalese entrepreneurs design DFTQC-compliant production layouts, commission high-yield rice, flour, and dal mills, and lock in signature product tastes at scale.',
  home_industry_title_1: 'Bakery & Confectionery',
  home_industry_desc_1:
    'Bake-stable vanillin, butter, dark cocoa, fruit essences, and emulsifiers formulated for biscuits, breads, cakes, cookies, and candies at scale.',
  home_industry_title_2: 'Beverages & Juices',
  home_industry_desc_2:
    'Water-soluble citrus and tropical concentrates, emulsions, and cloudifying agents delivering crisp, ring-free taste profiles for juices, CSDs, and syrups.',
  home_industry_title_3: 'Dairy & Ice Cream',
  home_industry_desc_3:
    'Pasteurization-resistant and freeze-thaw-stable kulfi, cardamom, and vanilla flavours with stabilizers for ice cream, flavoured milk, yoghurt, and paneer.',
  home_industry_title_4: 'Snacks, Noodles & Namkeen',
  home_industry_desc_4:
    'Free-flowing Nepali masala seasonings, extruded snack coatings, and instant noodle tastemakers engineered for high oil-spray adhesion.',
  trust_strip_text:
    'Trusted by 125+ bakeries, beverage plants, dairies, snack makers & grain mills across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu Valley',
  stats_products: '500+',
  stats_partners: '125+',
  stats_expertise: '2014',
  home_slider_image_1: DEFAULT_HERO_SLIDER_IMAGES[0],
  home_slider_image_2: DEFAULT_HERO_SLIDER_IMAGES[1],
  home_slider_image_3: DEFAULT_HERO_SLIDER_IMAGES[2],
  home_slider_image_4: DEFAULT_HERO_SLIDER_IMAGES[3],
  home_slider_image_5: DEFAULT_HERO_SLIDER_IMAGES[4],
};

// Restored original high-resolution Unsplash photography for Industries We Serve
const INDUSTRY_CARD_META = [
  {
    number: '01',
    badge: 'Bakery',
    titleKey: 'home_industry_title_1' as const,
    descKey: 'home_industry_desc_1' as const,
    tags: ['Bake-Stable Aromas', 'Emulsifiers', 'Vanillin & Cocoa'],
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    alt: 'Bakery and Confectionery Flavour Solutions Nepal',
    href: '/products#bakery-confectionery-flavours',
    cta: 'View Bakery Flavours',
    Icon: Cookie,
  },
  {
    number: '02',
    badge: 'Beverages',
    titleKey: 'home_industry_title_2' as const,
    descKey: 'home_industry_desc_2' as const,
    tags: ['Citrus & Tropical', 'Cloudifying Agents', 'Water Soluble'],
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800',
    alt: 'Beverage Flavour Concentrates Nepal',
    href: '/products#beverage-flavours-cloudifying-agents',
    cta: 'View Beverage Flavours',
    Icon: CupSoda,
  },
  {
    number: '03',
    badge: 'Dairy',
    titleKey: 'home_industry_title_3' as const,
    descKey: 'home_industry_desc_3' as const,
    tags: ['Freeze-Thaw Stable', 'Kulfi & Cardamom', 'Dairy Stabilizers'],
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800',
    alt: 'Dairy and Ice Cream Solutions Nepal',
    href: '/products#dairy-ice-cream-flavours-stabilizers',
    cta: 'View Dairy Flavours',
    Icon: Milk,
  },
  {
    number: '04',
    badge: 'Snacks',
    titleKey: 'home_industry_title_4' as const,
    descKey: 'home_industry_desc_4' as const,
    tags: ['Extrusion Blends', 'Nepali Masala Profiles', 'Noodle Tastemakers'],
    image:
      'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800',
    alt: 'Snacks and Namkeen Seasonings Nepal',
    href: '/products#snacks-noodles-namkeen-seasonings',
    cta: 'View Snack Seasonings',
    Icon: Flame,
  },
];

export default function HomeClient() {
  const [cms, setCms] = useState(DEFAULT_CMS);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [testimonials, setTestimonials] = useState<any[]>(FALLBACK_TESTIMONIALS);

  useEffect(() => {
    let mounted = true;
    async function loadLiveContent() {
      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const result = await res.json();
          if (mounted && result.success) {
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
            if (Array.isArray(result.testimonials) && result.testimonials.length > 0) {
              setTestimonials(result.testimonials);
            }
          }
        }
      } catch {
        // Keep upgraded SSR defaults seamlessly
      }
    }
    loadLiveContent();
    return () => {
      mounted = false;
    };
  }, []);

  const heroImages = [
    cms.home_slider_image_1,
    cms.home_slider_image_2,
    cms.home_slider_image_3,
    cms.home_slider_image_4,
    cms.home_slider_image_5,
  ].filter(Boolean);

  const handlePrevTestimonial = () => {
    setActiveTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="home-layout-container" className="flex flex-col flex-1 select-text overflow-x-hidden">
      {/* 1. MAIN HERO FULL-WIDTH SLIDER SECTION */}
      <section className="relative w-full border-b border-slate-900 overflow-hidden">
        <HeroSlider images={heroImages.length > 0 ? heroImages : DEFAULT_HERO_SLIDER_IMAGES}>
          <div className="w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col justify-center py-16 sm:py-24 px-6 sm:px-12 lg:px-20 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="w-full lg:max-w-[66%] text-left space-y-6 sm:space-y-7"
            >
              {/* Badge (span, NOT h2, for strict SEO heading hierarchy) */}
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-amber-500 inline-block animate-pulse" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.22em] uppercase text-amber-400 font-mono bg-amber-950/50 border border-amber-500/30 px-3 py-1 backdrop-blur-sm">
                  {cms.home_hero_description}
                </span>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.06] tracking-tight uppercase drop-shadow-sm">
                  {cms.home_hero_title}
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-slate-100 max-w-2xl leading-relaxed font-sans font-medium drop-shadow-sm">
                  {cms.home_hero_subtitle}
                </p>
              </div>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap gap-3 sm:gap-4 pt-1">
                <Link
                  id="cta-explore-products"
                  href="/products"
                  className="min-h-[48px] bg-amber-500 text-slate-950 hover:bg-white hover:scale-[1.02] transition-all duration-200 px-6 sm:px-8 py-3.5 font-black text-xs sm:text-sm rounded-lg tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Explore Flavours &amp; Machinery</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <Link
                  id="cta-req-quote"
                  href="/contact"
                  className="min-h-[48px] border-2 border-white/90 text-white hover:bg-white/15 hover:border-white hover:scale-[1.02] transition-all duration-200 px-6 sm:px-8 py-3.5 font-black text-xs sm:text-sm rounded-lg tracking-wider uppercase flex items-center justify-center text-center backdrop-blur-sm"
                >
                  Request Quote / Samples
                </Link>
              </div>

              {/* Supporting Stat Badges */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-7 border-t border-white/20 max-w-xl text-[10px] sm:text-xs font-mono font-bold">
                <div className="flex items-center gap-2 p-3 bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg shadow-md">
                  <div className="leading-tight">
                    <span className="block text-slate-900 font-black text-sm sm:text-base">{cms.stats_products}</span>
                    <span className="text-slate-600 text-[9px] block uppercase font-semibold">Flavours &amp; Machines</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg shadow-md">
                  <div className="leading-tight">
                    <span className="block text-slate-900 font-black text-sm sm:text-base">{cms.stats_partners}</span>
                    <span className="text-slate-600 text-[9px] block uppercase font-semibold">Factory Partners</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg shadow-md">
                  <div className="leading-tight">
                    <span className="block text-slate-900 font-black text-sm sm:text-base">{cms.stats_expertise}</span>
                    <span className="text-slate-600 text-[9px] block uppercase font-semibold">Serving Nepal</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </HeroSlider>
      </section>

      {/* 2. TRUST STRIP / MARQUEE */}
      <div className="bg-amber-500 text-slate-950 font-mono text-[10px] sm:text-xs font-black py-3.5 uppercase border-b border-slate-200 overflow-hidden relative select-none shrink-0 tracking-wider">
        <div className="w-full overflow-hidden flex whitespace-nowrap">
          <div className="animate-marquee flex gap-16 shrink-0 pr-16 items-center">
            <span>{cms.trust_strip_text}</span>
            <span className="text-slate-950/40">✦</span>
            <span>{cms.trust_strip_text}</span>
            <span className="text-slate-950/40">✦</span>
            <span>{cms.trust_strip_text}</span>
            <span className="text-slate-950/40">✦</span>
          </div>
        </div>
      </div>

      {/* 3. ABOUT & AI-EXTRACTABLE ENTITY SUMMARY */}
      <section className="bg-white py-16 px-4 sm:px-8 border-b border-slate-200 relative overflow-hidden" id="homepage-about-us-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 overflow-hidden relative border border-slate-200 shadow-sm rounded-xl group bg-slate-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cms.home_about_section_image}
              width={1200}
              height={800}
              loading="lazy"
              alt="Techsol International engineers reviewing a CAD food factory layout blueprint in Nepal"
              className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-sm text-white p-3.5 rounded-lg border border-white/10">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{cms.home_about_section_image_text}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
              About Techsol International
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight uppercase leading-tight">
              {cms.home_about_section_heading}
            </h2>
            <div className="h-1 w-20 bg-amber-500 rounded-full" />

            <div className="bg-amber-50/70 border-l-4 border-amber-500 p-4 sm:p-5 rounded-r-xl">
              <p className="text-sm sm:text-base text-slate-900 leading-relaxed font-sans font-semibold">
                {cms.home_about_section_text}
              </p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              {cms.home_about_section_subtext}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="min-h-[44px] inline-flex items-center bg-slate-900 hover:bg-amber-600 text-white font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-lg transition-colors duration-200"
              >
                About Techsol (Est. 2014)
              </Link>
              <Link
                href="/services"
                className="min-h-[44px] inline-flex items-center text-xs font-bold tracking-wider text-slate-900 hover:text-amber-600 uppercase transition-all gap-1.5"
              >
                <span>Explore Turnkey Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE (Original photography restored) */}
      <section className="bg-slate-50/80 py-16 sm:py-20 px-4 sm:px-8 border-b border-slate-200" id="homepage-industries-section">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-800 text-[11px] font-bold uppercase tracking-[0.22em] font-mono px-3 py-1 rounded-full border border-amber-200/80">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Market Operations
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tight">
                Industries We Serve Across Nepal
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
                Specialized wholesale food flavours, seasonings, and turnkey processing machinery across Nepal&apos;s high-growth food and beverage manufacturing verticals.
              </p>
            </div>

            <Link
              href="/products"
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold text-xs tracking-wider uppercase rounded-xl transition-all shadow-xs"
            >
              <span>Browse All 6 Categories</span>
              <ArrowRight className="h-4 w-4 text-amber-600" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRY_CARD_META.map((card) => {
              const Icon = card.Icon;
              return (
                <motion.div
                  key={card.number}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border border-slate-200 rounded-2xl shadow-xs hover:shadow-lg hover:border-amber-400 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.image}
                      width={800}
                      height={600}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      alt={card.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200/80 shadow-xs flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold text-amber-600">{card.number}</span>
                      <span className="text-[10px] font-mono font-bold text-slate-900 uppercase">{card.badge}</span>
                    </div>
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md text-amber-600 flex items-center justify-center shadow-xs border border-slate-200/80">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-lg text-slate-900 tracking-tight group-hover:text-amber-600 transition-colors">
                        {cms[card.titleKey]}
                      </h3>
                      <p className="text-xs text-slate-600 font-sans leading-relaxed">{cms[card.descKey]}</p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {card.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 transition-colors"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Industrial Corridors Ribbon */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Active Industrial Corridors &amp; Nationwide Supply
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Direct stock deliveries, grain mill engineering, and on-site food technologist consultations across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="w-full lg:w-auto shrink-0 min-h-[44px] px-6 py-2.5 bg-slate-900 hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors text-center inline-flex items-center justify-center gap-2"
            >
              <span>Request Custom Samples</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. LATEST INDUSTRIAL GUIDES & INSIGHTS */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-8 border-b border-slate-200" id="homepage-insights-section">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-600 font-mono">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Industrial Guides &amp; Playbooks</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Food Factory Setup &amp; Milling Insights
              </h2>
            </div>

            <Link
              href="/blogs"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-amber-600 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors w-fit"
            >
              <span>Read All Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEO_ARTICLES.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-500 hover:shadow-md transition-all group"
              >
                <div>
                  <Link href={`/blogs/${article.id}`} className="block overflow-hidden bg-slate-200 aspect-video">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.image_url}
                      width={article.imageWidth}
                      height={article.imageHeight}
                      loading="lazy"
                      alt={article.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase text-slate-500">
                      <span className="font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded">
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {article.read_time}
                      </span>
                    </div>
                    <Link href={`/blogs/${article.id}`} className="block">
                      <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-amber-600 transition-colors">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{article.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-2 border-t border-slate-200/70">
                  <Link
                    href={`/blogs/${article.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-amber-600 transition-colors"
                  >
                    <span>Read Complete Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIAL TESTIMONIALS */}
      <section className="bg-white py-16 px-4 sm:px-8 border-b border-slate-200" id="homepage-testimonials-section">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
              Client Appraisals
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase">
              What Factory Operators Say
            </h2>
          </div>

          <div className="relative bg-amber-50/50 p-6 sm:p-12 border border-amber-200/80 rounded-2xl space-y-6 flex flex-col justify-between overflow-hidden">
            <Quote className="absolute top-6 right-6 h-12 w-12 text-amber-200/70 stroke-1 pointer-events-none" />

            <div className="flex gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
              ))}
            </div>

            <motion.div
              key={activeTestimonialIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="min-h-[120px] flex flex-col justify-center"
            >
              <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed font-serif font-medium italic pr-5">
                &ldquo;{testimonials[activeTestimonialIndex]?.quote}&rdquo;
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-amber-200/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 text-amber-400 font-black flex items-center justify-center text-sm rounded-lg select-none">
                  {testimonials[activeTestimonialIndex]?.name?.[0] || 'T'}
                </div>
                <div>
                  <span className="font-extrabold text-xs text-slate-900 block">
                    {testimonials[activeTestimonialIndex]?.name}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">
                    {testimonials[activeTestimonialIndex]?.designation}, {testimonials[activeTestimonialIndex]?.company}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center bg-white border border-slate-200 text-slate-800 hover:text-amber-600 hover:border-amber-500 rounded-lg shadow-xs transition-all cursor-pointer"
                  aria-label="Previous testimonial"
                  id="testimonial-prev-btn"
                >
                  <ArrowLeft className="h-4.5 w-4.5" />
                </button>
                <span className="text-[11px] font-mono font-semibold text-slate-500 px-2 min-w-[45px] text-center select-none">
                  {activeTestimonialIndex + 1} / {testimonials.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center bg-white border border-slate-200 text-slate-800 hover:text-amber-600 hover:border-amber-500 rounded-lg shadow-xs transition-all cursor-pointer"
                  aria-label="Next testimonial"
                  id="testimonial-next-btn"
                >
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AEO & GEO OPTIMIZED FAQ ACCORDION */}
      <HomeFaqSection />
    </div>
  );
}
