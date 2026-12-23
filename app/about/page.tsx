import type { Metadata } from 'next';
import React from 'react';
import AboutClient from '@/components/AboutClient';
import { SITE_URL } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'About Techsol International (Est. 2014) | Turnkey Food Factory & Flavour Partner Nepal',
  description:
    'Learn about Techsol International (est. 2014), headquartered in Biratnagar-5, Morang. Serving 125+ manufacturing partners across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu Valley with ISO 9001:2015 standards.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Techsol International (Est. 2014) | Nepal',
    description:
      'Turnkey industrial food factory consultant, grain processing machinery supplier, and wholesale food flavour distributor serving 125+ partners across Nepal.',
    url: `${SITE_URL}/about`,
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
