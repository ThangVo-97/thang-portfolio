import type { Metadata } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/500-italic.css";
import "@/app/globals.css";
import { content, localePath, type Locale } from "@/content";
import { profile } from "@/data/profile";
import { asset, siteUrl } from "@/data/site";

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = content[locale].meta;
  const ogImage = {
    url: asset(locale === "vi" ? "/opengraph-image-vi.png" : "/opengraph-image.png"),
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: localePath[locale],
      languages: { en: localePath.en, vi: localePath.vi, "x-default": localePath.en },
    },
    openGraph: {
      type: "website",
      url: localePath[locale],
      locale: locale === "vi" ? "vi_VN" : "en_US",
      title,
      description,
      siteName: profile.nameAscii,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = content[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.nameAscii,
    alternateName: profile.name,
    jobTitle: `Freelance ${profile.title}`,
    description: t.meta.description,
    url: `${siteUrl}${localePath[locale]}`,
    image: `${siteUrl}${asset("/avatar.jpg")}`,
    email: profile.email,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: profile.countryCode },
    sameAs: profile.socials.map((s) => s.href),
    knowsAbout: profile.stack,
  };

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main">
          {t.nav.skip}
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
