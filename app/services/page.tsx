import type { Metadata } from 'next';
import React from 'react';
import ServicesClient from '@/components/ServicesClient';
import { SITE_URL } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Turnkey Food Factory Setup, Grain Mill Engineering & Flavour R&D Nepal',
  description:
    'Four specialized engineering & technical services by Techsol International in Nepal: turnkey food factory setup, food processing line automation, grain/rice/flour/dal mill plant setup, and on-site food flavour formulation support.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'Turnkey Food Factory Setup & Grain Mill Engineering Services | Techsol Nepal',
    description:
      'Plant layout design, DPR feasibility, automated food processing lines, multi-TPH grain mills, and on-site food technologist trials across Nepal.',
    url: `${SITE_URL}/services`,
    images: [
      {
        url: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp',
        width: 1200,
        height: 800,
        alt: 'Techsol International turnkey food factory engineering team in Nepal',
      },
    ],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
