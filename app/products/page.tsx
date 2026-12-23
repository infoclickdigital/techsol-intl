import type { Metadata } from 'next';
import React from 'react';
import ProductsClient from '@/components/ProductsClient';
import { SITE_URL } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Industrial Food Flavours, Seasonings & Grain Processing Machinery Nepal',
  description:
    'Browse 6 wholesale categories from Techsol International: bakery & confectionery flavours, beverage concentrates & cloudifying agents, dairy stabilizers, snack/noodle seasonings, rice/flour/dal mill machinery, and turnkey packaging lines in Nepal.',
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    title: 'Food Flavours, Seasonings & Grain Processing Machinery | Techsol Nepal',
    description:
      'Wholesale bakery, beverage, dairy & snack flavours plus automated grain & pulse processing machinery and turnkey packaging lines across Nepal.',
    url: `${SITE_URL}/products`,
    images: [
      {
        url: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996069/bakery-confectionery-flavours_f57cb1.webp',
        width: 1200,
        height: 800,
        alt: 'Techsol International wholesale food flavours and processing machinery in Nepal',
      },
    ],
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
