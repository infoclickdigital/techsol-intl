import type { Metadata } from 'next';
import React from 'react';
import ContactClient from '@/components/ContactClient';
import { SITE_URL } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Contact Techsol International | Request Quote or Custom Flavour Samples Nepal',
  description:
    'Contact Techsol International in Biratnagar-5, Morang, Nepal for turnkey food factory consultations, rice/flour/dal mill quotations, or custom wholesale food flavour samples across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu Valley.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Request a Quote or Custom Samples | Techsol International Nepal',
    description:
      'Direct sales and engineering desk in Biratnagar-5 serving 125+ manufacturing partners across Nepal.',
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
