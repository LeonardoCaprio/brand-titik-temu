import Image from "next/image";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Television,
  Users,
} from "@phosphor-icons/react/ssr";
import type { Locale, OutletDetail } from "@/lib/content/types";
import { Reveal } from "./reveal";

const copy = {
  id: {
    address: "Alamat",
    hours: "Jam buka",
    maps: "Buka di Maps",
    facilities: "Fasilitas",
    privateRoom: "Ruang private",
    concept:
      "Galeri menggabungkan foto lokasi dan visual konsep untuk kebutuhan presentasi.",
  },
  en: {
    address: "Address",
    hours: "Opening hours",
    maps: "Open in Maps",
    facilities: "Facilities",
    privateRoom: "Private room",
    concept:
      "The gallery combines location photography and concept visuals for presentation purposes.",
  },
} as const;

export function OutletHero({ outlet }: { outlet: OutletDetail }) {
  return (
    <section className="relative isolate min-h-[42rem] overflow-hidden bg-ink text-paper">
      <Image
        src={outlet.heroImage.src}
        alt={outlet.heroImage.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover opacity-58"
      />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,19,15,.9),rgba(17,19,15,.04)_68%)]" />
      <div className="relative mx-auto flex min-h-[42rem] max-w-[90rem] items-end px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/58">
            {outlet.city}
          </p>
          <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(4rem,8vw,8rem)] font-medium leading-[0.84] tracking-[-0.045em]">
            {outlet.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/72 sm:text-lg">
            {outlet.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}

export function OutletStory({ outlet }: { outlet: OutletDetail }) {
  return (
    <section className="mx-auto grid max-w-[90rem] gap-9 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28 lg:px-12">
      <Reveal className="md:col-span-3">
        <p className="font-display text-5xl text-brick">.TEMU</p>
      </Reveal>
      <div className="space-y-7 md:col-span-7 md:col-start-5">
        {outlet.story.map((paragraph, index) => (
          <Reveal key={paragraph} delay={index * 0.07}>
            <p className="font-display text-2xl leading-relaxed text-ink sm:text-3xl">
              {paragraph}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function OutletGallery({
  outlet,
  locale,
}: {
  outlet: OutletDetail;
  locale: Locale;
}) {
  const t = copy[locale];
  return (
    <section className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-3 md:grid-cols-12 md:grid-rows-2">
        {outlet.gallery.map((image, index) => (
          <Reveal
            key={`${image.src}-${index}`}
            className={index === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}
            delay={index * 0.06}
          >
            <div
              className={`relative overflow-hidden bg-sand ${index === 0 ? "aspect-[4/5] md:h-full md:aspect-auto" : "aspect-[4/3]"}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 58vw"
                    : "(max-width: 768px) 100vw, 42vw"
                }
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink/42">{t.concept}</p>
    </section>
  );
}

export function OutletInfoBar({
  outlet,
  locale,
}: {
  outlet: OutletDetail;
  locale: Locale;
}) {
  const t = copy[locale];
  const message =
    locale === "id"
      ? `Halo ${outlet.name}, saya ingin reservasi`
      : `Hello ${outlet.name}, I would like to make a reservation`;
  const waLink = `https://wa.me/${outlet.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="grid bg-sand md:grid-cols-12">
        <div className="space-y-7 p-7 sm:p-10 md:col-span-7 md:p-12">
          <div className="flex items-start gap-4">
            <MapPin
              aria-hidden="true"
              size={21}
              className="mt-0.5 shrink-0 text-brick"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/42">
                {t.address}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/72">
                {outlet.address}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Clock
              aria-hidden="true"
              size={21}
              className="mt-0.5 shrink-0 text-brick"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/42">
                {t.hours}
              </p>
              <p className="mt-2 text-sm text-ink/72">{outlet.hours}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-3 border-t border-ink/12 p-7 sm:p-10 md:col-span-5 md:border-l md:border-t-0 md:p-12">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            data-event="outlet_whatsapp_reservation"
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-brick px-6 text-sm font-bold text-paper hover:bg-brick-light"
          >
            <Phone aria-hidden="true" size={16} weight="fill" />
            {outlet.whatsappDisplay}
          </a>
          <a
            href={outlet.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-event="outlet_maps_open"
            className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink/20 px-6 text-sm font-bold text-ink hover:border-ink/52"
          >
            {t.maps}
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function OutletFacilities({
  outlet,
  locale,
}: {
  outlet: OutletDetail;
  locale: Locale;
}) {
  const t = copy[locale];
  if (!outlet.facilities.length) return null;
  return (
    <section className="mx-auto max-w-[90rem] px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
      <Reveal>
        <h2 className="font-display text-4xl font-medium text-ink">{t.facilities}</h2>
      </Reveal>
      <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-4">
        {outlet.facilities.map((facility, index) => (
          <Reveal key={`${facility.type}-${index}`}>
            <article className="flex min-h-28 items-center gap-4 border border-ink/10 bg-paper p-6">
              <Users aria-hidden="true" size={25} className="shrink-0 text-brick" />
              <div>
                <p className="font-display text-xl font-medium text-ink">
                  {t.privateRoom}
                </p>
                <p className="mt-1 text-sm text-ink/52">{facility.capacity}</p>
              </div>
              {facility.hasSmartTv ? (
                <div className="ml-auto flex items-center gap-2 text-xs text-ink/48">
                  <Television aria-hidden="true" size={17} />
                  Smart TV
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
