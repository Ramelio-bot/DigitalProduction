import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { jsonLdContent } from "@/lib/csp-hash";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digital-production.vercel.app"),
  title: {
    default: "Digipro | Creative-Tech Agency",
    template: "%s | Digipro",
  },
  description: "High-end international-standard agency focusing on Video Production, Photography, App Development, Web Solutions, AI Specialist, and AI Automation.",
  alternates: {
    canonical: "https://digital-production.vercel.app",
  },
  openGraph: {
    title: "Digipro | Creative-Tech Agency",
    description: "High-end international-standard agency focusing on Video Production, Photography, App Development, Web Solutions, AI Specialist, and AI Automation.",
    url: "https://digital-production.vercel.app",
    siteName: "Digipro International",
    type: "website",
    images: [
      {
        url: "https://digital-production.vercel.app/hero-bg.jpg",
        width: 2000,
        height: 1333,
        alt: "Digipro International — Creative-Tech Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digipro | Creative-Tech Agency",
    description: "High-end international-standard agency focusing on Video Production, Photography, App Development, Web Solutions, AI Specialist, and AI Automation.",
    images: ["https://digital-production.vercel.app/hero-bg.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdContent }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded"
        >
          Skip to content
        </a>
        <CustomCursor />
        <SmoothScroll>
          <Navbar />

          <main id="main-content" className="flex-grow pt-20">
            <PageTransition>
              {children}
            </PageTransition>
          </main>

          <footer className="py-32 border-t hairline-border bg-white px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
              <div className="md:col-span-2 space-y-8">
                <div className="text-3xl font-serif italic tracking-tighter uppercase font-bold flex items-baseline">
                  Digipro
                  <Link href="/login" className="cursor-default text-inherit hover:text-inherit opacity-90 transition-opacity" title="Restricted Area">.</Link>
                </div>
                <p className="text-muted max-w-sm text-sm leading-relaxed">
                  Creative media & technology agency based in Salatiga, Central Java. Blending cinematic visual storytelling with modern software engineering.
                </p>
                <div className="pt-2 text-[10px] uppercase tracking-[0.25em] font-bold text-accent">
                  CREATE. DEVELOP. INNOVATE.
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-[10px] uppercase tracking-widest font-bold">Navigation</h2>
                <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest">
                  <li><Link href="/work" className="hover:text-muted transition-colors">Work</Link></li>
                  <li><Link href="/services" className="hover:text-muted transition-colors">Services</Link></li>
                  <li><Link href="/capabilities" className="hover:text-muted transition-colors">Capabilities</Link></li>
                  <li><Link href="/studio" className="hover:text-muted transition-colors">Studio</Link></li>
                  <li><Link href="/contact" className="hover:text-muted transition-colors">Contact</Link></li>
                </ul>
              </div>

              <div className="space-y-8">
                <h2 className="text-[10px] uppercase tracking-widest font-bold">Social</h2>
                <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest">
                  <li><a href="https://instagram.com/digipro.salatiga" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-muted transition-colors">Instagram</a></li>
                  <li><a href="https://www.linkedin.com/in/danielraditya" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-muted transition-colors">LinkedIn</a></li>
                  <li><a href="https://www.fiverr.com/ramelio" target="_blank" rel="noopener noreferrer" aria-label="Fiverr Storefront" className="hover:text-muted transition-colors">Fiverr</a></li>
                </ul>
              </div>
            </div>

            <div className="max-w-7xl mx-auto mt-32 pt-12 border-t hairline-border flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-muted relative">
              <p>© 2026 Digipro International. All Rights Reserved.</p>
              <div className="flex space-x-12 mt-8 md:mt-0">
                <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-accent">Terms of Service</Link>
              </div>

              {/* Hidden Admin Login Logo */}
              <div className="absolute right-0 bottom-0 translate-y-full pt-8 pb-2">
                <Link href="/login" aria-label="Administrative access" className="opacity-0 hover:opacity-10 transition-opacity duration-700 cursor-default">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2L2 7l10 5 10-5-10-5Z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </Link>
              </div>
            </div>
          </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}
