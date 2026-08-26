"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/icons/ArrowUpRight";
import { MapPin } from "@phosphor-icons/react/dist/icons/MapPin";
import { Link } from "@/i18n/navigation";
import type { Locale, OutletCard } from "@/lib/content/types";

export type FinderOutlet = Pick<OutletCard, "slug" | "name" | "city" | "cityKey"> & {
  address: string;
  hours: string;
  mapsUrl: string;
  hasPrivateRoom: boolean;
};

const copy = {
  id: {
    title: "Temukan titik yang paling pas.",
    body: "Pilih kota, periksa jam buka, lalu lanjutkan ke Maps atau detail outlet.",
    all: "Semua",
    hours: "Jam buka",
    maps: "Buka Maps",
    details: "Detail outlet",
    privateRoom: "Ruang private",
    allLocations: "Jelajahi semua lokasi",
  },
  en: {
    title: "Find the point that fits.",
    body: "Choose a city, check opening hours, then continue to Maps or the outlet details.",
    all: "All",
    hours: "Opening hours",
    maps: "Open Maps",
    details: "Outlet details",
    privateRoom: "Private room",
    allLocations: "Explore all locations",
  },
} as const;

export function OutletFinder({
  locale,
  outlets,
}: {
  locale: Locale;
  outlets: FinderOutlet[];
}) {
  const t = copy[locale];
  const [activeCity, setActiveCity] = useState<"all" | OutletCard["cityKey"]>("all");
  const filtered =
    activeCity === "all"
      ? outlets
      : outlets.filter((outlet) => outlet.cityKey === activeCity);
  const filters = [
    { key: "all", label: t.all },
    { key: "bali", label: "Bali" },
    { key: "jakarta", label: "Jakarta" },
    { key: "medan", label: "Medan" },
  ] as const;

  return (
    <section className="bg-sand px-5 py-20 sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[90rem]">
        <h2 className="max-w-[11ch] font-display text-[clamp(3.1rem,5.8vw,6.2rem)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
          {t.title}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/64 sm:text-lg">
          {t.body}
        </p>

        <div
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label={locale === "id" ? "Filter kota" : "Filter by city"}
        >
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              aria-pressed={activeCity === filter.key}
              onClick={() => setActiveCity(filter.key)}
              className={`min-h-11 shrink-0 border px-5 text-sm font-bold transition-colors ${
                activeCity === filter.key
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/18 text-ink/64 hover:border-ink/46 hover:text-ink"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-4">
          {filtered.map((outlet) => (
            <article
              key={outlet.slug}
              className="border border-ink/10 bg-sand p-6 sm:p-7"
            >
              <div className="flex min-h-14 items-start justify-between gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brick">
                    {outlet.city}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">
                    {outlet.name}
                  </h3>
                </div>
                {outlet.hasPrivateRoom ? (
                  <span className="max-w-24 text-right text-[0.68rem] font-semibold leading-tight text-olive">
                    {t.privateRoom}
                  </span>
                ) : null}
              </div>
              <p className="mt-5 min-h-10 text-sm leading-relaxed text-ink/58">
                {outlet.address}
              </p>
              <p className="mt-4 text-xs text-ink/46">
                {t.hours}: {outlet.hours}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="outlet_finder_maps"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brick"
                >
                  <MapPin aria-hidden="true" size={16} />
                  {t.maps}
                </a>
                <Link
                  href={`/locations/${outlet.slug}`}
                  data-event="outlet_finder_detail"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink"
                >
                  {t.details}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/locations"
            data-event="outlet_finder_all"
            className="inline-flex min-h-12 items-center bg-brick px-6 text-sm font-bold text-paper transition-[background-color,transform] hover:bg-brick-light active:translate-y-px"
          >
            {t.allLocations}
          </Link>
        </div>
      </div>
    </section>
  );
}
