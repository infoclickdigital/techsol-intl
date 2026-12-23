'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Clock, Star, BookOpen } from 'lucide-react';
import { SEO_ARTICLES } from '@/lib/articles-data';

interface BlogCardItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  read_time: string;
  image_url: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  isFlagship?: boolean;
}

const FLAGSHIP_CARDS: BlogCardItem[] = SEO_ARTICLES.map((a) => ({
  id: a.id,
  title: a.title,
  excerpt: a.excerpt,
  category: a.category,
  date: a.date,
  author: a.author,
  read_time: a.read_time,
  image_url: a.image_url,
  imageAlt: a.imageAlt,
  imageWidth: a.imageWidth,
  imageHeight: a.imageHeight,
  isFlagship: true,
}));

export default function BlogsClient() {
  const [articles, setArticles] = useState<BlogCardItem[]>(FLAGSHIP_CARDS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    let mounted = true;
    async function mergeDbBlogs() {
      try {
        const res = await fetch('/api/content?scope=blogs');
        if (res.ok) {
          const result = await res.json();
          if (mounted && result.success && Array.isArray(result.data) && result.data.length > 0) {
            const flagshipIds = new Set(FLAGSHIP_CARDS.map((f) => f.id.toLowerCase()));
            const extraDbCards: BlogCardItem[] = result.data
              .filter((b: any) => b?.id && !flagshipIds.has(String(b.id).toLowerCase()))
              .map((b: any) => ({
                id: b.id,
                title: b.title,
                excerpt: b.excerpt || '',
                category: b.category || 'Industrial Insights',
                date: b.date || '',
                author: b.author || 'Techsol Engineering Desk',
                read_time: b.read_time || '5 min read',
                image_url: b.image_url || 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996069/turnkey-food-processing-machinery-nepal_iuldkt.webp',
                imageAlt: b.title,
                imageWidth: 1200,
                imageHeight: 675,
                isFlagship: false,
              }));
            if (extraDbCards.length > 0) {
              setArticles([...FLAGSHIP_CARDS, ...extraDbCards]);
            }
          }
        }
      } catch {
        // Keep flagship articles cleanly
      }
    }
    mergeDbBlogs();
    return () => {
      mounted = false;
    };
  }, []);

  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category)))];
  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const featuredBlog = FLAGSHIP_CARDS[0];

  return (
    <div className="flex-1 bg-slate-50 py-10 sm:py-14 md:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Page Header (SSR H1 always visible) */}
        <div className="border-b border-slate-200 pb-8 space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
            Industrial Knowledge Hub &amp; Playbooks
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight uppercase">
            Food Factory Setup, Milling &amp; Flavour Insights for Nepal
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            In-depth technical guides, cost comparison tables, DFTQC compliance checklists, and ingredient playbooks authored by Techsol International&apos;s plant engineering and food science teams.
          </p>
        </div>

        {/* Featured Guide Spotlight */}
        {featuredBlog && (
          <article className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-xs hover:border-amber-500 transition-colors">
            <Link
              href={`/blogs/${featuredBlog.id}`}
              className="lg:col-span-5 bg-slate-100 overflow-hidden aspect-[16/9] lg:aspect-auto block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredBlog.image_url}
                width={featuredBlog.imageWidth}
                height={featuredBlog.imageHeight}
                alt={featuredBlog.imageAlt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </Link>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase bg-amber-500 text-slate-950 font-black px-2.5 py-1 rounded">
                    <Star className="h-3 w-3 fill-slate-950" /> Featured Pillar Guide
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded">
                    {featuredBlog.category}
                  </span>
                </div>

                <Link href={`/blogs/${featuredBlog.id}`} className="block group">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug group-hover:text-amber-600 transition-colors">
                    {featuredBlog.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-600 leading-relaxed">{featuredBlog.excerpt}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-amber-600" /> {featuredBlog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-amber-600" /> {featuredBlog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-600" /> {featuredBlog.read_time}
                  </span>
                </div>

                <Link
                  href={`/blogs/${featuredBlog.id}`}
                  className="min-h-[42px] inline-flex items-center gap-1.5 bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredArticles.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-500 hover:shadow-md transition-all group"
            >
              <div>
                <Link href={`/blogs/${art.id}`} className="block aspect-video bg-slate-100 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image_url}
                    width={art.imageWidth}
                    height={art.imageHeight}
                    loading="lazy"
                    alt={art.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {art.isFlagship && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-slate-950 font-mono text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-xs">
                      Complete Guide
                    </span>
                  )}
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-slate-500">
                    <span className="font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded">
                      {art.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {art.read_time}
                    </span>
                  </div>

                  <Link href={`/blogs/${art.id}`} className="block">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug group-hover:text-amber-600 transition-colors">
                      {art.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">{art.date}</span>
                <Link
                  href={`/blogs/${art.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-slate-900 transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Conversion Strip */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <BookOpen className="h-8 w-8 text-amber-400 shrink-0" />
            <div>
              <h2 className="text-lg font-black uppercase">Need Custom Numbers for Your Plant?</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Get tailored DPR estimates, rice/flour/dal mill quotations, or custom wholesale flavour samples.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-lg transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
