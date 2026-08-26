"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react/dist/icons/ArrowUpRight";
import { Link } from "@/i18n/navigation";
import type { Locale, OutletCard } from "@/lib/content/types";

type RegionalOutlet = Pick<OutletCard, "slug" | "name" | "cityKey">;

const regionalCopy = {
  id: {
    title: "Satu nilai. Tiga cara bertemu.",
    body: "Bali membuka cerita. Jakarta mempercepat ritmenya. Medan membawanya ke ruang heritage dan kopi Mandailing.",
    outletLabel: "Temukan di",
    allLocations: "Lihat semua outlet",
    regions: [
      {
        key: "bali",
        city: "Bali",
        title: "Ruang terbuka, percakapan yang melambat.",
        body: "Berawal di Seminyak, lalu hadir di Ubud. Cahaya tropis, meja komunal, dan ruang yang mengikuti cara Bali berkumpul.",
        image: "/images/concept/hero-seminyak-origin-v2.webp",
        alt: "Visual konsep suasana tropis Titik Temu Bali dengan percakapan di meja komunal",
        background: "#293226",
        objectPosition: "67% center",
      },
      {
        key: "jakarta",
        city: "Jakarta",
        title: "Energi kota, ruang untuk berhenti.",
        body: "Dari M Bloc hingga SCBD, Titik Temu merespons ritme kerja, komunitas kreatif, serta pertemuan yang terus bergerak.",
        image: "/images/outlets/tebet-concept.webp",
        alt: "Visual konsep Titik Temu Jakarta dengan suasana halaman kota yang ramai dan intim",
        background: "#29302f",
        objectPosition: "center",
      },
      {
        key: "medan",
        city: "Medan",
        title: "Heritage kota, karakter yang lebih hangat.",
        body: "Di Pos Bloc, lengkung bata dan kopi Mandailing membawa Titik Temu ke salah satu ruang bersejarah di pusat Medan.",
        image: "/images/outlets/medan-concept.webp",
        alt: "Visual konsep Titik Temu Medan di bangunan heritage dengan lengkung bata dan area bar",
        background: "#432e27",
        objectPosition: "center",
      },
    ],
  },
  en: {
    title: "One belief. Three ways to meet.",
    body: "Bali opens the story. Jakarta quickens its pace. Medan brings it into heritage spaces and Mandailing coffee.",
    outletLabel: "Find us in",
    allLocations: "See all outlets",
    regions: [
      {
        key: "bali",
        city: "Bali",
        title: "Open spaces, slower conversations.",
        body: "Beginning in Seminyak, then moving to Ubud. Tropical light, communal tables, and spaces shaped by the way Bali gathers.",
        image: "/images/concept/hero-seminyak-origin-v2.webp",
        alt: "Concept visual of Titik Temu Bali with a tropical setting and conversation around a communal table",
        background: "#293226",
        objectPosition: "67% center",
      },
      {
        key: "jakarta",
        city: "Jakarta",
        title: "City energy, room to pause.",
        body: "From M Bloc to SCBD, Titik Temu responds to work, creative communities, and meetings that keep moving.",
        image: "/images/outlets/tebet-concept.webp",
        alt: "Concept visual of Titik Temu Jakarta with an intimate and lively urban courtyard",
        background: "#29302f",
        objectPosition: "center",
      },
      {
        key: "medan",
        city: "Medan",
        title: "City heritage, a warmer character.",
        body: "At Pos Bloc, brick arches and Mandailing coffee bring Titik Temu into one of central Medan's historic spaces.",
        image: "/images/outlets/medan-concept.webp",
        alt: "Concept visual of Titik Temu Medan inside a heritage building with brick arches and a coffee bar",
        background: "#432e27",
        objectPosition: "center",
      },
    ],
  },
} as const;

