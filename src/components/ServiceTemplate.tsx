import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { PricingGrid } from "@/components/PricingGrid";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { FaqList } from "@/components/FaqList";
import { breadcrumbJsonLd, faqJsonLd, jsonLdGraph, serviceJsonLd } from "@/lib/seo";
import { faqs } from "@/lib/faqs";
import type { ServicePage } from "@/lib/services";
import Link from "next/link";

export function ServiceTemplate({ service }: { service: ServicePage }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: service.h1, path: service.path },
  ];

  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: service.h1,
            description: service.description,
            path: service.path,
          }),
          faqJsonLd(faqs.slice(0, 8)),
        ])}
      />
      <PageHero kicker={service.keyword} title={service.h1} intro={service.intro[0]} crumbs={crumbs} />
      <section className="section section-paper">
        <div className="wrap prose">
          {service.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <CtaRow />
        </div>
      </section>
      <section className="section section-dark">
        <div className="wrap grid-3">
          {service.points.map((point) => (
            <article key={point.title} className="card-dark">
              <h2 style={{ fontSize: "1.35rem" }}>{point.title}</h2>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <PricingGrid heading="Typical installed prices" />
        </div>
      </section>
      <section className="section section-paper">
        <div className="wrap">
          <h2>Common questions</h2>
          <FaqList items={faqs.slice(0, 8)} />
          <p style={{ marginTop: "1rem" }}>
            Related: <Link href="/solar-panel-bird-protection/">bird protection</Link>,{" "}
            <Link href="/pigeon-proofing-solar-panels/">pigeon proofing</Link>,{" "}
            <Link href="/bird-proofing-solar-panels/">bird proofing</Link>,{" "}
            <Link href="/solar-panel-bird-proofing/">bird proofing systems</Link>,{" "}
            <Link href="/areas/essex/">Essex coverage</Link>.
          </p>
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <LeadForm source={service.slug} />
        </div>
      </section>
    </>
  );
}
