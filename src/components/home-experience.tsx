import Image from "next/image";
import type { HomePage, Locale, RoasterProfile } from "@/lib/content/types";
import { Link } from "@/i18n/navigation";
import {
  BrandPillarsSection,
  EventsTeaser,
  HeadRoasterTeaser,
  MenuEntrySection,
  OriginStorySection,
} from "./home-brand-sections";
import { RegionalJourney } from "./regional-journey";
import { Reveal } from "./reveal";

const copy = {
  id: {
    heroKicker: "Seminyak, Bali / Titik pertama",
    heroTitle: "Dari Seminyak, tumbuh bersama Indonesia.",
    heroBody:
      "Kopi, ruang, dan pengalaman lokal yang berkembang bersama cara setiap kota bertemu.",
    heroImageAlt:
      "Visual konsep kedai kopi terbuka di Seminyak dengan sekelompok teman berbincang di meja komunal",
    locationCta: "Temukan outlet",
    menuCta: "Lihat menu",
    ctaTitle: "Temukan titik temu berikutnya.",
    ctaBody: "Pilih outlet, ajak orang favoritmu, lalu biarkan obrolan mengalir.",
    whatsapp: "Reservasi via WhatsApp",
  },
  en: {
    heroKicker: "Seminyak, Bali / The first meeting point",
    heroTitle: "From Seminyak, growing with Indonesia.",
    heroBody:
      "Coffee, spaces, and local experiences shaped by the way each city comes together.",
    heroImageAlt:
      "Concept visual of an open-air Seminyak coffee house with friends talking around a communal table",
    locationCta: "Find an outlet",
    menuCta: "View menu",
    ctaTitle: "Find your next meeting point.",
    ctaBody:
      "Pick an outlet, bring your favorite people, and let the conversation flow.",
    whatsapp: "Reserve via WhatsApp",
  },
} as const;

export function HomeExperience({
  home,
  locale,
  roaster,
}: {
  home: HomePage;
  locale: Locale;
  roaster: RoasterProfile;
}) {
  const t = copy[locale];
  const regionalOutlets = home.outlets.items.map(({ slug, name, cityKey }) => ({
    slug,
    name,
    cityKey,
  }));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive text-paper md:min-h-[calc(100dvh-4rem)] md:flex">
        <div className="hero-origin-image relative h-[38svh] min-h-64 w-full overflow-hidden md:absolute md:inset-0 md:h-auto md:min-h-0">
          <Image
            src="/images/concept/hero-seminyak-origin-v2.webp"
            alt={t.heroImageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover object-[67%_center] md:object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(41,48,34,.92)_0%,rgba(41,48,34,.16)_58%,transparent_78%)] md:bg-[linear-gradient(90deg,rgba(41,48,34,.98)_0%,rgba(41,48,34,.9)_31%,rgba(41,48,34,.48)_52%,rgba(41,48,34,.05)_74%),linear-gradient(0deg,rgba(17,19,15,.3),transparent_45%)]" />
        </div>

        <div className="relative z-10 mx-auto -mt-12 flex w-full max-w-[90rem] flex-1 items-end bg-olive px-5 pb-8 pt-16 sm:px-8 md:mt-0 md:min-h-[calc(100dvh-4rem)] md:items-center md:bg-transparent md:py-16 lg:px-12">
          <div className="hero-origin-copy w-full max-w-[47rem] md:w-[60%]">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-paper/70 sm:text-xs">
              {t.heroKicker}
            </p>
            <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(3rem,7.4vw,7rem)] font-medium leading-[0.84] tracking-[-0.045em] sm:max-w-[11ch] lg:text-[clamp(4.6rem,6.4vw,7.2rem)]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-[38rem] text-base leading-relaxed text-paper/78 sm:text-lg">
              {t.heroBody}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/locations"
                data-event="hero_locations_open"
                className="inline-flex min-h-12 items-center bg-brick px-6 text-sm font-bold text-paper transition-[background-color,transform] hover:bg-brick-light active:translate-y-px"
              >
                {t.locationCta}
                <span className="ml-3" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link
                href="/menu"
                data-event="hero_menu_open"
                className="inline-flex min-h-12 items-center border-b border-paper/65 text-sm font-bold text-paper transition-[border-color,transform] hover:border-paper active:translate-y-px"
              >
                {t.menuCta}
                <span className="ml-3" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OriginStorySection locale={locale} />

      <BrandPillarsSection locale={locale} />

      <MenuEntrySection locale={locale} />

      <RegionalJourney locale={locale} outlets={regionalOutlets} />

      <HeadRoasterTeaser locale={locale} profile={roaster} />

      <EventsTeaser locale={locale} />

      <section className="border-t border-ink/15 px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <Reveal className="mx-auto max-w-[90rem]">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="max-w-[12ch] text-balance font-display text-[clamp(3.1rem,6vw,6.8rem)] font-medium leading-[0.88] tracking-[-0.04em] text-ink md:col-span-8">
              {t.ctaTitle}
            </h2>
            <div className="md:col-span-4">
              <p className="text-base leading-relaxed text-ink/68">{t.ctaBody}</p>
              <a
                href="https://wa.me/6285174318138"
                target="_blank"
                rel="noopener noreferrer"
                data-event="home_whatsapp_reservation"
                className="mt-7 inline-flex min-h-12 items-center bg-brick px-6 text-sm font-bold text-paper transition-colors hover:bg-brick-light"
              >
                {t.whatsapp}{" "}
                <span className="ml-3" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
