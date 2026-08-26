"use client";

import { Phone, ArrowRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "./reveal";
import type { HomePage } from "@/lib/content/types";

export function CtaSection({ cta }: { cta: HomePage["cta"] }) {
  return (
    <section className="bg-espresso py-16 text-cream md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-greige">
            {cta.label}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            {cta.title.join(" ")}
            <span className="text-coffee"> {cta.highlight}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-xl text-base leading-relaxed text-cream/70">{cta.body}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/6285174318138"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-coffee px-6 py-3 text-sm font-semibold text-cream transition-transform active:scale-[0.98] hover:bg-coffee/90"
            >
              <Phone size={16} weight="fill" />
              {cta.primaryLabel}
            </a>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3 text-sm font-semibold text-cream/80 transition-colors hover:border-cream/40 hover:text-cream"
            >
              {cta.secondaryLabel}
              <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
