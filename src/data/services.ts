export type ServiceCategoryKey =
  | "Creative Production"
  | "Web & Digital"
  | "Branding & Strategy"
  | "Education & Specialized";

export interface FeaturedServiceItem {
  id: string;
  title: string;
  description: string;
  categoryKey: ServiceCategoryKey;
  anchorId: string;
}

export interface ServiceDetailItem {
  number: number;
  id: string;
  title: string;
  description: string;
  categoryKey: ServiceCategoryKey;
  note?: string;
}

export interface ServiceCategoryGroup {
  code: string;
  key: ServiceCategoryKey;
  heading: string;
  subtitle: string;
  items: ServiceDetailItem[];
}

export interface InDevelopmentItem {
  title: string;
  description: string;
  status: "In Development";
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface WhyDigiproItem {
  title: string;
  description: string;
}

export const SERVICE_FILTERS: Array<"All Services" | ServiceCategoryKey> = [
  "All Services",
  "Creative Production",
  "Web & Digital",
  "Branding & Strategy",
  "Education & Specialized",
];

export const FEATURED_SERVICES: FeaturedServiceItem[] = [
  {
    id: "01",
    title: "Video & Cinematic Production",
    description:
      "Produksi video promosi, company profile, dokumentasi, dan storytelling yang dikemas secara profesional.",
    categoryKey: "Creative Production",
    anchorId: "category-creative-production",
  },
  {
    id: "02",
    title: "Website & Digital Development",
    description:
      "Pengembangan website, aplikasi, dan sistem digital yang dirancang sesuai kebutuhan operasional bisnis.",
    categoryKey: "Web & Digital",
    anchorId: "category-web-digital",
  },
  {
    id: "03",
    title: "Commercial Photography",
    description:
      "Fotografi produk, katalog, dan materi visual untuk mendukung kebutuhan pemasaran brand.",
    categoryKey: "Creative Production",
    anchorId: "service-commercial-photography",
  },
  {
    id: "04",
    title: "AI Creative Studio",
    description:
      "Produksi konten visual berbantuan AI, integrasi sistem cerdas, hingga otomasi alur kerja kreatif.",
    categoryKey: "Education & Specialized",
    anchorId: "category-education-specialized",
  },
  {
    id: "05",
    title: "Branding & Creative Strategy",
    description:
      "Pengembangan identitas visual, materi kampanye, dan strategi komunikasi brand.",
    categoryKey: "Branding & Strategy",
    anchorId: "category-branding-strategy",
  },
  {
    id: "06",
    title: "Executive Personal Branding",
    description:
      "Pengembangan identitas dan konten profesional untuk founder, business owner, dan eksekutif.",
    categoryKey: "Branding & Strategy",
    anchorId: "service-executive-personal-branding",
  },
];

export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    code: "CATEGORY 01",
    key: "Creative Production",
    heading: "CREATIVE & VISUAL PRODUCTION",
    subtitle:
      "Produksi audio-visual dan fotografi komersial oleh tim inti bersama jaringan spesialis produksi.",
    items: [
      {
        number: 1,
        id: "service-commercial-video-production",
        title: "Commercial Video Production",
        description:
          "Produksi video promosi produk, brand campaign, dan kebutuhan pemasaran komersial.",
        categoryKey: "Creative Production",
      },
      {
        number: 2,
        id: "service-company-profile-video",
        title: "Company Profile Video",
        description:
          "Video profil untuk perusahaan, instansi pemerintah, lembaga pendidikan, dan organisasi.",
        categoryKey: "Creative Production",
      },
      {
        number: 3,
        id: "service-event-documentation",
        title: "Event Documentation",
        description:
          "Dokumentasi foto dan video untuk kegiatan perusahaan, acara resmi, seminar, sekolah, dan kegiatan institusional.",
        categoryKey: "Creative Production",
      },
      {
        number: 4,
        id: "service-product-photography",
        title: "Product Photography",
        description:
          "Foto katalog, e-commerce, marketplace, F&B, fashion, kosmetik, dan kebutuhan visual produk lainnya.",
        categoryKey: "Creative Production",
      },
      {
        number: 5,
        id: "service-commercial-photography",
        title: "Commercial Photography",
        description:
          "Fotografi untuk keperluan branding, profil usaha, kampanye, dan komunikasi perusahaan.",
        categoryKey: "Creative Production",
      },
      {
        number: 6,
        id: "service-ai-cinematic-storytelling",
        title: "AI Cinematic & Storytelling",
        description:
          "Video berbasis AI untuk storytelling, konten promosi, visualisasi sejarah, dan kebutuhan edukasi.",
        categoryKey: "Creative Production",
      },
      {
        number: 7,
        id: "service-motion-graphics-vfx",
        title: "Motion Graphics & Visual Effects",
        description:
          "Produksi motion graphics, compositing, visual effects, dan elemen grafis bergerak.",
        categoryKey: "Creative Production",
      },
      {
        number: 8,
        id: "service-2d-3d-animation",
        title: "2D & 3D Animation",
        description:
          "Animasi dua dan tiga dimensi untuk keperluan komersial, edukasi, visualisasi produk, dan kampanye kreatif.",
        categoryKey: "Creative Production",
      },
      {
        number: 9,
        id: "service-educational-institutional-video",
        title: "Educational & Institutional Video",
        description:
          "Konten pembelajaran, video sosialisasi, profil sekolah, kampanye publik, dan materi komunikasi institusi.",
        categoryKey: "Creative Production",
      },
    ],
  },
  {
    code: "CATEGORY 02",
    key: "Web & Digital",
    heading: "WEB & DIGITAL SOLUTIONS",
    subtitle:
      "Pengembangan website, sistem bisnis, konversi antarmuka UI/UX, dan optimasi performa teknis.",
    items: [
      {
        number: 10,
        id: "service-corporate-website-development",
        title: "Corporate Website Development",
        description:
          "Pengembangan website profesional untuk memperkenalkan perusahaan, layanan, produk, dan informasi bisnis.",
        categoryKey: "Web & Digital",
      },
      {
        number: 11,
        id: "service-landing-page-development",
        title: "Landing Page Development",
        description:
          "Halaman digital untuk promosi, campaign, produk baru, dan kebutuhan konversi yang terukur.",
        categoryKey: "Web & Digital",
      },
      {
        number: 12,
        id: "service-figma-to-nextjs",
        title: "UI/UX & Design-to-Web Conversion",
        description:
          "Implementasi desain Figma maupun prototipe UI/UX menjadi kode Next.js dan React yang rapi, responsif, dan presisi.",
        categoryKey: "Web & Digital",
      },
      {
        number: 13,
        id: "service-custom-web-application",
        title: "Custom Web Application",
        description:
          "Pengembangan aplikasi berbasis web dan platform SaaS sesuai kebutuhan operasional organisasi.",
        categoryKey: "Web & Digital",
      },
      {
        number: 14,
        id: "service-mobile-application-development",
        title: "Mobile Application Development",
        description:
          "Pengembangan aplikasi Android dan iOS sesuai scope dan kebutuhan teknis proyek.",
        categoryKey: "Web & Digital",
      },
      {
        number: 15,
        id: "service-business-management-systems",
        title: "Business Management Systems",
        description:
          "Pengembangan sistem pendaftaran, administrasi, dashboard, keuangan, katalog, dan kebutuhan internal bisnis.",
        categoryKey: "Web & Digital",
      },
      {
        number: 16,
        id: "service-performance-maintenance",
        title: "Website Maintenance & Performance",
        description:
          "Pemeliharaan berkala, optimasi kecepatan muat dan Core Web Vitals, perbaikan bug SSR, serta dukungan teknis sesuai kontrak.",
        categoryKey: "Web & Digital",
      },
      {
        number: 17,
        id: "service-system-integration",
        title: "System Integration",
        description:
          "Pengembangan integrasi sistem atau layanan pihak ketiga berdasarkan kompatibilitas teknis dan kebutuhan proyek.",
        categoryKey: "Web & Digital",
      },
    ],
  },
  {
    code: "CATEGORY 03",
    key: "Branding & Strategy",
    heading: "BRANDING & CREATIVE STRATEGY",
    subtitle:
      "Penguatan identitas merek, posisi komunikasi, dan konsultasi arah kreatif untuk organisasi dan pimpinan usaha.",
    items: [
      {
        number: 18,
        id: "service-brand-identity-graphic-design",
        title: "Brand Identity & Graphic Design",
        description:
          "Pembuatan logo, identitas visual, brand guideline, desain grafis, kemasan, dan materi komunikasi.",
        categoryKey: "Branding & Strategy",
      },
      {
        number: 19,
        id: "service-digital-advertising-campaign",
        title: "Digital Advertising & Campaign",
        description:
          "Pengembangan materi iklan, konsep kampanye, dan dukungan pengelolaan digital advertising sesuai scope.",
        categoryKey: "Branding & Strategy",
      },
      {
        number: 20,
        id: "service-executive-personal-branding",
        title: "Executive Personal Branding",
        description:
          "Strategi positioning, storytelling, content planning, dan produksi konten untuk founder, CEO, business owner, dan profesional.",
        categoryKey: "Branding & Strategy",
      },
      {
        number: 21,
        id: "service-social-media-management",
        title: "Social Media Management",
        description:
          "Pengelolaan media sosial secara selektif untuk perusahaan besar dan instansi dengan kebutuhan komunikasi yang terstruktur.",
        categoryKey: "Branding & Strategy",
        note: "Tersedia secara selektif untuk perusahaan besar dan instansi terstruktur.",
      },
      {
        number: 22,
        id: "service-creative-consulting",
        title: "Creative Consulting",
        description:
          "Konsultasi konsep kreatif, arah komunikasi visual, kebutuhan produksi, dan perencanaan proyek digital.",
        categoryKey: "Branding & Strategy",
      },
    ],
  },
  {
    code: "CATEGORY 04",
    key: "Education & Specialized",
    heading: "EDUCATION & SPECIALIZED SERVICES",
    subtitle:
      "Pengembangan AI spesialis, otomasi alur kerja, produksi AI terkurasi, serta pelatihan keterampilan digital.",
    items: [
      {
        number: 23,
        id: "service-ai-specialist-integration",
        title: "AI Specialist & Custom Integration",
        description:
          "Perancangan asisten AI, integrasi model bahasa (LLM) dan basis pengetahuan bisnis dengan arsitektur keamanan sisi server.",
        categoryKey: "Education & Specialized",
      },
      {
        number: 24,
        id: "service-ai-workflow-automation",
        title: "AI Workflow & Content Automation",
        description:
          "Otomasi alur kerja berulang, orkestrasi API, hingga sistem penjadwalan dan distribusi konten multi-platform.",
        categoryKey: "Education & Specialized",
      },
      {
        number: 25,
        id: "service-ai-studio-production",
        title: "AI Studio Production",
        description:
          "Layanan produksi khusus berbantuan AI, mencakup konsep, scripting, storyboard, visual generation, voice-over, editing, dan quality control.",
        categoryKey: "Education & Specialized",
      },
      {
        number: 26,
        id: "service-creative-education-workshops",
        title: "Creative Education & Workshops",
        description:
          "Pelatihan dan workshop mengenai teknologi kreatif, produksi konten, editing, AI, dan keterampilan digital sesuai kompetensi tim.",
        categoryKey: "Education & Specialized",
      },
      {
        number: 27,
        id: "service-digital-learning-content",
        title: "Digital Learning Content",
        description:
          "Pengembangan materi pembelajaran dalam format video, animasi, dan media visual digital.",
        categoryKey: "Education & Specialized",
      },
    ],
  },
];

