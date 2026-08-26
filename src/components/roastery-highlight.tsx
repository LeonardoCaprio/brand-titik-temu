"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import type { RoasteryHighlight } from "@/lib/content/types";
import { Reveal } from "./reveal";

export function RoasteryHighlightSection({
  roastery,
}: {
  roastery: RoasteryHighlight;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 400], [0, 30]);

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
            {roastery.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-4xl md:text-5xl">
            {roastery.title.join(" ")}
            <span className="text-coffee"> {roastery.highlight}</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            {roastery.body}
          </p>
          <Link
            href="/roastery"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-coffee px-6 py-3 text-sm font-semibold text-cream transition-transform active:scale-[0.98] hover:bg-coffee/90"
          >
            {roastery.ctaLabel}
            <ArrowRight size={16} weight="bold" />
          </Link>
        </Reveal>

        <motion.div
          style={reduce ? undefined : { y: imgY }}
          className="relative aspect-[5/4] overflow-hidden rounded-2xl"
        >
          <Image
            src={roastery.image.src}
            alt={roastery.image.alt}
            width={roastery.image.width}
            height={roastery.image.height}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
