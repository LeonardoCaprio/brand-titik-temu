import Image from "next/image";
import { Certificate, Envelope, Phone } from "@phosphor-icons/react/ssr";
import type { Locale, RoasteryPage } from "@/lib/content/types";
import { Reveal } from "./reveal";

export function RoasteryHero({ hero }: { hero: RoasteryPage["hero"] }) {
  return (
    <section className="relative isolate min-h-[44rem] overflow-hidden bg-ink text-paper">
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover opacity-54"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,19,15,.96),rgba(17,19,15,.54)_58%,rgba(17,19,15,.16)),linear-gradient(0deg,rgba(17,19,15,.5),transparent_50%)]" />
      <div className="relative mx-auto flex min-h-[44rem] max-w-[90rem] items-end px-5 py-16 sm:px-8 md:items-center md:py-24 lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">
            {hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-[10ch] font-display text-[clamp(4rem,8vw,8.4rem)] font-medium leading-[0.82] tracking-[-0.045em]">
            {hero.title.join(" ")} {hero.highlight}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-paper/72 sm:text-lg">
            {hero.intro}
          </p>
        </div>
      </div>
    </section>
  );
}

export function RoasteryStory({ story }: { story: RoasteryPage["story"] }) {
  return (
    <section className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-32 lg:px-12">
      <Reveal className="md:col-span-4">
        <p className="font-display text-4xl font-medium text-brick">{story.label}</p>
      </Reveal>
      <div className="md:col-span-7 md:col-start-6">
        <Reveal>
          <h2 className="max-w-[11ch] font-display text-[clamp(3rem,5.7vw,6rem)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
            {story.title.join(" ")} {story.highlight}
          </h2>
        </Reveal>
        <div className="mt-9 space-y-6">
          {story.body.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.07}>
              <p className="text-base leading-relaxed text-ink/66 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RoasterProfileSection({
  roaster,
  locale,
}: {
  roaster: RoasteryPage["roaster"];
  locale: Locale;
}) {
  return (
    <section className="bg-sand px-5 py-20 sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto grid max-w-[90rem] gap-12 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden bg-olive">
            <Image
              src={roaster.profile.image.src}
              alt={roaster.profile.image.alt}
              width={roaster.profile.image.width}
              height={roaster.profile.image.height}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-ink/44">
            {locale === "id"
              ? "Visual proses roasting, bukan foto profil."
              : "Roasting process visual, not a profile photograph."}
          </p>
        </Reveal>
        <Reveal className="md:col-span-5 md:col-start-8" delay={0.08}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brick">
            {roaster.label}
          </p>
          <h2 className="mt-5 font-display text-[clamp(3.2rem,5.2vw,5.8rem)] font-medium leading-[0.88] tracking-[-0.04em] text-ink">
            {roaster.profile.name}
          </h2>
          <p className="mt-5 border-l-2 border-brick pl-5 text-sm font-semibold leading-relaxed text-ink/64">
            {roaster.profile.role}
          </p>
          <div className="mt-7 space-y-4">
            {roaster.profile.bio.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-ink/62 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
          {roaster.profile.credentials.length ? (
            <ul className="mt-8 border-t border-ink/16 pt-5">
              {roaster.profile.credentials.map((credential) => (
                <li
                  key={credential}
                  className="flex min-h-10 items-center gap-3 border-b border-ink/10 py-2 text-sm text-ink/68"
                >
                  <Certificate
                    aria-hidden="true"
                    size={17}
                    className="shrink-0 text-brick"
                  />
                  {credential}
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

export function BeanSourcingSection({ beans }: { beans: RoasteryPage["beans"] }) {
  return (
    <section className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-32 lg:px-12">
      <Reveal>
        <h2 className="max-w-[10ch] font-display text-[clamp(3.2rem,6vw,6.4rem)] font-medium leading-[0.88] tracking-[-0.04em] text-ink">
          {beans.title.join(" ")} {beans.highlight}
        </h2>
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/62 sm:text-lg">
          {beans.body}
        </p>
      </Reveal>
      {beans.origins.length ? (
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
          {beans.origins.map((origin, index) => (
            <Reveal key={origin.name} delay={index * 0.05}>
              <article className="min-h-64 border border-ink/10 bg-paper p-6 sm:p-7">
                <p className="font-display text-4xl text-brick">0{index + 1}</p>
                <h3 className="mt-6 font-display text-2xl font-medium text-ink">
                  {origin.name}
                </h3>
                <p className="mt-2 text-sm text-ink/48">{origin.origin}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-olive">
                  {origin.process}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/58">
                  {origin.notes}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export function WholesaleSection({
  wholesale,
  locale,
}: {
  wholesale: RoasteryPage["wholesale"];
  locale: Locale;
}) {
  const message =
    locale === "id"
      ? "Halo .TEMU Roastery, saya tertarik dengan wholesale partnership"
      : "Hello .TEMU Roastery, I am interested in a wholesale partnership";
  const waLink = `https://wa.me/${wholesale.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section className="bg-olive px-5 py-20 text-paper sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto grid max-w-[90rem] gap-10 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/54">
            {wholesale.label}
          </p>
          <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(3.4rem,6.3vw,6.8rem)] font-medium leading-[0.86] tracking-[-0.04em]">
            {wholesale.title.join(" ")} {wholesale.highlight}
          </h2>
        </Reveal>
        <Reveal className="md:col-span-4" delay={0.08}>
          <p className="text-base leading-relaxed text-paper/68">{wholesale.body}</p>
          <div className="mt-7 flex flex-col items-start gap-3">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              data-event="roastery_wholesale_whatsapp"
              className="inline-flex min-h-12 items-center gap-2 bg-brick px-6 text-sm font-bold text-paper hover:bg-brick-light"
            >
              <Phone aria-hidden="true" size={17} weight="fill" />
              {wholesale.ctaLabel}
            </a>
            <a
              href={`mailto:${wholesale.email}`}
              data-event="roastery_wholesale_email"
              className="inline-flex min-h-11 items-center gap-2 border-b border-paper/56 text-sm font-semibold text-paper/78"
            >
              <Envelope aria-hidden="true" size={16} />
              {wholesale.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
