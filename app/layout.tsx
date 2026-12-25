import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import Link from "next/link";
import React from "react";
import Logo from "@/components/Logo";
import Chatbot from "@/components/Chatbot";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import FooterHeadquarters from "@/components/FooterHeadquarters";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import sql from "@/lib/db";
import { SITE_URL, ENTITY_SUMMARY, GLOBAL_SCHEMA_GRAPH } from "@/lib/seo-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Techsol International | Food Flavours Suppliers & Turnkey Food Factory Setup Nepal",
    template: "%s | Techsol International",
  },
  description:
    "Techsol International (est. 2014) is Nepal's trusted wholesale food flavours supplier, turnkey food factory consultant, and grain processing machinery partner across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu Valley.",
  keywords: [
    "food flavours suppliers in Nepal",
    "industrial food flavours Nepal",
    "food ingredients Nepal",
    "turnkey food factory setup in Nepal",
    "food factory setup Nepal",
    "food processing industry setup Nepal",
    "food processing machinery Nepal",
    "grain processing industry setup Nepal",
    "rice mill plant setup Nepal",
    "flour mill plant setup Nepal",
    "dal mill plant setup Nepal",
    "optical color sorter Nepal",
    "Techsol International Biratnagar",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Techsol International | Food Flavours Suppliers & Turnkey Food Factory Setup Nepal",
    description:
      "Wholesale industrial food flavours, turnkey food factory setup, food processing machinery, and grain milling plants serving 125+ manufacturers across Nepal.",
    url: SITE_URL,
    siteName: "Techsol International",
    images: [
      {
        url: "https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp",
        width: 1200,
        height: 800,
        alt: "Techsol International Turnkey Food Factory Setup & Industrial Food Flavours Nepal",
      },
    ],
    locale: "en_NP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techsol International | Food Flavours & Turnkey Food Factory Setup Nepal",
    description:
      "Wholesale food flavours, turnkey food factory setup, food processing machinery, and rice/flour/dal mill plants across Nepal.",
    images: ["https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp"],
  },
  verification: {
    google:
      process.env.GSC_VERIFICATION_CODE ||
      "Jfo9a08cAIhDNlbeRuCxRVpT4aMDM8LMW02aekQUx8k",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const revalidate = 60;

// Server-side in-memory cache for layout configurations to maximize performance
let serverCachedConfigs: Record<string, string> | null = null;
let serverLastFetched = 0;
const SERVER_CACHE_TTL = 300000; // 5 minutes in milliseconds

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let facebook = "https://facebook.com/techsol.international";
  let instagram = "https://instagram.com/techsol.international";
  let linkedin = "https://linkedin.com/company/techsol-international";
  let address = "Biratnagar-5, Morang, Nepal";
  let phone = "9851218867";
  let email = "contact@techsol.com.np";
  let industrialCenters = "Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu Valley";

  const now = Date.now();
  if (serverCachedConfigs && (now - serverLastFetched < SERVER_CACHE_TTL)) {
    facebook = serverCachedConfigs.facebook || facebook;
    instagram = serverCachedConfigs.instagram || instagram;
    linkedin = serverCachedConfigs.linkedin || linkedin;
    address = serverCachedConfigs.address || address;
    phone = serverCachedConfigs.phone || phone;
    email = serverCachedConfigs.email || email;
    industrialCenters = serverCachedConfigs.industrialCenters || industrialCenters;
  } else if (process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || process.env.NODE_ENV === 'development') {
    try {
      const fetchPromise = sql`SELECT key, value FROM techsol_config`;
      const timeoutPromise = new Promise<null>((_, reject) => 
        setTimeout(() => reject(new Error('Timeout connecting to database')), 4000)
      );

      const configs = await Promise.race([fetchPromise, timeoutPromise]);
      if (configs && Array.isArray(configs)) {
        const mapped: Record<string, string> = {};
        configs.forEach((item: { key: string; value: string }) => {
          if (item.key === 'social_facebook' && item.value?.trim()) facebook = mapped.facebook = item.value.trim();
          if (item.key === 'social_instagram' && item.value?.trim()) instagram = mapped.instagram = item.value.trim();
          if (item.key === 'social_linkedin' && item.value?.trim()) linkedin = mapped.linkedin = item.value.trim();
          if (item.key === 'contact_address' && item.value?.trim()) address = mapped.address = item.value.trim();
          if (item.key === 'contact_phone' && item.value?.trim()) phone = mapped.phone = item.value.trim();
          if (item.key === 'contact_email' && item.value?.trim()) email = mapped.email = item.value.trim();
          if (item.key === 'contact_industrial_centers' && item.value?.trim()) industrialCenters = mapped.industrialCenters = item.value.trim();
        });
        serverCachedConfigs = mapped;
        serverLastFetched = now;
      }
    } catch (err) {
      console.warn("DB config fetch fallback inside layout:", err instanceof Error ? err.message : err);
    }
  }

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} overflow-x-clip w-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(GLOBAL_SCHEMA_GRAPH).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      {process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_GTM_ID && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      )}
      <body className="bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col font-sans selection:bg-amber-500 selection:text-white overflow-x-clip w-full">
        
        {/* Responsive Navigation Navbar */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 bg-slate-50 flex flex-col justify-start">
          {children}
        </main>

        {/* Full-site Floating AI Support Agent */}
        <Chatbot />

        {/* Scroll To Top button */}
        <ScrollToTop />

        {/* Corporate Footer with Social icons, Quick links and contact details */}
        <footer className="bg-white text-slate-700 py-12 px-4 sm:px-8 border-t border-slate-200 select-text">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-sm">
            
            {/* Info Col (4 Cols) */}
            <div className="md:col-span-4 space-y-5">
              <Logo size="lg" className="brightness-100 contrast-100 grayscale-0 invert-0" />
              <p className="text-xs text-slate-600 leading-relaxed font-sans max-w-sm">
                {ENTITY_SUMMARY}
              </p>
              
              {/* Social Media icons with minimum 44x44px touch targets */}
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href={facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 flex items-center justify-center bg-slate-50 hover:bg-amber-600 text-slate-700 hover:text-white transition-all rounded-lg border border-slate-200 hover:border-amber-600 shadow-xs"
                  id="footer-social-fb"
                  aria-label="Facebook Link"
                >
                  <Facebook className="h-4.5 w-4.5" />
                </a>
                <a 
                  href={instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 flex items-center justify-center bg-slate-50 hover:bg-amber-600 text-slate-700 hover:text-white transition-all rounded-lg border border-slate-200 hover:border-amber-600 shadow-xs"
                  id="footer-social-ig"
                  aria-label="Instagram Link"
                >
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a 
                  href={linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 flex items-center justify-center bg-slate-50 hover:bg-amber-600 text-slate-700 hover:text-white transition-all rounded-lg border border-slate-200 hover:border-amber-600 shadow-xs"
                  id="footer-social-ln"
                  aria-label="LinkedIn Link"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>

            {/* Quick Links (3 Cols) */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-900">
                Quick Navigation
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
                <li>
                  <Link href="/" className="hover:text-amber-600 hover:underline transition-colors py-1 block">
                    &raquo; Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-amber-600 hover:underline transition-colors py-1 block">
                    &raquo; About Techsol (Est. 2014)
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-amber-600 hover:underline transition-colors py-1 block">
                    &raquo; Turnkey Factory &amp; Mill Services
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-amber-600 hover:underline transition-colors py-1 block">
                    &raquo; Food Flavours &amp; Machinery Catalog
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="hover:text-amber-600 hover:underline transition-colors py-1 block">
                    &raquo; Industrial Insights &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-amber-600 hover:underline transition-colors py-1 block">
                    &raquo; Request Quote / Custom Samples
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contacts Col (5 Cols) with Server + Client Live Auto-Sync */}
            <FooterHeadquarters 
              initialAddress={address}
              initialPhone={phone}
              initialEmail={email}
              initialIndustrialCenters={industrialCenters}
            />

          </div>

          <div className="max-w-7xl mx-auto border-t border-slate-200 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <div>
              &copy; 2026 Techsol International, Nepal. All rights registered reserved.
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