export function RegionalJourney({
  locale,
  outlets,
}: {
  locale: Locale;
  outlets: RegionalOutlet[];
}) {
  const t = regionalCopy[locale];
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.regionIndex);
          setActiveIndex(index);
        }
      },
      {
        rootMargin: "-49% 0px -49% 0px",
        threshold: 0,
      },
    );

    const chapters = chapterRefs.current;
    chapters.forEach((chapter) => {
      if (chapter) observer.observe(chapter);
    });

    return () => observer.disconnect();
  }, []);

  const activeRegion = t.regions[activeIndex];

  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <h2 className="max-w-[12ch] font-display text-[clamp(3rem,6vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.04em]">
          {t.title}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/68 sm:text-lg">
          {t.body}
        </p>
      </div>

      <div className="hidden md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(21rem,0.75fr)]">
        <div className="sticky top-16 h-[calc(100dvh-4rem)] overflow-hidden bg-ink">
          {t.regions.map((region, index) => (
            <motion.div
              key={region.key}
              aria-hidden={index !== activeIndex}
              animate={{ opacity: index === activeIndex ? 1 : 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={region.image}
                alt={index === activeIndex ? region.alt : ""}
                fill
                sizes="(max-width: 1023px) 62vw, 64vw"
                className="object-cover"
                style={{ objectPosition: region.objectPosition }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,19,15,.78)_0%,rgba(17,19,15,.08)_48%)]" />
            </motion.div>
          ))}

          <AnimatePresence mode="sync" initial={false}>
            <motion.p
              key={activeRegion.key}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.48, ease: "easeOut" }}
              className="absolute bottom-24 left-7 z-20 max-w-[8ch] font-display text-[clamp(4rem,8vw,8.5rem)] font-medium leading-none text-paper lg:left-10"
            >
              {activeRegion.city}
            </motion.p>
          </AnimatePresence>

          <nav
            aria-label={
              locale === "id" ? "Pilih suasana kota" : "Choose a city atmosphere"
            }
            className="absolute inset-x-0 bottom-0 grid grid-cols-3 bg-ink/80"
          >
            {t.regions.map((region, index) => (
              <a
                key={region.key}
                href={`#regional-${region.key}`}
                aria-current={index === activeIndex ? "location" : undefined}
                className={`flex min-h-16 items-center border-t px-5 text-sm font-semibold transition-colors lg:px-7 ${
                  index === activeIndex
                    ? "border-brick bg-brick text-paper"
                    : "border-paper/20 text-paper/62 hover:bg-paper/8 hover:text-paper"
                }`}
              >
                {region.city}
              </a>
            ))}
          </nav>
        </div>

        <div>
          {t.regions.map((region, index) => {
            const regionalOutlets = outlets.filter(
              (outlet) => outlet.cityKey === region.key,
            );

            return (
              <article
                key={region.key}
                id={`regional-${region.key}`}
                data-region-index={index}
                ref={(element) => {
                  chapterRefs.current[index] = element;
                }}
                className="flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center px-8 py-20 lg:px-12 xl:px-16"
                style={{ backgroundColor: region.background }}
              >
                <motion.div
                  animate={
                    reduce
                      ? undefined
                      : {
                          opacity: activeIndex === index ? 1 : 0.34,
                        }
                  }
                  transition={{ duration: 0.54, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <p className="font-display text-2xl font-medium text-paper/58">
                    {region.city}
                  </p>
                  <h3 className="mt-5 max-w-[11ch] font-display text-[clamp(3.25rem,5vw,5.7rem)] font-medium leading-[0.9] tracking-[-0.035em]">
                    {region.title}
                  </h3>
                  <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/72">
                    {region.body}
                  </p>

                  <div className="mt-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/48">
                      {t.outletLabel} {region.city}
                    </p>
                    <div className="mt-4 max-w-xl">
                      {regionalOutlets.map((outlet) => (
                        <Link
                          key={outlet.slug}
                          href={`/locations/${outlet.slug}`}
                          data-event="regional_outlet_open"
                          className="group flex min-h-14 items-center justify-between gap-4 border-b border-paper/16 text-paper/76 transition-colors hover:text-paper"
                        >
                          <span className="font-display text-xl font-medium">
                            {outlet.name}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            size={15}
                            className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="md:hidden">
        {t.regions.map((region) => {
          const regionalOutlets = outlets.filter(
            (outlet) => outlet.cityKey === region.key,
          );

          return (
            <motion.article
              key={region.key}
              initial={reduce ? false : { opacity: 0.72 }}
              whileInView={{ opacity: 1 }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 0.65 }}
              style={{ backgroundColor: region.background }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.div
                  initial={reduce ? false : { scale: 1.045 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ amount: 0.35 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={region.image}
                    alt={region.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: region.objectPosition }}
                  />
                </motion.div>
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,19,15,.42),transparent_55%)]" />
              </div>
              <div className="px-5 py-12 sm:px-8 sm:py-16">
                <p className="font-display text-xl font-medium text-paper/58">
                  {region.city}
                </p>
                <h3 className="mt-4 max-w-[12ch] font-display text-[clamp(2.8rem,12vw,4.4rem)] font-medium leading-[0.9] tracking-[-0.035em]">
                  {region.title}
                </h3>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/72">
                  {region.body}
                </p>
                <div className="mt-8">
                  {regionalOutlets.map((outlet) => (
                    <Link
                      key={outlet.slug}
                      href={`/locations/${outlet.slug}`}
                      data-event="regional_outlet_open"
                      className="flex min-h-14 items-center justify-between border-b border-paper/16 font-display text-lg font-medium text-paper/78"
                    >
                      {outlet.name}
                      <ArrowUpRight aria-hidden="true" size={15} />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mx-auto flex max-w-[90rem] justify-end px-5 py-10 sm:px-8 lg:px-12">
        <Link
          href="/locations"
          data-event="regional_all_locations"
          className="inline-flex min-h-12 items-center gap-3 bg-brick px-6 text-sm font-bold text-paper transition-[background-color,transform] hover:bg-brick-light active:translate-y-px"
        >
          {t.allLocations}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </section>
  );
}
