"use client";

import Image from "next/image";
import { useState } from "react";
import { Phone } from "@phosphor-icons/react/dist/icons/Phone";
import type { Locale, MenuCategory, MenuPage } from "@/lib/content/types";
import { Reveal } from "./reveal";

const groupCopy = {
  id: {
    coffee: "Kopi",
    "non-coffee": "Non-Kopi",
    food: "Makanan",
    addons: "Tambahan",
    note: "Harga dalam Rupiah dan mengikuti ketersediaan outlet.",
    featured: "Dari dapur dan bar",
  },
  en: {
    coffee: "Coffee",
    "non-coffee": "Non-Coffee",
    food: "Food",
    addons: "Add-ons",
    note: "Prices are in Rupiah and subject to outlet availability.",
    featured: "From the kitchen and bar",
  },
} as const;

const groupKeys = ["coffee", "non-coffee", "food", "addons"] as const;

const fallbackImages: Record<MenuCategory["superGroup"], string> = {
  coffee: "/images/menu-generated/coffee-fallback.jpg",
  "non-coffee": "/images/menu-generated/non-coffee-fallback.jpg",
  food: "/images/menu-generated/food-fallback.jpg",
  addons: "/images/menu-generated/addons-fallback.jpg",
};

export function MenuPageView({ menu, locale }: { menu: MenuPage; locale: Locale }) {
  const t = groupCopy[locale];
  const [activeGroup, setActiveGroup] = useState<MenuCategory["superGroup"]>("coffee");
  const [selectedOutlet, setSelectedOutlet] = useState(menu.outlets[0]?.slug ?? "");
  const filteredCategories = menu.categories.filter(
    (category) => category.superGroup === activeGroup,
  );
  const outlet = menu.outlets.find((item) => item.slug === selectedOutlet);
  const waLink = outlet
    ? `https://wa.me/${outlet.whatsapp}?text=${encodeURIComponent(locale === "id" ? `Halo ${outlet.name}, saya ingin bertanya tentang menu` : `Hello ${outlet.name}, I would like to ask about the menu`)}`
    : "#";

  return (
    <>
      <section className="grid min-h-[38rem] bg-ink text-paper md:grid-cols-2">
        <div className="flex items-end px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:pl-[max(3rem,calc((100vw-90rem)/2))]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/54">
              {menu.label}
            </p>
            <h1 className="mt-6 max-w-[10ch] font-display text-[clamp(4rem,7vw,7.4rem)] font-medium leading-[0.84] tracking-[-0.045em]">
              {menu.title.join(" ")} {menu.highlight}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/68">
              {menu.intro}
            </p>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden">
          <Image
            src="/images/concept/signature-coffee.webp"
            alt={
              locale === "id"
                ? "Kopi dingin dan kudapan dengan sentuhan lokal"
                : "Iced coffee and a locally inspired snack"
            }
            fill
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/34 to-transparent md:bg-gradient-to-r" />
        </div>
      </section>

      <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-32 lg:px-12">
        <div
          data-lenis-prevent
          className="flex touch-pan-x gap-2 overflow-x-auto overscroll-x-contain border-b border-ink/16 pb-5"
          role="tablist"
          aria-label={locale === "id" ? "Kategori menu" : "Menu category"}
        >
          {groupKeys.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeGroup === key}
              onClick={() => setActiveGroup(key)}
              className={`min-h-11 shrink-0 border px-5 text-sm font-bold transition-colors ${activeGroup === key ? "border-ink bg-ink text-paper" : "border-ink/16 text-ink/60 hover:border-ink/48 hover:text-ink"}`}
            >
              {t[key]}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs text-ink/46">{t.note}</p>
        <div className="mt-14 space-y-20">
          {filteredCategories.map((category) => (
            <MenuCategorySection key={category.id} category={category} />
          ))}
        </div>

        <Reveal className="mt-24 grid bg-olive text-paper md:grid-cols-12">
          <div className="p-7 sm:p-10 md:col-span-7 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/52">
              {t.featured}
            </p>
            <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(2.8rem,5vw,5.3rem)] font-medium leading-[0.9]">
              {menu.orderCtaLabel}
            </h2>
          </div>
          <div className="border-t border-paper/16 p-7 sm:p-10 md:col-span-5 md:border-l md:border-t-0 md:p-12">
            <label
              htmlFor="menu-outlet"
              className="text-sm font-semibold text-paper/64"
            >
              {menu.outletSelectLabel}
            </label>
            <select
              id="menu-outlet"
              value={selectedOutlet}
              onChange={(event) => setSelectedOutlet(event.target.value)}
              className="mt-3 min-h-12 w-full border border-paper/28 bg-transparent px-4 text-sm font-semibold text-paper focus:border-paper focus:outline-none"
            >
              {menu.outlets.map((item) => (
                <option key={item.slug} value={item.slug} className="text-ink">
                  {item.name}
                </option>
              ))}
            </select>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              data-event="menu_whatsapp_order"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-brick px-6 text-sm font-bold text-paper hover:bg-brick-light"
            >
              <Phone aria-hidden="true" size={17} weight="fill" />
              {menu.orderCtaLabel}
            </a>
          </div>
        </Reveal>
      </div>
    </>
  );
}

function MenuCategorySection({ category }: { category: MenuCategory }) {
  return (
    <section>
      <Reveal>
        <div className="grid gap-4 border-b border-ink/18 pb-5 md:grid-cols-12 md:items-end">
          <h2 className="font-display text-4xl font-medium text-ink md:col-span-8 md:text-5xl">
            {category.name}
          </h2>
          <p className="text-sm text-ink/42 md:col-span-4 md:text-right">
            {String(category.items.length).padStart(2, "0")}
          </p>
        </div>
      </Reveal>
      <div className="grid gap-x-10 md:grid-cols-2">
        {category.items.map((item, index) => (
          <Reveal key={item.id} delay={Math.min(index * 0.025, 0.15)}>
            <article className="grid min-h-32 grid-cols-[1fr_auto] gap-5 border-b border-ink/12 py-6">
              <div className="flex gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-sand sm:h-24 sm:w-24">
                  <Image
                    src={item.image ?? fallbackImages[category.superGroup]}
                    alt=""
                    width={96}
                    height={96}
                    sizes="96px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {item.name}
                  </h3>
                  {item.description ? (
                    <p className="mt-2 text-xs leading-relaxed text-ink/50 sm:text-sm">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="shrink-0 text-sm font-bold text-brick">{item.price}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
