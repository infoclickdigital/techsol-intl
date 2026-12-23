'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Eye,
  Sparkles,
  Search,
  FlaskConical,
  Factory,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import RequestQuoteModal from '@/components/RequestQuoteModal';
import { PRODUCT_CATEGORIES, type ProductCategoryCard } from '@/lib/seo-data';

interface B2BProduct {
  id: string;
  category: string;
  name: string;
  description: string;
  application: string;
  image_url?: string;
}

interface MachineAsset {
  id: string;
  category: string;
  name: string;
  description: string;
  capacity: string;
  power: string;
  image_url?: string;
}

const STATIC_B2B_PRODUCTS: B2BProduct[] = [
  {
    id: 'spices-1',
    category: 'Snacks & Namkeen',
    name: 'Compounded Seasoning Spices Mix',
    description:
      'Custom-formulated savory seasoning powders engineered for instant noodles, potato chips, kurkure, and extruded snack coatings.',
    application: 'Recommended usage: 5% - 8% by weight on fried snacks.',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/snacks-noodles-namkeen-seasonings_sexv1y.webp',
  },
  {
    id: 'chocolate-1',
    category: 'Bakery & Confectionery',
    name: 'Double Dark Chocolate Flavouring',
    description:
      'Baking-stable dark chocolate flavor compounding designed to withstand intense tunnel oven temperatures without aroma loss.',
    application: 'Recommended dosage: 0.10% to 0.15% in biscuit dough mixes.',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996069/bakery-confectionery-flavours_f57cb1.webp',
  },
  {
    id: 'butter-1',
    category: 'Bakery & Confectionery',
    name: 'Premium Creamy Butter Flavouring',
    description:
      'Rich sweet-dairy profiling delivering authentic baked butter aroma for cookies, shortbreads, rusks, and pastries.',
    application: 'Recommended usage: 0.08% - 0.12% in flour fat-batter.',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996069/bakery-confectionery-flavours_f57cb1.webp',
  },
  {
    id: 'dairy-kulfi-1',
    category: 'Dairy & Ice Cream',
    name: 'Kulfi & Kesar-Badam Dairy Stabilized Base',
    description:
      'Pasteurization-resistant and freeze-thaw-stable dairy flavouring compound paired with balanced creaminess for ice cream and flavoured milk.',
    application: 'Recommended dosage: 0.12% - 0.20% in dairy mix before aging.',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/dairy-ice-cream-flavours_gpd0yb.webp',
  },
  {
    id: 'strawberry-1',
    category: 'Beverages & Cloudifiers',
    name: 'Strawberry & Tropical Beverage Concentrate',
    description:
      'High-intensity, water-soluble fruity compound calibrated for juices, confectionery syrups, and cold-fill beverages.',
    application: 'Recommended usage: 0.10% in syrups, jellies & soft beverages.',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/beverage-flavours-cloudifying_jvsl9g.webp',
  },
];

const STATIC_MACHINES: MachineAsset[] = [
  {
    id: 'rice-mill-1',
    category: 'milling',
    name: 'Techsol Elite Rice Miller 1500',
    description:
      'High-yield multi-stage horizontal whitener and polisher minimizing grain breakage across commercial raw and parboiled rice mills.',
    capacity: '15.0 - 20.0 Metric Tons / Hr',
    power: '45 kW Phase 3',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/grain-pulse-processing-machinery_hstf4l.webp',
  },
  {
    id: 'optical-sorter-1',
    category: 'sorting',
    name: 'AeroSort Multi-Chroma Optical CCD Sorter',
    description:
      '5400-pixel CCD optical sorting arrays removing defective colors, stones, and impurities down to 0.01mm at up to 99.98% purity.',
    capacity: '4.5 - 6.0 Tons / Hr',
    power: '2.5 kW + Air Dryer',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/grain-pulse-processing-machinery_hstf4l.webp',
  },
  {
    id: 'liquid-packer-1',
    category: 'packing',
    name: 'SpeedPack Linear Liquid Processing & Filler',
    description:
      'Automatic volumetric liquid filling line calibrated for juices, mineral water, dairy drinks, and edible oils.',
    capacity: '4000 - 6000 Bottles / Hr',
    power: '7.5 kW Servo Drive',
    image_url:
      'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/packaging-turnkey-processing-lines_vbcwff.webp',
  },
];