export const IN_DEVELOPMENT_ITEMS: InDevelopmentItem[] = [
  {
    title: "Digital Invitation Platform",
    description:
      "Platform undangan digital berbasis web yang direncanakan untuk bekerja sama dengan studio foto dan vendor pernikahan.",
    status: "In Development",
  },
  {
    title: "Self-Photo Studio",
    description:
      "Konsep layanan studio foto mandiri yang masih dalam tahap pengembangan.",
    status: "In Development",
  },
  {
    title: "Live & Content Studio",
    description:
      "Konsep fasilitas produksi live streaming dan konten studio yang masih dalam perencanaan.",
    status: "In Development",
  },
];

export const HOW_WE_WORK_STEPS: ProcessStepItem[] = [
  {
    step: "01",
    title: "Discovery",
    description: "Memahami kebutuhan dan tujuan proyek.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Menyusun konsep, ruang lingkup, jadwal, dan penawaran.",
  },
  {
    step: "03",
    title: "Production",
    description: "Melaksanakan pekerjaan bersama tim dan spesialis yang sesuai.",
  },
  {
    step: "04",
    title: "Review & Quality Control",
    description: "Memeriksa hasil dan melakukan revisi berdasarkan kesepakatan.",
  },
  {
    step: "05",
    title: "Delivery & Support",
    description: "Menyerahkan hasil pekerjaan serta menyediakan dukungan sesuai kontrak.",
  },
];

export const WHY_DIGIPRO_POINTS: WhyDigiproItem[] = [
  {
    title: "Integrated Creative & Digital Solutions",
    description:
      "Satu mitra untuk menyelaraskan kebutuhan produksi visual, branding, hingga sistem digital agar konsisten dari konsep hingga rilis.",
  },
  {
    title: "Experienced Specialist Network",
    description:
      "Dikerjakan oleh tim inti bersama jaringan spesialis di bidang sinematografi, desain, rekayasa web, dan AI sesuai kebutuhan proyek.",
  },
  {
    title: "Clear Scope & Professional Workflow",
    description:
      "Setiap proyek diawali kesepakatan ruang lingkup, jadwal pengerjaan, dan tahapan revisi yang terukur.",
  },
  {
    title: "Responsible Use of AI Technology",
    description:
      "Pemanfaatan teknologi AI dilakukan sebagai alat bantu produksi yang terarah dan selalu melalui kurasi serta quality control manusia.",
  },
];
