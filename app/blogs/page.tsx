import type { Metadata } from 'next';
import React from 'react';
import BlogsClient from '@/components/BlogsClient';
import { SITE_URL } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Food Factory Setup, Grain Milling & Flavour Insights | Techsol Nepal',
  description:
    'Read 5 comprehensive guides covering food factory setup cost & DFTQC compliance in Nepal, turnkey processing machinery, rice/flour/dal mill planning, top food flavours suppliers, and scaling Nepali snack, noodle & beverage brands.',
  alternates: {
    canonical: `${SITE_URL}/blogs`,
  },
  openGraph: {
    title: 'Industrial Insights: Food Factory Setup & Flavour Guides Nepal | Techsol',
    description:
      'Expert guides on DFTQC licensing, food processing industry setup, grain milling plants, and wholesale food flavours in Nepal.',
    url: `${SITE_URL}/blogs`,
    type: 'website',
  },
};

export default function BlogsPage() {
  return <BlogsClient />;
}
