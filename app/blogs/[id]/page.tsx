import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User, Clock, Tag } from 'lucide-react';
import sql from '@/lib/db';
import { SITE_URL } from '@/lib/seo-data';
import { SEO_ARTICLES, getSeoArticleById, buildArticleSchema } from '@/lib/articles-data';
import ArticleRenderer from '@/components/ArticleRenderer';
import ArticleCtaAndFaq from '@/components/ArticleCtaAndFaq';

export async function generateStaticParams() {
  return SEO_ARTICLES.map((article) => ({ id: article.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const flagship = getSeoArticleById(id);

  if (flagship) {
    const url = `${SITE_URL}/blogs/${flagship.id}`;
    return {
      title: flagship.metaTitle,
      description: flagship.metaDescription,
      keywords: flagship.targetKeywords,
      alternates: {
        canonical: url,
      },
      openGraph: {
        title: flagship.metaTitle,
        description: flagship.metaDescription,
        url,
        type: 'article',
        publishedTime: flagship.dateISO,
        authors: [flagship.author],
        images: [
          {
            url: flagship.image_url,
            width: flagship.imageWidth,
            height: flagship.imageHeight,
            alt: flagship.imageAlt,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: flagship.metaTitle,
        description: flagship.metaDescription,
        images: [flagship.image_url],
      },
    };
  }

  return {
    title: 'Industrial Article | Techsol International Nepal',
    description: 'Read industrial insights from Techsol International Nepal.',
  };
}

export default async function SingleBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const flagship = getSeoArticleById(id);

  if (flagship) {
    const schema = buildArticleSchema(flagship);
    const relatedArticles = SEO_ARTICLES.filter((a) => a.id !== flagship.id).slice(0, 4);

    return (
      <div className="flex-1 bg-slate-50 py-8 sm:py-12 md:py-16 px-4 sm:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
            <Link href="/blogs" className="inline-flex items-center gap-1.5 hover:text-amber-700 font-semibold transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>All Insights</span>
            </Link>
            <span>/</span>
            <span className="text-slate-800">{flagship.category}</span>
          </nav>

          {/* Article Card */}
          <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs space-y-8">
            <header className="space-y-4 border-b border-slate-100 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded">
                  {flagship.category}
                </span>
                <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-600 font-semibold px-2.5 py-1 rounded inline-flex items-center gap-1">
                  <Tag className="h-3 w-3" /> Complete Pillar Guide
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
                {flagship.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                {flagship.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-slate-500 pt-2">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4 text-amber-600" />
                  <span>{flagship.author}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-amber-600" />
                  <span>{flagship.date}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <span>{flagship.read_time}</span>
                </span>
              </div>
            </header>

            {/* Unique Header WebP Image with explicit dimensions */}
            <div className="aspect-video w-full overflow-hidden bg-slate-100 rounded-xl border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={flagship.image_url}
                width={flagship.imageWidth}
                height={flagship.imageHeight}
                alt={flagship.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Structured Rich Body Content */}
            <ArticleRenderer content={flagship.content} />

            {/* Mini FAQ, Internal Links & CTA */}
            <ArticleCtaAndFaq
              articleTitle={flagship.title}
              faqs={flagship.faqs}
              relatedServiceAnchor={flagship.relatedServiceAnchor}
              relatedServiceTitle={flagship.relatedServiceTitle}
              relatedProductHref={flagship.relatedProductHref}
              relatedProductLabel={flagship.relatedProductLabel}
              relatedArticles={relatedArticles}
            />
          </article>
        </div>
      </div>
    );
  }

  // Graceful DB lookup fallback for legacy/custom admin blog posts
  let dbArticle: any = null;
  try {
    const rows = await Promise.race([
      sql`SELECT * FROM techsol_blogs WHERE id = ${id} LIMIT 1`,
      new Promise<null>((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000)),
    ]);
    if (rows && Array.isArray(rows) && rows.length > 0) {
      dbArticle = rows[0];
    }
  } catch {
    // Fall through to notFound
  }

  if (!dbArticle) {
    notFound();
  }

  const dbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: dbArticle.title,
    description: dbArticle.excerpt || dbArticle.title,
    image: dbArticle.image_url ? [dbArticle.image_url] : ['https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996069/turnkey-food-processing-machinery-nepal_iuldkt.webp'],
    author: { '@type': 'Organization', name: dbArticle.author || 'Techsol International' },
    publisher: { '@type': 'Organization', name: 'Techsol International', url: SITE_URL },
  };

  return (
    <div className="flex-1 bg-slate-50 py-8 sm:py-12 md:py-16 px-4 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dbSchema).replace(/</g, '\\u003c') }} />
      <div className="max-w-4xl mx-auto space-y-6">
        <Link href="/blogs" className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-slate-500 hover:text-slate-950">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Insights</span>
        </Link>
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8 shadow-xs">
          <header className="space-y-3 border-b border-slate-100 pb-6">
            <span className="text-[10px] font-mono uppercase bg-slate-100 font-bold px-2.5 py-1 text-slate-700 rounded inline-block">
              {dbArticle.category || 'Industrial Insights'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight">
              {dbArticle.title}
            </h1>
            <div className="flex flex-wrap gap-5 text-xs font-mono text-slate-500">
              <span>{dbArticle.author}</span>
              <span>{dbArticle.date}</span>
              <span>{dbArticle.read_time}</span>
            </div>
          </header>
          {dbArticle.image_url && (
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dbArticle.image_url} width={1200} height={675} loading="lazy" alt={dbArticle.title} className="w-full h-full object-cover" />
            </div>
          )}
          <ArticleRenderer content={dbArticle.content || dbArticle.excerpt || ''} />
          <ArticleCtaAndFaq
            articleTitle={dbArticle.title}
            faqs={[]}
            relatedServiceAnchor="/services#turnkey-food-factory-setup"
            relatedServiceTitle="Turnkey Food Factory Setup"
            relatedProductHref="/products"
            relatedProductLabel="Browse Products"
            relatedArticles={SEO_ARTICLES.slice(0, 2)}
          />
        </article>
      </div>
    </div>
  );
}
