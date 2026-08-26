import type { Metadata } from "next";
import { getMenuPage } from "@/lib/content/getPageData";
import { MenuPageView } from "@/components/menu-page";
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
    title: isId ? "Menu .TEMU Coffee & Roastery" : ".TEMU Coffee & Roastery Menu",
    description: isId
      ? "Jelajahi kopi, minuman, dan makanan .TEMU, lalu hubungi outlet pilihan Anda."
      : "Explore .TEMU coffee, drinks, and food, then contact your preferred outlet.",
    alternates: {
      canonical: `/${locale}/menu`,
      languages: {
        id: "/id/menu",
        en: "/en/menu",
      },
    },
  };
}

export default async function MenuPage({ params }: { params: Params }) {
  const { locale } = await params;
  const activeLocale = locale as Locale;
  const menu = await getMenuPage(activeLocale);
  return <MenuPageView menu={menu} locale={activeLocale} />;
}
