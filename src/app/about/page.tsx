import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { TrustStrip } from "@/components/TrustStrip";
import { Reviews } from "@/components/Reviews";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import Link from "next/link";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about/" },
];

export const metadata: Metadata = pageMetadata({
  title: "About PVDEFEND | Solar Panel Bird Protection Specialists",
  description:
    "PVDEFEND exists to protect the solar investment you’ve already made. Specialist bird protection for rooftop solar in Southend, Essex and surrounding areas.",
  path: "/about/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs)])} />
      <PageHero
        kicker="The company"
        title="About PVDEFEND"
        intro={site.tagline}
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap prose">
          <p>
            PVDEFEND exists because many solar installations were never fitted with bird protection. Homeowners often
            do not realise there is an accessible nesting space beneath the panels until birds are already using it.
          </p>
          <p>
            We are not another pest-control company. The work is solar-specific: closing the perimeter of an array
            with materials and fixings that belong on a PV roof, then treating the roof, gutters and system as part of
            the same investment.
          </p>
          <p>
            The company is based around {site.locality}, working across {site.region}, with a structure built to expand
            through East London, Kent, Hertfordshire and eventually nationwide. Coverage is honest: if we cannot
            attend, we will say so.
          </p>
          <h2>How we talk about risk</h2>
          <p>
            Nesting can contribute to debris, blocked drainage, staining, reduced light on the cells and additional
            electrical risk where dry material sits around cabling. We do not say your roof will leak, or that birds
            cut output by a fixed percentage. The point is preventative: check the array before a small gap becomes a
            larger job.
          </p>
          <h2>Wildlife law</h2>
          <p>
            Wild birds, their nests and eggs are protected by UK law. PVDEFEND will not disturb an active nest. If
            eggs or chicks are present, work waits. Please do not try to block an active nest yourself.
          </p>
          <p>
            See <Link href="/solar-panel-bird-protection/">how protection works</Link>,{" "}
            <Link href="/prices/">current prices</Link> or{" "}
            <Link href="/solar-roof-check/">book the free check</Link>.
          </p>
          <CtaRow />
        </div>
      </section>
      <section className="section section-dark">
        <div className="wrap">
          <h2>Trust, without invented badges</h2>
          <TrustStrip />
          <div style={{ marginTop: "1.2rem" }}>
            <Reviews />
          </div>
        </div>
      </section>
    </>
  );
}
