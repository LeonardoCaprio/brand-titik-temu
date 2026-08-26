"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import type { Stat } from "@/lib/content/types";
import { Reveal } from "./reveal";

function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const numeric = /^\d+$/.test(value);
  const target = numeric ? parseInt(value, 10) : 0;
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 15 });

  useEffect(() => {
    if (inView && numeric) {
      mv.set(target);
    } else if (numeric) {
      mv.set(target);
    }
  }, [inView, numeric, target, mv]);

  useEffect(() => {
    if (!numeric) return;
    const unsub = spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = String(Math.round(v));
    });
    return unsub;
  }, [spring, numeric]);

  if (!numeric) {
    return (
      <span
        ref={ref}
        className="font-display text-5xl font-semibold tracking-tight text-cream"
      >
        {value}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className="font-display text-5xl font-semibold tracking-tight text-cream"
    >
      {reduce ? target : 0}
    </span>
  );
}

export function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <section className="border-y border-line bg-espresso">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-cream/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="py-8 text-center">
            <StatValue value={stat.value} />
            <p className="mt-2 text-sm text-cream/60">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
