import type { Metadata } from 'next';
import React from 'react';
import HomeClient from '@/components/HomeClient';
import { SITE_URL, FAQ_PAGE_SCHEMA } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Food Flavours Suppliers & Turnkey Food Factory Setup in Nepal | Techsol International',
  description:
    "Techsol International (est. 2014) is Nepal's trusted wholesale food flavours supplier, turnkey food factory consultant, and rice, flour & dal mill machinery partner across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu Valley.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Techsol International | Food Flavours & Turnkey Food Factory Setup Nepal',
    description:
      'Industrial food flavours, turnkey food factory setup, food processing machinery, and grain milling plants serving 125+ manufacturing partners across Nepal.',
    url: SITE_URL,
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_PAGE_SCHEMA).replace(/</g, '\\u003c') }}
      />
      <HomeClient />
    </>
  );
}
