import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Link } from "@/i18n/navigation";
import type { OutletCard as OutletCardType } from "@/lib/content/types";

export function OutletCard({ outlet }: { outlet: OutletCardType }) {
  return (
    <Link
      href={`/locations/${outlet.slug}`}
      data-event="locations_outlet_open"
      className="group block h-full border border-ink/10 bg-paper"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={outlet.image.src}
          alt={outlet.image.alt}
          width={outlet.image.width}
          height={outlet.image.height}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 38vw"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/42 via-transparent to-transparent" />
        <p className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-paper/72">
          {outlet.city}
        </p>
      </div>
      <div className="min-h-48 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-5">
          <h3 className="font-display text-3xl font-medium leading-none text-ink">
            {outlet.name}
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            size={20}
            className="mt-1 shrink-0 text-brick transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/58">
          {outlet.blurb}
        </p>
      </div>
    </Link>
  );
}
