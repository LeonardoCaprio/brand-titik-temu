"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { List, X, CaretDown, Phone } from "@phosphor-icons/react";
import type { Brand, NavLink } from "@/lib/content/types";
import { cn } from "@/lib/cn";

export function Header({ brand, nav }: { brand: Brand; nav: NavLink[] }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [localeOpen, setLocaleOpen] = useState(false);

  const switchLocale = (newLocale: "id" | "en") => {
    router.replace(pathname, { locale: newLocale });
    setLocaleOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="flex min-h-11 items-center font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
          aria-label={`${brand.name} ${brand.tagline}`}
        >
          <span className="text-brick">{brand.mark}</span>
          <span>TEMU</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold text-ink/62 transition-colors hover:text-ink",
                pathname === item.href && "border-brick text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <button
              type="button"
              className="flex min-h-11 items-center gap-1 px-3 text-xs font-bold text-ink/62 transition-colors hover:text-ink"
              onClick={() => setLocaleOpen((open) => !open)}
              aria-label="Switch language"
              aria-expanded={localeOpen}
            >
              {locale.toUpperCase()}
              <CaretDown size={12} weight="bold" />
            </button>
            {localeOpen && (
              <div className="absolute right-0 top-full mt-1 min-w-32 overflow-hidden border border-ink/10 bg-paper py-1 shadow-xl">
                {(["id", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => switchLocale(l)}
                    className={cn(
                      "block min-h-10 w-full px-4 text-left text-xs font-bold transition-colors hover:bg-sand",
                      l === locale ? "text-brick" : "text-ink/70",
                    )}
                  >
                    {l === "id" ? "Indonesia" : "English"}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="https://wa.me/6285174318138"
            target="_blank"
            rel="noopener noreferrer"
            data-event="header_whatsapp"
            className="hidden min-h-11 items-center gap-2 bg-brick px-4 text-sm font-bold text-paper transition-colors hover:bg-brick-light active:scale-[0.98] sm:flex"
          >
            <Phone size={16} weight="fill" />
            {t("cta")}
          </a>

          <details className="group lg:hidden">
            <summary className="flex h-11 w-11 list-none items-center justify-center text-ink [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Open menu</span>
              <List size={24} className="group-open:hidden" />
              <X size={24} className="hidden group-open:block" />
            </summary>
            <div className="absolute inset-x-0 top-full border-t border-ink/10 bg-paper">
              <nav
                className="mx-auto flex max-w-[90rem] flex-col px-5 py-4 sm:px-8"
                aria-label="Mobile"
              >
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-12 items-center border-b border-ink/10 text-base font-semibold text-ink/75 transition-colors hover:text-brick"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-4 flex items-center gap-3">
                  {(["id", "en"] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => switchLocale(l)}
                      className={cn(
                        "flex min-h-11 items-center border px-4 text-xs font-bold transition-colors",
                        l === locale
                          ? "border-brick text-brick"
                          : "border-ink/15 text-ink/60",
                      )}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
                <a
                  href="https://wa.me/6285174318138"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="mobile_nav_whatsapp"
                  className="mt-4 flex min-h-12 items-center justify-center gap-2 bg-brick px-4 text-sm font-bold text-paper"
                >
                  <Phone size={16} weight="fill" />
                  {t("cta")}
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
