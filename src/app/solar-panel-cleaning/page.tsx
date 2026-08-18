import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { extraServices } from "@/lib/services";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import Link from "next/link";

const service = extraServices[0];
const crumbs = [
  { name: "Home", path: "/" },
  { name: service.h1, path: service.path },
];

export const metadata: Metadata = pageMetadata({
  title: service.title,
  description: service.description,
  path: service.path,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({ name: service.h1, description: service.description, path: service.path }),
        ])}
      />
      <PageHero kicker="Essex solar care" title={service.h1} intro={service.body[0]} crumbs={crumbs} />
      <section className="section section-paper">
        <div className="wrap prose">
          {service.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Cleaning is most effective when birds no longer have access under the array. If nesting is active or the
            perimeter is open, we will usually recommend{" "}
            <Link href="/solar-panel-bird-protection/">bird protection</Link> as well as a clean.
          </p>
          <CtaRow />
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <LeadForm heading="Ask about cleaning or a free check" source="cleaning" />
        </div>
      </section>
    </>
  );
}
