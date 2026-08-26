import type { Metadata } from "next";
import { getEventsPage } from "@/lib/content/getPageData";
import type { Locale } from "@/lib/content/types";
import { EventsPageView } from "@/components/events-page";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const events = await getEventsPage(locale as Locale);

  return {
    title: events.seo.title,
    description: events.seo.description,
    alternates: {
      canonical: `/${locale}/events`,
      languages: { id: "/id/events", en: "/en/events" },
    },
  };
}

export default async function EventsPage({ params }: { params: Params }) {
  const { locale } = await params;
  const events = await getEventsPage(locale as Locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: events.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <EventsPageView events={events} locale={locale as Locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
