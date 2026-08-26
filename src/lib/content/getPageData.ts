import { notFound } from "next/navigation";
import type { CafeSite, Locale } from "./types";
import { findOutletImage, withOutletImage } from "./outlet-images";

export async function getSiteData(locale: Locale): Promise<CafeSite["site"]> {
  try {
    const mod = (await import(`@/content/${locale}/site`)) as {
      site: CafeSite["site"];
    };
    return mod.site;
  } catch {
    notFound();
  }
}

export async function getHomePage(locale: Locale): Promise<CafeSite["home"]> {
  try {
    const mod = (await import(`@/content/${locale}/home`)) as {
      home: CafeSite["home"];
    };
    return {
      ...mod.home,
      hero: {
        ...mod.home.hero,
        image: {
          src: "/images/concept/hero-meeting-point.webp",
          width: 1586,
          height: 992,
          alt:
            locale === "id"
              ? "Kreator berbincang di meja komunal sebuah kedai kopi kontemporer"
              : "Creators talking around a communal table in a contemporary coffee shop",
        },
      },
      outlets: {
        ...mod.home.outlets,
        items: mod.home.outlets.items.map((outlet) => withOutletImage(outlet, locale)),
      },
      roastery: {
        ...mod.home.roastery,
        image: {
          src: "/images/concept/roastery-craft.webp",
          width: 1448,
          height: 1086,
          alt:
            locale === "id"
              ? "Roaster kopi memeriksa hasil sangrai"
              : "A coffee roaster inspecting a fresh roast",
        },
      },
    };
  } catch {
    notFound();
  }
}

export async function getLocationsPage(locale: Locale): Promise<CafeSite["locations"]> {
  try {
    const mod = (await import(`@/content/${locale}/locations`)) as {
      locations: CafeSite["locations"];
    };
    return {
      ...mod.locations,
      cities: mod.locations.cities.map((city) => ({
        ...city,
        outlets: city.outlets.map((outlet) => withOutletImage(outlet, locale)),
      })),
    };
  } catch {
    notFound();
  }
}

export async function getAllOutlets(locale: Locale): Promise<CafeSite["outlets"]> {
  try {
    const mod = (await import(`@/content/${locale}/outlets`)) as {
      outlets: CafeSite["outlets"];
    };
    return mod.outlets;
  } catch {
    notFound();
  }
}

export async function getOutlet(
  locale: Locale,
  slug: string,
): Promise<CafeSite["outlets"][number] | null> {
  const outlets = await getAllOutlets(locale);
  const outlet = outlets.find((item) => item.slug === slug);
  if (!outlet) return null;

  const heroImage = findOutletImage(outlet.slug, locale, outlet.name);
  return {
    ...outlet,
    heroImage,
    gallery: [
      heroImage,
      {
        src: "/images/concept/hero-meeting-point.webp",
        width: 1586,
        height: 992,
        alt:
          locale === "id"
            ? "Visual konsep suasana pertemuan di meja komunal"
            : "Concept visual of a gathering around a communal table",
      },
      {
        src: "/images/concept/signature-coffee.webp",
        width: 1365,
        height: 1024,
        alt:
          locale === "id"
            ? "Visual konsep kopi dan kudapan khas .TEMU"
            : "Concept visual of .TEMU coffee and a signature snack",
      },
    ],
  };
}

export async function getRoasteryPage(locale: Locale): Promise<CafeSite["roastery"]> {
  try {
    const mod = (await import(`@/content/${locale}/roastery`)) as {
      roastery: CafeSite["roastery"];
    };
    return {
      ...mod.roastery,
      hero: {
        ...mod.roastery.hero,
        image: {
          src: "/images/concept/roastery-craft.webp",
          width: 1448,
          height: 1086,
          alt:
            locale === "id"
              ? "Visual konsep proses pemeriksaan biji kopi di ruang Roastery"
              : "Concept visual of coffee bean inspection in the Roastery",
        },
      },
      roaster: {
        ...mod.roastery.roaster,
        profile: {
          ...mod.roastery.roaster.profile,
          image: {
            src: "/images/concept/roastery-craft.webp",
            width: 1448,
            height: 1086,
            alt:
              locale === "id"
                ? "Visual konsep proses roasting dan quality control"
                : "Concept visual of roasting and quality control",
          },
        },
      },
    };
  } catch {
    notFound();
  }
}

export async function getMenuPage(locale: Locale): Promise<CafeSite["menu"]> {
  try {
    const mod = (await import(`@/content/${locale}/menu`)) as {
      menu: CafeSite["menu"];
    };
    return mod.menu;
  } catch {
    notFound();
  }
}

export async function getStoryPage(locale: Locale): Promise<CafeSite["storyPage"]> {
  try {
    const mod = (await import(`@/content/${locale}/story`)) as {
      story: CafeSite["storyPage"];
    };
    return mod.story;
  } catch {
    notFound();
  }
}

export async function getEventsPage(locale: Locale): Promise<CafeSite["events"]> {
  try {
    const mod = (await import(`@/content/${locale}/events`)) as {
      events: CafeSite["events"];
    };
    return mod.events;
  } catch {
    notFound();
  }
}
