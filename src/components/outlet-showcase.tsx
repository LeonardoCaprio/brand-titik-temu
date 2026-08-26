"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "./section-header";
import { OutletCard } from "./outlet-card";
import { Reveal } from "./reveal";
import type { OutletCard as OutletCardType } from "@/lib/content/types";

export function OutletShowcase({
  label,
  title,
  highlight,
  ctaLabel,
  items,
}: {
  label: string;
  title: string[];
  highlight: string;
  ctaLabel: string;
  items: OutletCardType[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader eyebrow={label} title={title} highlight={highlight} />
        <Reveal delay={0.1}>
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-coffee transition-colors hover:text-espresso"
          >
            {ctaLabel}
            <ArrowRight size={16} weight="bold" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((outlet, i) => (
          <Reveal key={outlet.slug} delay={i * 0.06}>
            <OutletCard outlet={outlet} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
