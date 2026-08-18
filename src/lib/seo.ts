import type { Metadata } from "next";
import { site, absoluteUrl } from "@/lib/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  noIndex,
}: MetaInput): Metadata {
  const canonical = absoluteUrl(path);
  const openGraphTitle = ogTitle ?? title;
  const openGraphDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: canonical,
      siteName: site.name,
      title: openGraphTitle,
      description: openGraphDescription,
      images: [
        {
          url: absoluteUrl("/brand/og-1200x630.jpg"),
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.descriptor}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description: openGraphDescription,
      images: [absoluteUrl("/brand/og-1200x630.jpg")],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.descriptor,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: absoluteUrl("/brand/logo-full.png"),
    logo: absoluteUrl("/brand/icon.png"),
    slogan: site.slogan,
    areaServed: [
      { "@type": "City", name: "Southend-on-Sea" },
      { "@type": "AdministrativeArea", name: "Essex" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    sameAs: [site.instagram, site.facebook].filter(Boolean),
    priceRange: "£350-£599",
  };
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    logo: absoluteUrl("/brand/icon.png"),
    image: absoluteUrl("/brand/og-1200x630.jpg"),
    sameAs: [site.instagram, site.facebook].filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.descriptor,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-GB",
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": `${site.url}/#business` },
    areaServed: ["Southend-on-Sea", "Essex", "United Kingdom"],
    serviceType: "Solar panel bird protection",
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
