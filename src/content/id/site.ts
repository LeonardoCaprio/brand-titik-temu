import type { SiteData } from "@/lib/content/types";

export const site: SiteData = {
  brand: {
    name: ".TEMU",
    mark: ".",
    tagline: "Coffee & Roastery",
  },
  nav: [
    { label: "Beranda", href: "/" },
    { label: "Lokasi", href: "/locations" },
    { label: "Cerita", href: "/story" },
    { label: "Roastery", href: "/roastery" },
    { label: "Menu", href: "/menu" },
    { label: "Events", href: "/events" },
  ],
  footer: {
    note: "Titik temu para kreator. Kopi, makanan, dan ruang untuk berkumpul di Bali, Jakarta, dan Medan.",
    copyright: "© 2026 .TEMU Coffee & Roastery. All rights reserved.",
    whatsapp: "6285174318138",
    whatsappDisplay: "+62 851-7431-8138",
    instagram: "https://www.instagram.com/titiktemucoffee",
    instagramHandle: "@titiktemucoffee",
  },
  whatsapp: "6285174318138",
  siteUrl: "https://titiktemu-revamp.vercel.app",
  seo: {
    title: ".TEMU Coffee & Roastery, Titik Temu Para Kreator",
    description:
      "Specialty coffee roastery dengan outlet di Bali, Jakarta, dan Medan. Kopi Nusantara, makanan modern, dan ruang untuk berkumpul.",
  },
};
