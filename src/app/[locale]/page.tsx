import { getHomePage, getRoasteryPage } from "@/lib/content/getPageData";
import { HomeExperience } from "@/components/home-experience";
import type { Locale } from "@/lib/content/types";

type Params = Promise<{ locale: string }>;

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params;
  const activeLocale = locale as Locale;
  const [home, roastery] = await Promise.all([
    getHomePage(activeLocale),
    getRoasteryPage(activeLocale),
  ]);

  return (
    <HomeExperience
      home={home}
      locale={activeLocale}
      roaster={roastery.roaster.profile}
    />
  );
}
