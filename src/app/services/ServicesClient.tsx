"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, Users, Workflow } from "lucide-react";
import {
  FEATURED_SERVICES,
  HOW_WE_WORK_STEPS,
  IN_DEVELOPMENT_ITEMS,
  SERVICE_CATEGORIES,
  SERVICE_FILTERS,
  WHY_DIGIPRO_POINTS,
  type ServiceCategoryKey,
} from "@/data/services";

const WHY_ICONS = [Layers, Users, Workflow, ShieldCheck] as const;

const CATEGORY_TO_CONTACT_SERVICE: Record<ServiceCategoryKey, string> = {
  "Creative Production": "Video Production",
  "Web & Digital": "Web Solutions",
  "Branding & Strategy": "Full Creative-Tech Suite",
  "Education & Specialized": "AI Specialist",
};

export default function ServicesClient() {
  const [selectedFilter, setSelectedFilter] = useState<"All Services" | ServiceCategoryKey>(
    "All Services"
  );
  const shouldReduceMotion = useReducedMotion();

  const handleFeaturedClick = (anchorId: string) => {
    setSelectedFilter("All Services");
    window.setTimeout(() => {
      const target = document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }, 50);
  };

  const visibleCategories = useMemo(() => {
    if (selectedFilter === "All Services") return SERVICE_CATEGORIES;
    return SERVICE_CATEGORIES.filter((cat) => cat.key === selectedFilter);
  }, [selectedFilter]);

  return (
    <div className="bg-background text-foreground">
      {/* 1. SERVICES HERO */}
      <section className="border-b hairline-border bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
              className="lg:col-span-7 space-y-8"
            >
              <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-muted block">
                OUR SERVICES
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-serif leading-[0.9] tracking-tight">
                Creative Solutions.
                <br />
                <span className="italic font-normal">Digital Possibilities.</span>
              </h1>

              <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl">
                Dari kebutuhan produksi visual hingga pengembangan teknologi, DigiPro membantu mewujudkan ide menjadi solusi kreatif dan digital yang sesuai dengan tujuan bisnis Anda.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="#featured-services"
                  className="px-8 py-4 bg-accent text-white text-xs uppercase tracking-[0.25em] font-bold hover:bg-muted transition-colors rounded-sm inline-flex items-center justify-center gap-3"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white hairline-border text-accent text-xs uppercase tracking-[0.25em] font-bold hover:bg-[#F5F7FA] transition-colors rounded-sm inline-flex items-center justify-center gap-3"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="bg-[#F5F7FA] hairline-border p-3">
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image
                    src="/studio/studio-gear.jpg"
                    alt="Ilustrasi perangkat kamera dan lensa produksi kreatif"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span>Visual Production & Engineering Desk</span>
                  <span>Creative-Tech Studio</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SERVICES (01-06) */}
      <section id="featured-services" className="py-20 lg:py-28 px-6 border-b hairline-border bg-background scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 lg:mb-16">
            <div className="max-w-2xl space-y-4">
              <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-muted block">
                Featured Capabilities
              </span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                Core Pillars of <span className="italic">DigiPro Project.</span>
              </h2>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              Enam layanan unggulan yang dirancang untuk perusahaan, instansi, lembaga pendidikan, dan brand yang mengutamakan eksekusi rapi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white hairline-border flex flex-col justify-between transition-colors hover:border-foreground group"
              >
                <div>
                  {service.image ? (
                    <div className="relative aspect-[16/9] bg-[#F5F7FA] border-b hairline-border overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="px-8 pt-8 pb-4 border-b hairline-border bg-[#FAFAFA]">
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted">
                        {service.categoryKey}
                      </span>
                    </div>
                  )}

                  <div className="p-8 space-y-4">
                    <span className="text-xs font-bold tracking-[0.2em] text-muted block">
                      {service.id}
                    </span>
                    <h3 className="text-2xl font-serif leading-snug group-hover:italic transition-all">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-4 border-t hairline-border flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleFeaturedClick(service.anchorId)}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-bold text-accent hover:text-muted transition-colors cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <span className="text-[10px] uppercase tracking-widest text-muted">
                    Scope-Based
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICE CATEGORIES & 4. DETAILED SERVICE LIST (24 Services) */}
      <section id="service-catalog" className="py-20 lg:py-28 px-6 border-b hairline-border bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4 mb-12">
            <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-muted block">
              Full Service Catalog
            </span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Comprehensive <span className="italic">Service Scope.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Seluruh layanan dikerjakan oleh tim inti DigiPro bersama jaringan spesialis sesuai kompleksitas dan tujuan proyek. Hubungi kami untuk penentuan ruang lingkup kerja yang tepat.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <nav
            aria-label="Filter kategori layanan"
            className="flex flex-wrap items-center gap-2 sm:gap-3 pb-8 mb-14 border-b hairline-border"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  aria-pressed={isActive}
                  className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-bold rounded-sm transition-colors cursor-pointer ${
                    isActive
                      ? "bg-accent text-white"
                      : "bg-[#F5F7FA] text-muted hover:text-accent hover:bg-gray-200/70"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </nav>

          {/* Filtered Categories */}
          <div className="space-y-20">
            {visibleCategories.map((category) => {
              const sectionAnchorId =
                category.key === "Creative Production"
                  ? "category-creative-production"
                  : category.key === "Web & Digital"
                    ? "category-web-digital"
                    : category.key === "Branding & Strategy"
                      ? "category-branding-strategy"
                      : "category-education-specialized";

              return (
                <div key={category.code} id={sectionAnchorId} className="scroll-mt-28">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-8 border-b hairline-border">
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted block">
                        {category.code}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-serif tracking-tight">
                        {category.heading}
                      </h3>
                    </div>
                    <p className="text-sm text-muted max-w-lg leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.items.map((item) => (
                      <div
                        key={item.id}
                        id={item.id}
                        className="p-7 bg-[#FAFAFA] hairline-border hover:bg-white hover:border-foreground transition-colors flex flex-col justify-between scroll-mt-28"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold tracking-[0.2em] text-muted">
                              {String(item.number).padStart(2, "0")}
                            </span>
                            <span className="text-[10px] uppercase tracking-widest text-muted">
                              {category.key}
                            </span>
                          </div>
                          <h4 className="text-xl font-serif leading-snug text-foreground">
                            {item.title}
                          </h4>
                          <p className="text-sm text-muted leading-relaxed">
                            {item.description}
                          </p>
                          {item.note && (
                            <p className="text-xs text-foreground/80 pt-2 border-t hairline-border">
                              {item.note}
                            </p>
                          )}
                        </div>

                        <div className="pt-6 mt-6 border-t hairline-border">
                          <Link
                            href={`/contact?service=${encodeURIComponent(CATEGORY_TO_CONTACT_SERVICE[category.key])}`}
                            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-accent hover:text-muted transition-colors"
                          >
                            <span>Discuss Scope</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PRODUCTS & SOLUTIONS IN DEVELOPMENT */}
      <section className="py-16 lg:py-24 px-6 border-b hairline-border bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-muted block">
                Roadmap & Studio R&D
              </span>
              <h2 className="text-3xl md:text-4xl font-serif">
                Products & Solutions in Development
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
              Inisiatif produk dan fasilitas internal DigiPro yang saat ini masih berada dalam tahap riset dan pengembangan konsep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IN_DEVELOPMENT_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-7 bg-white hairline-border flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-1 bg-[#F5F7FA] hairline-border text-[10px] uppercase tracking-[0.2em] font-bold text-muted">
                    {item.status}
                  </span>
                  <h3 className="text-xl font-serif text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-muted pt-3 border-t hairline-border">
                  Konsep Dalam Tahap Pengembangan
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK (5 Stages) */}
      <section className="py-20 lg:py-28 px-6 border-b hairline-border bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl space-y-4 mb-16">
            <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-muted block">
              How We Work
            </span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              From Idea to <span className="italic">Execution.</span>
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {HOW_WE_WORK_STEPS.map((item) => (
              <li
                key={item.step}
                className="p-6 bg-[#FAFAFA] hairline-border flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="font-serif text-3xl italic font-bold text-accent block">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold uppercase tracking-wider text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. WHY DIGIPRO */}
      <section className="py-20 lg:py-28 px-6 border-b hairline-border bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.35em] font-bold text-muted block">
                Why DigiPro
              </span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                One Creative Partner.
                <br />
                <span className="italic">Multiple Solutions.</span>
              </h2>
              <p className="text-muted text-base leading-relaxed">
                DigiPro menggabungkan kreativitas, teknologi, dan jaringan spesialis untuk membantu klien menjalankan proyek secara lebih terarah.
              </p>

              <div className="pt-4">
                <div className="relative aspect-[16/10] bg-white hairline-border p-2">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src="/studio/studio-core.jpg"
                      alt="Ilustrasi ruang kerja studio minimalis modern"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_DIGIPRO_POINTS.map((point, index) => {
                const Icon = WHY_ICONS[index];
                return (
                  <div
                    key={point.title}
                    className="p-8 bg-white hairline-border space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="w-10 h-10 bg-[#F5F7FA] hairline-border flex items-center justify-center text-accent">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-xl font-serif text-foreground leading-snug">
                        {point.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{point.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA / PROJECT INQUIRY */}
      <section className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted block">
            CREATE. DEVELOP. INNOVATE.
          </span>
          <h2 className="text-4xl md:text-6xl font-serif leading-tight">
            Have a Project <span className="italic">in Mind?</span>
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Ceritakan kebutuhan Anda. Kami siap membantu merancang pendekatan kreatif dan digital yang sesuai dengan tujuan proyek.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-5 bg-accent text-white text-xs uppercase tracking-[0.25em] font-bold hover:bg-muted transition-colors rounded-sm inline-flex items-center justify-center gap-3"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="w-full sm:w-auto px-10 py-5 bg-white hairline-border text-accent text-xs uppercase tracking-[0.25em] font-bold hover:bg-[#F5F7FA] transition-colors rounded-sm inline-flex items-center justify-center gap-3"
            >
              <span>View Our Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-xs text-muted pt-4">
            Kontak langsung:{" "}
            <a
              href="mailto:digiprosalatiga@gmail.com"
              className="underline underline-offset-4 hover:text-accent transition-colors"
            >
              digiprosalatiga@gmail.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
