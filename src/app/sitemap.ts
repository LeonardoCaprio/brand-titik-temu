import type { MetadataRoute } from "next";
import { getAllOutlets } from "@/lib/content/getPageData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = ["id", "en"];
  const baseUrl = "https://titiktemu-revamp.vercel.app";

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/locations", priority: 0.8 },
    { path: "/roastery", priority: 0.8 },
    { path: "/menu", priority: 0.8 },
    { path: "/story", priority: 0.8 },
    { path: "/events", priority: 0.8 },
  ];

  const outlets = await getAllOutlets("id");
  const outletRoutes = outlets.map((o) => ({
    path: `/locations/${o.slug}`,
    priority: 0.7,
  }));

  const allRoutes = [...staticRoutes, ...outletRoutes];

  return allRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${route.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route.priority,
      alternates: {
        languages: {
          id: `${baseUrl}/id${route.path}`,
          en: `${baseUrl}/en${route.path}`,
        },
      },
    })),
  );
}
