import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { extraServices } from "@/lib/services";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import Link from "next/link";

const service = extraServices[1];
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
      <PageHero kicker="Practical support" title={service.h1} intro={service.body[0]} crumbs={crumbs} />
      <section className="section section-paper">
        <div className="wrap prose">
          {service.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>What a visual health check looks for</h2>
          <ul>
            <li>Obvious bird access, nesting material or fouling</li>
            <li>Debris at the panel edge and in nearby gutters where visible</li>
            <li>Whether protection is already fitted, and whether it still looks complete</li>
          </ul>
          <p>
            For electrical faults, inverter errors or isolation work you will need a qualified electrician. We will
            not pretend otherwise. If you also need{" "}
            <Link href="/solar-panel-cleaning/">panel cleaning</Link> or{" "}
            <Link href="/solar-panel-bird-proofing/">bird proofing</Link>, we can cover that on the same visit where
            it is safe to do so.
          </p>
          <CtaRow />
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <LeadForm heading="Book a visual check" source="maintenance" />
        </div>
      </section>
    </>
  );
}
