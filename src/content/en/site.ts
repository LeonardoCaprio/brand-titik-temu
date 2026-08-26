import type { SiteData } from "@/lib/content/types";

export const site: SiteData = {
  brand: {
    name: ".TEMU",
    mark: ".",
    tagline: "Coffee & Roastery",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Locations", href: "/locations" },
    { label: "Story", href: "/story" },
    { label: "Roastery", href: "/roastery" },
    { label: "Menu", href: "/menu" },
    { label: "Events", href: "/events" },
  ],
  footer: {
    note: "A meeting point for creators. Coffee, food, and space to gather in Bali, Jakarta, and Medan.",
    copyright: "© 2026 .TEMU Coffee & Roastery. All rights reserved.",
    whatsapp: "6285174318138",
    whatsappDisplay: "+62 851-7431-8138",
    instagram: "https://www.instagram.com/titiktemucoffee",
    instagramHandle: "@titiktemucoffee",
  },
  whatsapp: "6285174318138",
  siteUrl: "https://titiktemu-revamp.vercel.app",
  seo: {
    title: ".TEMU Coffee & Roastery, A Meeting Point for Creators",
    description:
      "Specialty coffee roastery with outlets in Bali, Jakarta, and Medan. Nusantara coffee, modern food, and space to gather.",
  },
};
