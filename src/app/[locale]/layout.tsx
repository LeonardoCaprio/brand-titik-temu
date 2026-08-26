import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { routing } from "@/i18n/routing";
import { getSiteData } from "@/lib/content/getPageData";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { Providers } from "@/components/providers";
import { AnalyticsBridge } from "@/components/analytics-bridge";
import { SmoothScroll } from "@/components/smooth-scroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type Params = Promise<{ locale: string }>;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const site = await getSiteData(locale as "id" | "en");

  return {
    metadataBase: new URL(site.siteUrl),
    title: site.seo.title,
    description: site.seo.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        id: "/id",
        en: "/en",
      },
    },
    openGraph: {
      title: site.seo.title,
      description: site.seo.description,
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [
        {
          url: "/images/concept/hero-seminyak-origin-v2.webp",
          width: 1600,
          height: 1000,
          alt:
            locale === "id"
              ? "Titik Temu, berawal dari Seminyak"
              : "Titik Temu, beginning in Seminyak",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.title,
      description: site.seo.description,
      images: ["/images/concept/hero-seminyak-origin-v2.webp"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const site = await getSiteData(locale as "id" | "en");
  const messages = await getMessages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: ".TEMU Coffee & Roastery",
    description: site.seo.description,
    servesCuisine: ["Coffee", "Indonesian", "Modern Cafe"],
    areaServed: ["Bali", "Jakarta", "Medan"],
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    url: site.siteUrl,
    telephone: `+${site.whatsapp}`,
    sameAs: [site.footer.instagram],
  };

  return (
    <html
      lang={locale}
      data-theme="light"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper font-body text-espresso">
        <Providers messages={messages} locale={locale}>
          <SmoothScroll>
            <AnalyticsBridge />
            <ScrollProgress />
            <Header brand={site.brand} nav={site.nav} />
            <main className="flex-1">{children}</main>
            <Footer brand={site.brand} data={site.footer} nav={site.nav} />
          </SmoothScroll>
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
