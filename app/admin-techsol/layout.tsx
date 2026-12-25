import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Admin Console',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminTechsolLayout({ children }: { children: React.ReactNode }) {
  return children;
}
