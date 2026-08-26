import type { ImageData, Locale, OutletCard } from "./types";

const outletImages: Record<string, Omit<ImageData, "alt">> = {
  sarinah: {
    src: "/images/outlets/sarinah.webp",
    width: 2500,
    height: 3750,
  },
  scbd: {
    src: "/images/outlets/scbd.webp",
    width: 2500,
    height: 1756,
  },
  agora: {
    src: "/images/outlets/agora.webp",
    width: 2500,
    height: 1666,
  },
  mbloc: {
    src: "/images/outlets/m-bloc.webp",
    width: 2500,
    height: 1667,
  },
  meruya: {
    src: "/images/outlets/meruya-concept.webp",
    width: 1448,
    height: 1086,
  },
  idd: {
    src: "/images/outlets/idd.webp",
    width: 574,
    height: 1020,
  },
  tebet: {
    src: "/images/outlets/tebet-concept.webp",
    width: 1448,
    height: 1086,
  },
  seminyak: {
    src: "/images/outlets/seminyak.webp",
    width: 2500,
    height: 1667,
  },
  ubud: {
    src: "/images/outlets/ubud.webp",
    width: 2500,
    height: 1667,
  },
  medan: {
    src: "/images/outlets/medan-concept.webp",
    width: 1448,
    height: 1086,
  },
};

const conceptSlugs = new Set(["meruya", "tebet", "medan"]);

export function withOutletImage(outlet: OutletCard, locale: Locale): OutletCard {
  const image = outletImages[outlet.slug];

  if (!image) return outlet;

  const isConcept = conceptSlugs.has(outlet.slug);
  const alt =
    locale === "id"
      ? isConcept
        ? `Visual konsep suasana ${outlet.name}, bukan foto outlet aktual`
        : `Suasana ${outlet.name}`
      : isConcept
        ? `Concept atmosphere for ${outlet.name}, not an actual outlet photograph`
        : `The atmosphere at ${outlet.name}`;

  return { ...outlet, image: { ...image, alt } };
}

export function findOutletImage(slug: string, locale: Locale, name: string): ImageData {
  const image = outletImages[slug];
  const isConcept = conceptSlugs.has(slug);

  return {
    ...image,
    alt:
      locale === "id"
        ? isConcept
          ? `Visual konsep suasana ${name}, bukan foto outlet aktual`
          : `Suasana ${name}`
        : isConcept
          ? `Concept atmosphere for ${name}, not an actual outlet photograph`
          : `The atmosphere at ${name}`,
  };
}
