import type { Metadata } from "next";
import { getStoryPage } from "@/lib/content/getPageData";
import type { Locale } from "@/lib/content/types";
import { StoryPageView } from "@/components/story-page";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const story = await getStoryPage(locale as Locale);

  return {
    title: story.seo.title,
    description: story.seo.description,
    alternates: {
      canonical: `/${locale}/story`,
      languages: { id: "/id/story", en: "/en/story" },
    },
  };
}

export default async function StoryPage({ params }: { params: Params }) {
  const { locale } = await params;
  const story = await getStoryPage(locale as Locale);

  return <StoryPageView story={story} locale={locale as Locale} />;
}