export default function ProductsClient() {
  const [divisionFilter, setDivisionFilter] = useState<'all' | 'ingredients' | 'machinery'>('all');
  const [directoryTab, setDirectoryTab] = useState<'flavours' | 'machines'>('flavours');
  const [searchQuery, setSearchQuery] = useState('');
  const [b2bProducts, setB2bProducts] = useState<B2BProduct[]>(STATIC_B2B_PRODUCTS);
  const [machines, setMachines] = useState<MachineAsset[]>(STATIC_MACHINES);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedItemName, setSelectedItemName] = useState('');
  const [selectedItemType, setSelectedItemType] = useState<'product' | 'machine'>('product');

  useEffect(() => {
    let mounted = true;
    async function loadCatalog() {
      try {
        const [b2bRes, machRes] = await Promise.all([
          fetch('/api/content?scope=b2b_products'),
          fetch('/api/content?scope=products'),
        ]);
        if (b2bRes.ok) {
          const result = await b2bRes.json();
          if (mounted && result.success && Array.isArray(result.data) && result.data.length > 0) {
            setB2bProducts(result.data);
          }
        }
        if (machRes.ok) {
          const result = await machRes.json();
          if (mounted && result.success && Array.isArray(result.data) && result.data.length > 0) {
            setMachines(result.data);
          }
        }
      } catch {
        // Keep clean Cloudinary defaults
      }
    }
    loadCatalog();
    return () => {
      mounted = false;
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesCategory = (cat: ProductCategoryCard) => {
    if (!normalizedQuery) return true;
    const haystack = [cat.title, cat.badge, cat.summary, cat.applications, ...cat.highlights]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const ingredientCategories = useMemo(
    () => PRODUCT_CATEGORIES.filter((c) => c.group === 'ingredients' && matchesCategory(c)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [normalizedQuery]
  );

  const machineryCategories = useMemo(
    () => PRODUCT_CATEGORIES.filter((c) => c.group === 'machinery' && matchesCategory(c)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [normalizedQuery]
  );

  const filteredB2B = useMemo(() => {
    if (!normalizedQuery) return b2bProducts;
    return b2bProducts.filter((p) =>
      [p.name, p.category, p.description, p.application].join(' ').toLowerCase().includes(normalizedQuery)
    );
  }, [b2bProducts, normalizedQuery]);

  const filteredMachines = useMemo(() => {
    if (!normalizedQuery) return machines;
    return machines.filter((m) =>
      [m.name, m.category, m.description, m.capacity, m.power].join(' ').toLowerCase().includes(normalizedQuery)
    );
  }, [machines, normalizedQuery]);

  const showIngredients = divisionFilter === 'all' || divisionFilter === 'ingredients';
  const showMachinery = divisionFilter === 'all' || divisionFilter === 'machinery';

  const handleOpenQuote = (name: string, type: 'product' | 'machine') => {
    setSelectedItemName(name);
    setSelectedItemType(type);
    setQuoteOpen(true);
  };

  return (
    <div className="flex-1 bg-slate-50 py-10 sm:py-14 md:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="border-b border-slate-200 pb-8 space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
            Structured B2B Catalog &middot; Est. 2014 &middot; Nationwide Nepal Delivery
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight uppercase">
            Industrial Food Flavours, Seasonings &amp; Processing Machinery in Nepal
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Organized into two specialized industrial divisions: wholesale food flavours &amp; functional ingredients (4 categories) and grain milling &amp; turnkey packaging lines (2 categories) — serving 125+ manufacturing partners across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.
          </p>
        </div>

        {/* Sticky-Style Catalog Control Bar: Search + Division Filter + Quick Jump */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Division Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Solutions (6)' },
                { id: 'ingredients', label: 'Flavours & Ingredients (4)' },
                { id: 'machinery', label: 'Machinery & Lines (2)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDivisionFilter(tab.id as 'all' | 'ingredients' | 'machinery')}
                  className={`min-h-[42px] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    divisionFilter === tab.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Instant Keyword Search */}
            <div className="relative w-full lg:w-80">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vanillin, mango, masala, rice mill..."
                aria-label="Search products and machinery"
                className="w-full min-h-[42px] pl-10 pr-9 bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white rounded-lg text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick-Jump Category Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 mr-1 inline-flex items-center gap-1">
              <SlidersHorizontal className="h-3 w-3" /> Jump to:
            </span>
            {PRODUCT_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.slug}`}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 hover:border-amber-300 transition-colors"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>

        {/* DIVISION 1: Wholesale Food Flavours & Functional Ingredients (Clean 2x2 Grid) */}
        {showIngredients && ingredientCategories.length > 0 && (
          <section aria-labelledby="division-flavours-heading" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-amber-600">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Division 01</span>
                </span>
                <h2
                  id="division-flavours-heading"
                  className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight"
                >
                  Industrial Food Flavours &amp; Seasonings
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md">
                Heat-stable, water-soluble, freeze-thaw-stable, and custom Nepali seasoning formulations with COA documentation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {ingredientCategories.map((cat) => (
                <article
                  key={cat.id}
                  id={cat.slug}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-amber-400 transition-all duration-300 flex flex-col justify-between group scroll-mt-24"
                >
                  <div>
                    <div className="relative bg-slate-100 overflow-hidden aspect-[3/2]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cat.image}
                        width={cat.width}
                        height={cat.height}
                        loading="lazy"
                        alt={cat.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-sm text-amber-400 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                        {cat.badge}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug group-hover:text-amber-600 transition-colors">
                          {cat.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {cat.summary}
                        </p>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-700 pt-1">
                        {cat.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="bg-slate-50 border-l-2 border-amber-500 p-3 rounded-r-lg text-xs">
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block mb-0.5">
                          Typical Applications
                        </span>
                        <span className="text-slate-800 font-medium leading-relaxed block">
                          {cat.applications}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleOpenQuote(cat.title, 'product')}
                      className="flex-1 min-h-[44px] bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>{cat.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <Link
                      href={cat.relatedServiceAnchor}
                      className="min-h-[44px] border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors inline-flex items-center justify-center gap-1"
                    >
                      <span>{cat.relatedServiceLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* DIVISION 2: Grain Processing Machinery & Turnkey Processing Lines (Wide Horizontal Showcase) */}
        {showMachinery && machineryCategories.length > 0 && (
          <section aria-labelledby="division-machinery-heading" className="space-y-6 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-amber-600">
                  <Factory className="h-3.5 w-3.5" />
                  <span>Division 02</span>
                </span>
                <h2
                  id="division-machinery-heading"
                  className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight"
                >
                  Grain Processing Machinery &amp; Turnkey Lines
                </h2>
              </div>
              <Link
                href="/machines"
                className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-slate-900 inline-flex items-center gap-1 w-fit"
              >
                <span>Open Full Machine Specs</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-6">
              {machineryCategories.map((cat, idx) => (
                <article
                  key={cat.id}
                  id={cat.slug}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-amber-400 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group scroll-mt-24"
                >
                  <div
                    className={`lg:col-span-5 relative bg-slate-100 overflow-hidden aspect-[3/2] lg:aspect-auto ${
                      idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image}
                      width={cat.width}
                      height={cat.height}
                      loading="lazy"
                      alt={cat.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-sm text-amber-400 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                      {cat.badge}
                    </span>
                  </div>

                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 ${
                      idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-4">
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-amber-600 transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{cat.summary}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm text-slate-800">
                        {cat.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="bg-slate-50 border-l-2 border-amber-500 p-3 rounded-r-lg text-xs">
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block mb-0.5">
                          Ideal Plants &amp; Corridors
                        </span>
                        <span className="text-slate-800 font-medium">{cat.applications}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleOpenQuote(cat.title, 'machine')}
                        className="min-h-[44px] bg-slate-900 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{cat.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <Link
                        href={cat.relatedServiceAnchor}
                        className="min-h-[44px] border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 text-slate-800 font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{cat.relatedServiceLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Empty Search State for Divisions */}
        {ingredientCategories.length === 0 && machineryCategories.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-bold text-slate-900">
              No product categories matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setDivisionFilter('all');
              }}
              className="min-h-[40px] px-4 py-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Reset Catalog Filter
            </button>
          </div>
        )}

        {/* Conversion Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 text-center md:text-left flex-col md:flex-row items-center md:items-start">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                Need Custom Flavour Matching or Multi-TPH Machine Specs?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Our food technologists and plant engineers dispatch sample kits and tailored quotations across all 6 industrial corridors in Nepal within 12 working hours.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              Engineering Services
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg transition-colors"
            >
              <span>Request Custom Samples</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* DIVISION 3: Admin-Synced Individual Spec Sheet Directory */}
        <section className="space-y-6 pt-4 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-600 font-mono block">
                Live Admin-Synced Directory
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Individual Specification Sheets
              </h2>
            </div>

            <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1 shadow-xs w-fit">
              <button
                type="button"
                onClick={() => setDirectoryTab('flavours')}
                className={`min-h-[40px] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                  directoryTab === 'flavours'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Flavour &amp; Seasoning SKUs ({filteredB2B.length})
              </button>
              <button
                type="button"
                onClick={() => setDirectoryTab('machines')}
                className={`min-h-[40px] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                  directoryTab === 'machines'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Machinery Specs ({filteredMachines.length})
              </button>
            </div>
          </div>

          {directoryTab === 'flavours' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredB2B.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-amber-500 transition-colors shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="aspect-[3/2] w-full bg-slate-100 rounded-lg overflow-hidden relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          p.image_url ||
                          'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/snacks-noodles-namkeen-seasonings_sexv1y.webp'
                        }
                        width={600}
                        height={400}
                        loading="lazy"
                        alt={`${p.name} - wholesale ${p.category} food flavour supplied in Nepal`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-slate-900/90 text-white font-mono text-[9px] font-bold px-2 py-1 uppercase rounded">
                        {p.category}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-extrabold text-slate-900 uppercase leading-snug">
                        {p.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {p.description}
                      </p>
                    </div>
                    <div className="bg-slate-50 border-l-2 border-amber-500 p-2.5 text-[11px] font-mono text-slate-700 rounded-r">
                      {p.application}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenQuote(p.name, 'product')}
                      className="min-h-[40px] bg-slate-900 hover:bg-amber-600 text-white font-semibold text-[11px] uppercase tracking-wider px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Request Sample</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      href={`/products/${p.id}`}
                      className="min-h-[40px] border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Details</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMachines.map((m) => (
                <div
                  key={m.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-amber-500 transition-colors shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="aspect-[3/2] w-full bg-slate-100 rounded-lg overflow-hidden relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          m.image_url ||
                          'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/grain-pulse-processing-machinery_hstf4l.webp'
                        }
                        width={600}
                        height={400}
                        loading="lazy"
                        alt={`${m.name} - industrial ${m.category} machinery Nepal`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-slate-900/90 text-amber-400 font-mono text-[9px] font-bold px-2 py-1 uppercase rounded">
                        {m.category}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-extrabold text-slate-900 uppercase leading-snug">
                        {m.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {m.description}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-200/80 p-2.5 rounded-lg text-[10px] font-mono">
                      <div>
                        <span className="text-slate-400 uppercase block">Capacity</span>
                        <span className="text-slate-900 font-bold">{m.capacity}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 uppercase block">Power</span>
                        <span className="text-slate-900 font-bold">{m.power}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenQuote(m.name, 'machine')}
                      className="min-h-[40px] bg-slate-900 hover:bg-amber-600 text-white font-semibold text-[11px] uppercase tracking-wider px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      href={`/machines/${m.id}`}
                      className="min-h-[40px] border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[11px] uppercase tracking-wider px-3.5 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Spec Sheet</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <RequestQuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        itemName={selectedItemName}
        itemType={selectedItemType}
      />
    </div>
  );
}
