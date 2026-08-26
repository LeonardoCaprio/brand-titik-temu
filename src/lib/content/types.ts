export type Locale = "id" | "en";

export interface Brand {
  name: string;
  mark: string;
  tagline: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ImageData {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Seo {
  title: string;
  description: string;
}

export interface Footer {
  note: string;
  copyright: string;
  whatsapp: string;
  whatsappDisplay: string;
  instagram: string;
  instagramHandle: string;
}

export interface SiteData {
  brand: Brand;
  nav: NavLink[];
  footer: Footer;
  whatsapp: string;
  siteUrl: string;
  seo: Seo;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Hero {
  eyebrow: string;
  title: string[];
  highlight: string;
  intro: string;
  ctaLabel: string;
  secondaryLabel: string;
  image: ImageData;
}

export interface OutletCard {
  slug: string;
  name: string;
  city: string;
  cityKey: "bali" | "jakarta" | "medan";
  blurb: string;
  image: ImageData;
}

export interface RoasteryHighlight {
  eyebrow: string;
  title: string[];
  highlight: string;
  body: string;
  ctaLabel: string;
  image: ImageData;
}

export interface StoryExcerpt {
  eyebrow: string;
  title: string[];
  highlight: string;
  body: string;
}

export interface HomePage {
  hero: Hero;
  stats: Stat[];
  outlets: {
    label: string;
    title: string[];
    highlight: string;
    ctaLabel: string;
    items: OutletCard[];
  };
  roastery: RoasteryHighlight;
  story: StoryExcerpt;
  cta: {
    label: string;
    title: string[];
    highlight: string;
    body: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
}

export interface OutletFacility {
  type: "private-room";
  capacity: string;
  hasSmartTv: boolean;
}

export interface OutletDetail {
  slug: string;
  name: string;
  city: string;
  cityKey: "bali" | "jakarta" | "medan";
  tagline: string;
  story: string[];
  heroImage: ImageData;
  gallery: ImageData[];
  address: string;
  hours: string;
  whatsapp: string;
  whatsappDisplay: string;
  mapsUrl: string;
  facilities: OutletFacility[];
  balesinOutletId?: number;
}

export interface LocationsPage {
  label: string;
  title: string[];
  highlight: string;
  intro: string;
  cities: {
    key: "bali" | "jakarta" | "medan";
    name: string;
    outlets: OutletCard[];
  }[];
}

export interface RoasterProfile {
  name: string;
  role: string;
  bio: string[];
  credentials: string[];
  image: ImageData;
}

export interface BeanOrigin {
  name: string;
  origin: string;
  process: string;
  notes: string;
}

export interface RoasteryPage {
  hero: Hero;
  story: {
    label: string;
    title: string[];
    highlight: string;
    body: string[];
  };
  roaster: {
    label: string;
    title: string[];
    highlight: string;
    profile: RoasterProfile;
  };
  beans: {
    label: string;
    title: string[];
    highlight: string;
    body: string;
    origins: BeanOrigin[];
  };
  wholesale: {
    label: string;
    title: string[];
    highlight: string;
    body: string;
    email: string;
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    ctaLabel: string;
  };
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string | null;
}

export interface MenuCategory {
  id: number;
  name: string;
  superGroup: "coffee" | "non-coffee" | "food" | "addons";
  items: MenuItem[];
}

export interface MenuPage {
  label: string;
  title: string[];
  highlight: string;
  intro: string;
  orderCtaLabel: string;
  outletSelectLabel: string;
  categories: MenuCategory[];
  outlets: { slug: string; name: string; whatsapp: string }[];
}

export interface StoryPage {
  seo: Seo;
  hero: {
    label: string;
    title: string;
    intro: string;
  };
  timeline: {
    year: string;
    title: string;
    body: string;
  }[];
  belief: {
    title: string;
    body: string;
    principles: {
      title: string;
      body: string;
    }[];
  };
  cta: {
    title: string;
    body: string;
    label: string;
  };
}

export interface EventsPage {
  seo: Seo;
  hero: {
    label: string;
    title: string;
    intro: string;
  };
  formats: {
    title: string;
    body: string;
  }[];
  spaces: {
    title: string;
    body: string;
  };
  inquiry: {
    title: string;
    body: string;
    ctaLabel: string;
    whatsapp: string;
  };
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface CafeSite {
  site: SiteData;
  home: HomePage;
  locations: LocationsPage;
  outlets: OutletDetail[];
  roastery: RoasteryPage;
  menu: MenuPage;
  storyPage: StoryPage;
  events: EventsPage;
}
