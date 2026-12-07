import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services | DigiPro Project — Creative Technology & Digital Production Agency",
  description:
    "Layanan lengkap DigiPro Project: produksi video sinematik, fotografi komersial, pengembangan website & aplikasi, AI creative studio, branding, dan edukasi digital untuk kebutuhan B2B & institusi.",
  alternates: { canonical: "https://digital-production.vercel.app/services" },
  openGraph: {
    title: "Our Services | DigiPro Project",
    description:
      "Creative Solutions. Digital Possibilities. Produksi visual, pengembangan web & sistem digital, AI studio, dan strategi brand oleh DigiPro Project.",
    type: "website",
    url: "https://digital-production.vercel.app/services",
    siteName: "DigiPro Project",
    images: [
      {
        url: "https://digital-production.vercel.app/hero-bg.jpg",
        width: 2000,
        height: 1333,
        alt: "DigiPro Project — Creative Technology & Digital Production Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | DigiPro Project",
    description:
      "Creative Solutions. Digital Possibilities. Layanan produksi visual, website & sistem digital, strategi brand, dan AI production.",
    images: ["https://digital-production.vercel.app/hero-bg.jpg"],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
