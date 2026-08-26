import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllOutlets, getOutlet } from "@/lib/content/getPageData";
import {
  OutletHero,
  OutletStory,
  OutletGallery,
  OutletInfoBar,
  OutletFacilities,
} from "@/components/outlet-detail";
import type { Locale } from "@/lib/content/types";

type Params = Promise<{ slug: string; locale: string }>;

export async function generateStaticParams() {
  const outlets = await getAllOutlets("id");
  return outlets.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const outlet = await getOutlet(locale as "id" | "en", slug);
  if (!outlet) return {};

  return {
    title: `${outlet.name}, .TEMU Coffee & Roastery`,
    description: outlet.tagline,
    alternates: {
      canonical: `/${locale}/locations/${slug}`,
      languages: {
        id: `/id/locations/${slug}`,
        en: `/en/locations/${slug}`,
      },
    },
    openGraph: {
      title: `${outlet.name}, .TEMU Coffee & Roastery`,
      description: outlet.tagline,
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [{ url: outlet.heroImage.src, alt: outlet.heroImage.alt }],
    },
  };
}

export default async function OutletDetailPage({ params }: { params: Params }) {
  const { slug, locale } = await params;
  const activeLocale = locale as Locale;
  const outlet = await getOutlet(activeLocale, slug);
  if (!outlet) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: outlet.name,
    description: outlet.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: outlet.address,
      addressLocality: outlet.city,
      addressCountry: "ID",
    },
    url: `https://titiktemu-revamp.vercel.app/${locale}/locations/${slug}`,
    telephone: `+${outlet.whatsapp}`,
    openingHours: outlet.hours,
    hasMap: outlet.mapsUrl,
    image: outlet.heroImage.src,
    priceRange: "$$",
    servesCuisine: ["Coffee", "Indonesian"],
  };

  return (
    <>
      <OutletHero outlet={outlet} />
      <OutletStory outlet={outlet} />
      <OutletGallery outlet={outlet} locale={activeLocale} />
      <OutletInfoBar outlet={outlet} locale={activeLocale} />
      <OutletFacilities outlet={outlet} locale={activeLocale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
