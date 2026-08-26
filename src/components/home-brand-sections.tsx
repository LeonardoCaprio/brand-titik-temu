"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import type { Locale, RoasterProfile } from "@/lib/content/types";
import { Reveal } from "./reveal";

const copy = {
  id: {
    originTitle: "Sebuah ide di Bali, sebuah cara bertemu.",
    originBody:
      "Bukan ekspansi yang dimulai dari peta. Ceritanya tumbuh dari satu ruang, lalu belajar dari setiap tempat yang disinggahi.",
    originSteps: [
      {
        year: "2014",
        title: "Ide mulai dibentuk",
        body: "Kopi dibayangkan sebagai pembuka percakapan, bukan akhir dari pengalaman.",
        image: "/images/concept/hero-meeting-point.webp",
        alt: "Visual konsep percakapan di meja komunal",
      },
      {
        year: "2016",
        title: "Seminyak menjadi titik pertama",
        body: "Ruang tropis, meja bersama, dan ritme Bali menjadi bahasa awal Titik Temu.",
        image: "/images/outlets/seminyak.webp",
        alt: "Suasana Titik Temu Seminyak di Bali",
      },
      {
        year: "Kini",
        title: "Setiap kota menulis babnya sendiri",
        body: "Nilainya tetap sama. Bentuk ruang dan cara orang bertemu terus berkembang.",
        image: "/images/concept/hero-seminyak-origin-v2.webp",
        alt: "Visual konsep suasana Titik Temu yang tumbuh dari Bali",
      },
    ],
    storyCta: "Baca cerita .TEMU",
    pillarsTitle: "Apa yang membuat sebuah ruang menjadi .TEMU?",
    pillarsIntro:
      "Bukan satu formula desain. Tiga hal ini selalu hadir, lalu diterjemahkan ulang oleh setiap tempat.",
    pillars: [
      {
        title: "Kopi yang dikerjakan serius",
        body: "Sourcing, roasting, dan quality control menjaga karakter setiap cangkir.",
        image: "/images/concept/signature-coffee.webp",
        alt: "Kopi dan kudapan dengan sentuhan lokal",
      },
      {
        title: "Ruang yang mendengarkan tempat",
        body: "Arsitektur dan kebiasaan lokal membentuk pengalaman yang berbeda di setiap kota.",
        image: "/images/concept/hero-seminyak-origin-v2.webp",
        alt: "Ruang tropis terbuka yang mengikuti karakter Bali",
      },
      {
        title: "Pertemuan yang menghidupkannya",
        body: "Tamu, tim, dan komunitas mengubah ruang menjadi alasan untuk kembali.",
        image: "/images/concept/hero-meeting-point.webp",
        alt: "Teman-teman berbincang di meja komunal",
      },
    ],
    menuLabel: "Dari bar dan dapur",
    menuTitle: "Rasa lokal, diracik untuk hari ini.",
    menuBody:
      "Kopi membuka percakapan. Makanan dan rasa yang akrab membuat orang ingin tinggal sedikit lebih lama.",
    menuCta: "Jelajahi menu",
    menuCategories: ["Kopi Nusantara", "Sarapan", "Comfort food"],
    roasterLabel: "Head Roaster",
    roasterTitle: "Kualitas dijaga oleh orang yang mengerjakannya.",
    roasterBody:
      "Dari pemilihan green bean sampai quality control, satu peran menghubungkan asal kopi dengan rasa yang hadir di setiap bar.",
    roasterCta: "Kenali tim Roastery",
    eventsLabel: "Events & Spaces",
    eventsTitle: "Ada pertemuan yang membutuhkan ruang lebih dari satu meja.",
    eventsBody:
      "Temukan Titik Temu untuk private gathering, workshop, community event, dan kolaborasi brand.",
    eventsCta: "Rencanakan pertemuan",
  },
  en: {
    originTitle: "An idea in Bali, a new way to meet.",
    originBody:
      "It did not begin as expansion on a map. The story grew from one space, then learned from every place it entered.",
    originSteps: [
      {
        year: "2014",
        title: "The idea took shape",
        body: "Coffee was imagined as the start of a conversation, not the end of the experience.",
        image: "/images/concept/hero-meeting-point.webp",
        alt: "Concept visual of a conversation around a communal table",
      },
      {
        year: "2016",
        title: "Seminyak became the first point",
        body: "Tropical space, communal tables, and Bali's pace became Titik Temu's first language.",
        image: "/images/outlets/seminyak.webp",
        alt: "The atmosphere of Titik Temu Seminyak in Bali",
      },
      {
        year: "Today",
        title: "Every city writes its own chapter",
        body: "The belief stays consistent. The space and the way people meet keep evolving.",
        image: "/images/concept/hero-seminyak-origin-v2.webp",
        alt: "Concept visual of Titik Temu growing from Bali",
      },
    ],
    storyCta: "Read the .TEMU story",
    pillarsTitle: "What turns a space into .TEMU?",
    pillarsIntro:
      "Never one design formula. These three ideas remain, then each place translates them in its own way.",
    pillars: [
      {
        title: "Coffee taken seriously",
        body: "Sourcing, roasting, and quality control preserve the character of every cup.",
        image: "/images/concept/signature-coffee.webp",
        alt: "Coffee and a snack with local flavours",
      },
      {
        title: "Spaces that listen to place",
        body: "Architecture and local habits shape a different experience in every city.",
        image: "/images/concept/hero-seminyak-origin-v2.webp",
        alt: "An open tropical space shaped by Bali",
      },
      {
        title: "Meetings that bring it to life",
        body: "Guests, teams, and communities turn a space into a reason to return.",
        image: "/images/concept/hero-meeting-point.webp",
        alt: "Friends talking around a communal table",
      },
    ],
    menuLabel: "From the bar and kitchen",
    menuTitle: "Local character, made for today.",
    menuBody:
      "Coffee opens the conversation. Familiar flavours and food give people a reason to stay a little longer.",
    menuCta: "Explore the menu",
    menuCategories: ["Nusantara coffee", "Breakfast", "Comfort food"],
    roasterLabel: "Head Roaster",
    roasterTitle: "Quality is protected by the people doing the work.",
    roasterBody:
      "From green bean selection to quality control, one role connects coffee origins with the flavour served at every bar.",
    roasterCta: "Meet the Roastery team",
    eventsLabel: "Events & Spaces",
    eventsTitle: "Some meetings need more room than a single table.",
    eventsBody:
      "Find a Titik Temu for private gatherings, workshops, community events, and brand collaborations.",
    eventsCta: "Plan a gathering",
  },
} as const;

