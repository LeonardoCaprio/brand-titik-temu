import Image from "next/image";
import type { EventsPage as EventsPageData, Locale } from "@/lib/content/types";
import { Reveal } from "./reveal";

export function EventsPageView({
  events,
  locale,
}: {
  events: EventsPageData;
  locale: Locale;
}) {
  const isId = locale === "id";
  const inquiryText = encodeURIComponent(
    isId
      ? "Halo .TEMU, saya ingin menanyakan ruang untuk event. Kota: ... Jumlah tamu: ... Tanggal: ..."
      : "Hello .TEMU, I would like to ask about an event space. City: ... Guest count: ... Date: ...",
  );

  return (
    <>
      <section className="relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden bg-ink text-paper">
        <Image
          src="/images/concept/hero-meeting-point.webp"
          alt={
            isId
              ? "Sekelompok orang berbincang di meja komunal sebuah kedai kopi"
              : "A group talking around a communal table in a coffee shop"
          }
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,19,15,.94)_0%,rgba(17,19,15,.7)_44%,rgba(17,19,15,.16)_78%),linear-gradient(0deg,rgba(17,19,15,.5),transparent_55%)]" />
        <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[90rem] items-end px-5 py-12 sm:px-8 md:items-center lg:px-12">
          <div className="max-w-[48rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/62">
              {events.hero.label}
            </p>
            <h1 className="mt-6 max-w-[11ch] font-display text-[clamp(3.5rem,7vw,7.2rem)] font-medium leading-[0.86] tracking-[-0.045em]">
              {events.hero.title}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/76 sm:text-lg">
              {events.hero.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-32 lg:px-12">
        <h2 className="max-w-[11ch] font-display text-[clamp(3.1rem,5.7vw,6.2rem)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
          {isId
            ? "Pertemuan yang bisa kami bantu siapkan."
            : "Meetings we can help bring together."}
        </h2>
        <div className="mt-14 grid border-t border-ink/16 md:grid-cols-12">
          <Reveal className="bg-olive px-7 py-10 text-paper md:col-span-7 md:min-h-[28rem] md:px-10 md:py-12">
            <p className="max-w-[11ch] font-display text-[clamp(2.8rem,4.6vw,5.2rem)] font-medium leading-[0.92]">
              {events.formats[0].title}
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/72">
              {events.formats[0].body}
            </p>
          </Reveal>
          <div className="md:col-span-5 md:pl-10">
            {events.formats.slice(1).map((format, index) => (
              <Reveal key={format.title} delay={index * 0.06}>
                <article className="border-b border-ink/16 py-9 md:py-12">
                  <h3 className="font-display text-3xl font-medium text-ink">
                    {format.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-ink/64">
                    {format.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="grid bg-sand md:grid-cols-2 md:items-stretch">
        <div className="relative aspect-[4/3] min-h-80 md:aspect-auto">
          <Image
            src="/images/outlets/tebet-concept.webp"
            alt={
              isId
                ? "Visual konsep ruang Titik Temu untuk pertemuan dan workshop"
                : "Concept visual of a Titik Temu space for meetings and workshops"
            }
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex items-center px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-16">
          <Reveal>
            <h2 className="max-w-[11ch] font-display text-[clamp(3rem,5vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.04em] text-ink">
              {events.spaces.title}
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/66">
              {events.spaces.body}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-olive px-5 py-20 text-paper sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[90rem]">
          <h2 className="max-w-[12ch] font-display text-[clamp(3rem,5.8vw,6.3rem)] font-medium leading-[0.88] tracking-[-0.04em]">
            {events.inquiry.title}
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-paper/72">
            {events.inquiry.body}
          </p>
          <a
            href={`https://wa.me/${events.inquiry.whatsapp}?text=${inquiryText}`}
            target="_blank"
            rel="noopener noreferrer"
            data-event="events_whatsapp_inquiry"
            className="mt-8 inline-flex min-h-12 items-center bg-brick px-6 text-sm font-bold text-paper transition-[background-color,transform] hover:bg-brick-light active:translate-y-px"
          >
            {events.inquiry.ctaLabel}
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8 md:py-28">
        <h2 className="font-display text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
          FAQ
        </h2>
        <div className="mt-8 border-t border-ink/16">
          {events.faq.map((item) => (
            <details key={item.question} className="group border-b border-ink/16 py-6">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-medium text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="text-brick group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-2 pt-4 text-base leading-relaxed text-ink/64">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
