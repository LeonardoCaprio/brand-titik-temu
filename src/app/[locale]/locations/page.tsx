import type { Metadata } from "next";
import { getLocationsPage } from "@/lib/content/getPageData";
import { OutletCard } from "@/components/outlet-card";
import { Reveal } from "@/components/reveal";
import type { Locale } from "@/lib/content/types";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";
  return {
    title: isId ? "Lokasi .TEMU di Indonesia" : ".TEMU Locations in Indonesia",
    description: isId
      ? "Temukan Titik Temu di Bali, Jakarta, dan Medan, lengkap dengan karakter setiap ruang."
      : "Find Titik Temu across Bali, Jakarta, and Medan, each shaped by its own local character.",
    alternates: {
      canonical: `/${locale}/locations`,
      languages: { id: "/id/locations", en: "/en/locations" },
    },
  };
}

export default async function LocationsPage({ params }: { params: Params }) {
  const { locale } = await params;
  const activeLocale = locale as Locale;
  const locations = await getLocationsPage(activeLocale);
  const total = locations.cities.reduce((sum, city) => sum + city.outlets.length, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: activeLocale === "id" ? "Lokasi .TEMU" : ".TEMU Locations",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: total,
      itemListElement: locations.cities.flatMap((city) =>
        city.outlets.map((outlet) => ({
          "@type": "ListItem",
          name: outlet.name,
          url: `https://titiktemu-revamp.vercel.app/${activeLocale}/locations/${outlet.slug}`,
        })),
      ),
    },
  };

  return (
    <>
      <section className="bg-olive px-5 py-20 text-paper sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[90rem]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/58">
            {locations.label}
          </p>
          <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(3.8rem,7.5vw,8rem)] font-medium leading-[0.84] tracking-[-0.045em]">
            {locations.title.join(" ")} {locations.highlight}
          </h1>
          <div className="mt-10 grid gap-6 border-t border-paper/22 pt-7 md:grid-cols-12">
            <p className="max-w-2xl text-base leading-relaxed text-paper/72 md:col-span-7 md:text-lg">
              {locations.intro}
            </p>
            <p className="font-display text-5xl text-paper md:col-span-3 md:col-start-10 md:text-right">
              {String(total).padStart(2, "0")}
              <span className="ml-2 align-middle font-body text-xs uppercase tracking-[0.18em] text-paper/50">
                {activeLocale === "id" ? "outlet" : "locations"}
              </span>
            </p>
          </div>
        </div>
      </section>

      <nav
        className="sticky top-16 z-30 border-b border-ink/14 bg-paper/94 px-5 backdrop-blur sm:px-8 lg:px-12"
        aria-label={activeLocale === "id" ? "Pilih kota" : "Choose a city"}
      >
        <div className="mx-auto flex max-w-[90rem] gap-7 overflow-x-auto">
          {locations.cities.map((city) => (
            <a
              key={city.key}
              href={`#${city.key}`}
              className="inline-flex min-h-12 shrink-0 items-center text-sm font-bold text-ink/64 hover:text-brick"
            >
              {city.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 md:pb-36 lg:px-12">
        {locations.cities.map((city, cityIndex) => (
          <section
            key={city.key}
            id={city.key}
            className="scroll-mt-32 border-b border-ink/14 py-20 last:border-b-0 md:py-28"
          >
            <div className="grid gap-9 md:grid-cols-12">
              <Reveal className="md:col-span-3">
                <p className="font-display text-5xl font-medium text-brick">
                  0{cityIndex + 1}
                </p>
                <h2 className="mt-3 font-display text-4xl font-medium text-ink">
                  {city.name}
                </h2>
                <p className="mt-3 text-sm text-ink/52">
                  {city.outlets.length} {activeLocale === "id" ? "outlet" : "locations"}
                </p>
              </Reveal>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-4 md:col-span-9">
                {city.outlets.map((outlet, index) => (
                  <Reveal key={outlet.slug} className="h-full" delay={index * 0.04}>
                    <OutletCard outlet={outlet} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
