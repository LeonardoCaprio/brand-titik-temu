"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import type { Hero } from "@/lib/content/types";

export function HeroManifesto({ hero }: { hero: Hero }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 500], [0, 40]);

  const headline = `${hero.title.join(" ")} ${hero.highlight}`.trim();
  const words = headline.split(" ");

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="relative overflow-hidden bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-20 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:pb-24 md:pt-28">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-greige"
          >
            {hero.eyebrow}
          </motion.p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
            {words.map((word, i) => {
              const isHighlight = word === hero.highlight;
              return (
                <motion.span
                  key={`${word}-${i}`}
                  className={`mr-[0.25em] inline-block ${isHighlight ? "text-coffee" : ""}`}
                  {...(reduce
                    ? {}
                    : {
                        initial: { opacity: 0, y: 32 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                          duration: 0.6,
                          delay: 0.1 + i * 0.08,
                          ease: [0.16, 1, 0.3, 1] as const,
                        },
                      })}
                >
                  {word}
                </motion.span>
              );
            })}
          </h1>
          <motion.p
            {...fadeUp(0.4)}
            className="mt-6 max-w-lg text-base leading-relaxed text-cream/70"
          >
            {hero.intro}
          </motion.p>
          <motion.div {...fadeUp(0.5)} className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 rounded-full bg-coffee px-6 py-3 text-sm font-semibold text-cream transition-transform active:scale-[0.98] hover:bg-coffee/90"
            >
              {hero.ctaLabel}
              <ArrowRight size={16} weight="bold" />
            </Link>
            <Link
              href="/roastery"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3 text-sm font-semibold text-cream/80 transition-colors hover:border-cream/40 hover:text-cream"
            >
              {hero.secondaryLabel}
            </Link>
          </motion.div>
        </div>

        <motion.div
          style={reduce ? undefined : { y: imgY }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl"
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
