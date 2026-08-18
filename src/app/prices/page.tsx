import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PricingGrid } from "@/components/PricingGrid";
import { FaqList } from "@/components/FaqList";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Prices", path: "/prices/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Prices | PVDEFEND",
  description:
    "Solar panel bird protection prices: from £350 (up to 6 panels), £475 (up to 10), £599 (up to 14). Fully installed in Southend and Essex. Larger arrays on enquiry.",
  path: "/prices/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs), faqJsonLd(faqs)])} />
      <PageHero
        kicker="Clear installed prices"
        title="Prices"
        intro="Affordable protection. Professional installation. Peace of mind. One-off payment, no hidden costs."
        crumbs={crumbs}
      />
      <section className="section section-white">
        <div className="wrap">
          <PricingGrid />
        </div>
      </section>
      <section className="section section-paper" id="faq">
        <div className="wrap">
          <h2>FAQs</h2>
          <FaqList items={faqs} />
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <LeadForm heading="Get a price for your array" source="prices" />
        </div>
      </section>
    </>
  );
}
