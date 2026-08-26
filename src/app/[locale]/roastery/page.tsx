import type { Metadata } from "next";
import { getRoasteryPage } from "@/lib/content/getPageData";
import {
  RoasteryHero,
  RoasteryStory,
  RoasterProfileSection,
  BeanSourcingSection,
  WholesaleSection,
} from "@/components/roastery-sections";
import type { Locale } from "@/lib/content/types";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";
  return {
    title: isId ? "Roastery .TEMU" : ".TEMU Roastery",
    description: isId
      ? "Kenali proses roasting, Head Roaster, single origin, dan program wholesale .TEMU."
      : "Explore .TEMU's roasting process, Head Roaster, single origins, and wholesale programme.",
    alternates: {
      canonical: `/${locale}/roastery`,
      languages: {
        id: "/id/roastery",
        en: "/en/roastery",
      },
    },
  };
}

export default async function RoasteryPage({ params }: { params: Params }) {
  const { locale } = await params;
  const activeLocale = locale as Locale;
  const roastery = await getRoasteryPage(activeLocale);

  return (
    <>
      <RoasteryHero hero={roastery.hero} />
      <RoasteryStory story={roastery.story} />
      <RoasterProfileSection roaster={roastery.roaster} locale={activeLocale} />
      <BeanSourcingSection beans={roastery.beans} />
      <WholesaleSection wholesale={roastery.wholesale} locale={activeLocale} />
    </>
  );
}
