import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale, StoryPage as StoryPageData } from "@/lib/content/types";
import { Reveal } from "./reveal";

export function StoryPageView({
  story,
  locale,
}: {
  story: StoryPageData;
  locale: Locale;
}) {
  return (
    <>
      <section className="relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden bg-olive text-paper">
        <Image
          src="/images/concept/hero-seminyak-origin-v2.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[66%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(41,50,38,.98)_0%,rgba(41,50,38,.84)_40%,rgba(41,50,38,.16)_76%),linear-gradient(0deg,rgba(17,19,15,.45),transparent_55%)]" />
        <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[90rem] items-end px-5 py-12 sm:px-8 md:items-center lg:px-12">
          <div className="max-w-[48rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/62">
              {story.hero.label}
            </p>
            <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(3.5rem,7vw,7.3rem)] font-medium leading-[0.86] tracking-[-0.045em]">
              {story.hero.title}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/76 sm:text-lg">
              {story.hero.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-32 lg:px-12">
        <div className="grid md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="sticky top-28 max-w-[8ch] font-display text-[clamp(3rem,5vw,5.6rem)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
              {locale === "id"
                ? "Dari satu titik ke kota berikutnya."
                : "From one point to the next city."}
            </h2>
          </div>
          <div className="mt-14 md:col-span-7 md:col-start-6 md:mt-0">
            {story.timeline.map((item, index) => (
              <Reveal key={`${item.year}-${item.title}`} delay={index * 0.04}>
                <article className="grid gap-4 border-t border-ink/16 py-8 sm:grid-cols-[7rem_1fr] md:py-11">
                  <p className="font-display text-2xl font-medium text-brick">
                    {item.year}
                  </p>
                  <div>
                    <h3 className="font-display text-3xl font-medium leading-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/64">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand px-5 py-20 sm:px-8 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[90rem]">
          <Reveal>
            <h2 className="max-w-[11ch] font-display text-[clamp(3.2rem,6vw,6.5rem)] font-medium leading-[0.88] tracking-[-0.04em] text-ink">
              {story.belief.title}
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/66">
              {story.belief.body}
            </p>
          </Reveal>

          <div className="mt-14 grid border-t border-ink/16 md:grid-cols-12">
            <Reveal className="py-9 md:col-span-6 md:border-r md:border-ink/16 md:pr-12 md:py-12">
              <p className="font-display text-[clamp(2.4rem,4vw,4.8rem)] font-medium leading-[0.92] text-olive">
                {story.belief.principles[0].title}
              </p>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink/64">
                {story.belief.principles[0].body}
              </p>
            </Reveal>
            <div className="md:col-span-6 md:pl-12">
              {story.belief.principles.slice(1).map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.06}>
                  <article className="border-t border-ink/16 py-9 first:border-t-0 md:py-12">
                    <h3 className="font-display text-3xl font-medium text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-3 max-w-md text-base leading-relaxed text-ink/64">
                      {principle.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-olive px-5 py-20 text-paper sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[90rem] gap-8 md:grid-cols-12 md:items-end">
          <h2 className="max-w-[11ch] font-display text-[clamp(3rem,5.8vw,6.4rem)] font-medium leading-[0.88] tracking-[-0.04em] md:col-span-8">
            {story.cta.title}
          </h2>
          <div className="md:col-span-4">
            <p className="text-base leading-relaxed text-paper/72">{story.cta.body}</p>
            <Link
              href="/locations"
              data-event="story_find_outlet"
              className="mt-7 inline-flex min-h-12 items-center bg-brick px-6 text-sm font-bold text-paper transition-[background-color,transform] hover:bg-brick-light active:translate-y-px"
            >
              {story.cta.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