export function OriginStorySection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActiveIndex(Number((entry.target as HTMLElement).dataset.originIndex));
        }
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 },
    );

    const steps = stepRefs.current;
    steps.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-[90rem] px-5 pb-14 pt-20 sm:px-8 md:pb-20 md:pt-32 lg:px-12">
        <Reveal>
          <h2 className="max-w-[11ch] font-display text-[clamp(3.5rem,6.4vw,7rem)] font-medium leading-[0.86] tracking-[-0.045em]">
            {t.originTitle}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/62 sm:text-lg">
            {t.originBody}
          </p>
        </Reveal>
      </div>

      <div className="hidden md:grid md:grid-cols-[minmax(0,1.12fr)_minmax(24rem,.88fr)]">
        <div className="sticky top-16 h-[calc(100dvh-4rem)] overflow-hidden bg-olive">
          {t.originSteps.map((step, index) => (
            <motion.div
              key={step.year}
              aria-hidden={activeIndex !== index}
              animate={{
                opacity: activeIndex === index ? 1 : 0,
                scale: reduce || activeIndex === index ? 1 : 1.025,
              }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={step.image}
                alt={activeIndex === index ? step.alt : ""}
                fill
                sizes="58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,19,15,.78),rgba(17,19,15,.04)_66%)]" />
              <p className="absolute bottom-10 left-10 font-display text-[clamp(6rem,13vw,12rem)] font-medium leading-none text-paper/92 lg:left-12">
                {step.year}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="bg-sand">
          {t.originSteps.map((step, index) => (
            <article
              key={step.year}
              data-origin-index={index}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
              className="flex min-h-[calc(100dvh-4rem)] items-center px-10 py-20 lg:px-14 xl:px-20"
            >
              <motion.div
                animate={
                  reduce
                    ? undefined
                    : {
                        opacity: activeIndex === index ? 1 : 0.28,
                        y: activeIndex === index ? 0 : 28,
                      }
                }
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-display text-3xl font-medium text-brick">
                  {step.year}
                </p>
                <h3 className="mt-6 max-w-[10ch] font-display text-[clamp(3.2rem,5vw,5.8rem)] font-medium leading-[0.89] tracking-[-0.04em]">
                  {step.title}
                </h3>
                <p className="mt-7 max-w-lg text-base leading-relaxed text-ink/62">
                  {step.body}
                </p>
                {index === t.originSteps.length - 1 ? (
                  <Link
                    href="/story"
                    data-event="home_story_open"
                    className="mt-9 inline-flex min-h-12 items-center gap-3 bg-brick px-6 text-sm font-bold text-paper hover:bg-brick-light"
                  >
                    {t.storyCta}
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                ) : null}
              </motion.div>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-3 px-5 pb-20 sm:px-8 md:hidden">
        {t.originSteps.map((step, index) => (
          <article key={step.year} className="bg-sand">
            <div className="relative aspect-[4/3] overflow-hidden bg-olive">
              <Image
                src={step.image}
                alt={step.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/62 to-transparent" />
              <p className="absolute bottom-5 left-5 font-display text-6xl font-medium text-paper">
                {step.year}
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="max-w-[12ch] font-display text-3xl font-medium leading-tight">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">{step.body}</p>
              {index === t.originSteps.length - 1 ? (
                <Link
                  href="/story"
                  data-event="home_story_open"
                  className="mt-6 inline-flex min-h-11 items-center gap-3 border-b border-ink text-sm font-bold"
                >
                  {t.storyCta}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BrandPillarsSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const reduce = useReducedMotion();

  return (
    <section className="bg-ink py-20 text-paper md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <h2 className="max-w-[11ch] font-display text-[clamp(3.4rem,6vw,6.6rem)] font-medium leading-[0.86] tracking-[-0.045em]">
            {t.pillarsTitle}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-paper/62 sm:text-lg">
            {t.pillarsIntro}
          </p>
        </Reveal>
        <div className="mt-14 space-y-4 md:mt-20 md:space-y-6">
          {t.pillars.map((pillar, index) =>
            index < 2 ? (
              <motion.article
                key={pillar.title}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="grid overflow-hidden bg-paper/6 md:min-h-[34rem] md:grid-cols-12"
              >
                <motion.div
                  initial={reduce ? false : { scale: 1.04 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative min-h-80 md:col-span-7 md:min-h-full ${index === 1 ? "md:order-2" : ""}`}
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 58vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex items-end p-7 sm:p-10 md:col-span-5 md:p-12 lg:p-14">
                  <div>
                    <h3 className="max-w-[11ch] font-display text-[clamp(2.8rem,4.5vw,5rem)] font-medium leading-[0.9]">
                      {pillar.title}
                    </h3>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-paper/68">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              </motion.article>
            ) : (
              <motion.article
                key={pillar.title}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="relative min-h-[34rem] overflow-hidden bg-olive md:min-h-[46rem]"
              >
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,19,15,.94)_0%,rgba(17,19,15,.18)_68%)]" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 md:p-14">
                  <h3 className="max-w-[11ch] font-display text-[clamp(3rem,5.5vw,6rem)] font-medium leading-[0.88]">
                    {pillar.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/72">
                    {pillar.body}
                  </p>
                </div>
              </motion.article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function MenuEntrySection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 28,
    mass: 0.24,
  });
  const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [1.1, 1, 1.06]);
  const copyY = useTransform(smoothProgress, [0.18, 0.5, 0.82], [32, 0, -20]);

  return (
    <section ref={sectionRef} className="relative bg-olive md:min-h-[150dvh]">
      <div className="relative min-h-[44rem] overflow-hidden text-paper md:sticky md:top-16 md:h-[calc(100dvh-4rem)] md:min-h-0">
        <motion.div
          style={reduce ? undefined : { scale: imageScale }}
          className="absolute inset-0"
        >
          <Image
            src="/images/concept/signature-coffee.webp"
            alt={
              locale === "id"
                ? "Kopi dan kudapan yang menjadi pintu masuk ke menu Titik Temu"
                : "Coffee and food introducing the Titik Temu menu"
            }
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(17,19,15,.96)_0%,rgba(17,19,15,.76)_44%,rgba(17,19,15,.1)_82%),linear-gradient(0deg,rgba(17,19,15,.44),transparent_56%)]" />

        <motion.div
          style={reduce ? undefined : { y: copyY }}
          className="relative mx-auto flex min-h-[44rem] max-w-[90rem] items-end px-5 py-12 sm:px-8 md:h-full md:min-h-0 md:items-center md:py-16 lg:px-12"
        >
          <div className="w-full md:ml-auto md:max-w-[42rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/58">
              {t.menuLabel}
            </p>
            <h2 className="mt-5 max-w-[10ch] font-display text-[clamp(3.6rem,7vw,7.6rem)] font-medium leading-[0.84] tracking-[-0.045em]">
              {t.menuTitle}
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/72 sm:text-lg">
              {t.menuBody}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
              {t.menuCategories.map((category) => (
                <span
                  key={category}
                  className="border-b border-paper/32 pb-2 text-sm font-semibold text-paper/70"
                >
                  {category}
                </span>
              ))}
            </div>
            <Link
              href="/menu"
              data-event="home_menu_open"
              className="mt-9 inline-flex min-h-12 items-center gap-3 bg-brick px-6 text-sm font-bold text-paper hover:bg-brick-light"
            >
              {t.menuCta}
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function HeadRoasterTeaser({
  locale,
  profile,
}: {
  locale: Locale;
  profile: RoasterProfile;
}) {
  const t = copy[locale];

  return (
    <section className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:items-center md:py-32 lg:px-12">
      <Reveal className="md:col-span-5">
        <p className="font-display text-2xl font-medium text-brick">{t.roasterLabel}</p>
        <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(3.1rem,5.3vw,5.8rem)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
          {t.roasterTitle}
        </h2>
        <p className="mt-7 max-w-lg text-base leading-relaxed text-ink/66">
          {t.roasterBody}
        </p>
        <div className="mt-8 border-l-2 border-brick pl-5">
          <p className="font-display text-2xl font-medium text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-ink/56">{profile.role}</p>
        </div>
        <Link
          href="/roastery"
          data-event="home_roastery_open"
          className="mt-8 inline-flex min-h-11 items-center border-b border-ink text-sm font-bold text-ink"
        >
          {t.roasterCta}
        </Link>
      </Reveal>
      <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
        <div className="relative aspect-[4/3] overflow-hidden bg-cream">
          <Image
            src="/images/concept/roastery-craft.webp"
            alt={
              locale === "id"
                ? "Roaster memeriksa hasil sangrai di ruang Roastery"
                : "A roaster inspecting a fresh roast in the Roastery"
            }
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </section>
  );
}

export function EventsTeaser({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="relative isolate min-h-[36rem] overflow-hidden bg-ink text-paper">
      <Image
        src="/images/concept/hero-meeting-point.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-58"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,19,15,.95),rgba(17,19,15,.44)_68%,rgba(17,19,15,.12))]" />
      <div className="relative mx-auto flex min-h-[36rem] max-w-[90rem] items-center px-5 py-16 sm:px-8 lg:px-12">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/58">
            {t.eventsLabel}
          </p>
          <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(3.1rem,5.7vw,6.3rem)] font-medium leading-[0.88] tracking-[-0.04em]">
            {t.eventsTitle}
          </h2>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/72">
            {t.eventsBody}
          </p>
          <Link
            href="/events"
            data-event="home_events_open"
            className="mt-8 inline-flex min-h-12 items-center bg-brick px-6 text-sm font-bold text-paper transition-[background-color,transform] hover:bg-brick-light active:translate-y-px"
          >
            {t.eventsCta}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
