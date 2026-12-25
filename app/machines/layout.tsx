import type { Metadata } from 'next';
import React from 'react';
import { SITE_URL } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Food & Grain Processing Machinery Catalog Nepal',
  description:
    'Explore automated rice mills, wheat flour roller mills, CCD optical color sorters, liquid filling lines, and PLC/SCADA automation consoles supplied across Nepal by Techsol International.',
  alternates: {
    canonical: `${SITE_URL}/machines`,
  },
  openGraph: {
    title: 'Industrial Food & Grain Processing Machinery | Techsol Nepal',
    description:
      'High-yield milling machines, optical sorters, liquid packaging systems, and PLC automation panels engineered for Nepal manufacturing corridors.',
    url: `${SITE_URL}/machines`,
    type: 'website',
  },
};

export default function MachinesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
