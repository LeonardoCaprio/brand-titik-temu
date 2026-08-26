"use client";

import { Phone, InstagramLogo, MapPin } from "@phosphor-icons/react";
import { useLocale } from "next-intl";
import type { Footer as FooterData, Brand, NavLink } from "@/lib/content/types";
import { Link } from "@/i18n/navigation";

export function Footer({
  brand,
  data,
  nav,
}: {
  brand: Brand;
  data: FooterData;
  nav: NavLink[];
}) {
  const locale = useLocale();
  const isId = locale === "id";

  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="flex min-h-11 items-center font-display text-4xl font-medium tracking-[-0.03em]"
            >
              <span className="text-brick">{brand.mark}</span>
              <span>TEMU</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/56">
              {data.note}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/40">
              {isId ? "Jelajahi" : "Explore"}
            </h3>
            <ul className="mt-4 space-y-2">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-paper/68 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/40">
              {isId ? "Hubungi" : "Contact"}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`https://wa.me/${data.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="footer_whatsapp"
                  className="flex min-h-10 items-center gap-2 text-sm text-paper/72 transition-colors hover:text-paper"
                >
                  <Phone size={16} />
                  {data.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={data.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="footer_instagram"
                  className="flex min-h-10 items-center gap-2 text-sm text-paper/72 transition-colors hover:text-paper"
                >
                  <InstagramLogo size={16} />
                  {data.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/40">
              {isId ? "Area outlet" : "Outlet areas"}
            </h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-paper/68">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="shrink-0 text-brick" />
                Bali: Seminyak, Ubud
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="shrink-0 text-brick" />
                Jakarta: SCBD, Sarinah, Agora, M Bloc, Meruya, IDD, Tebet
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="shrink-0 text-brick" />
                Medan: POS Bloc
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-paper/10 pt-8">
          <p className="text-xs text-paper/36">{data.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
