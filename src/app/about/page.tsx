import type { Metadata } from "next";
import Link from "next/link";
import { CtaRow } from "@/components/CtaRow";
import { TrustStrip } from "@/components/TrustStrip";
import { Reviews } from "@/components/Reviews";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about/" },
];

export const metadata: Metadata = pageMetadata({
  title: "About PVDEFEND | Solar Panel Bird Protection Specialists",
  description:
    "PVDEFEND exists to protect the solar investment you've already made. Specialist bird protection for rooftop solar in Southend, Essex and surrounding areas.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs)])} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="kicker">Who we are</p>
          <h1>About PVDEFEND</h1>
          <p className="lead">{site.tagline}</p>
        </div>
      </section>

      {/* Story */}
      <section className="section section-paper">
        <div className="wrap prose">
          <h2>Why PVDEFEND exists</h2>
          <p>
            PVDEFEND exists because many solar installations were never fitted with bird protection.
            Homeowners often do not realise there is an accessible nesting space beneath the panels
            until birds are already using it.
          </p>
          <p>
            We are not another pest-control company. The work is solar-specific: closing the
            perimeter of an array with materials and fixings that belong on a PV roof, then
            treating the roof, gutters and system as part of the same investment.
          </p>
          <p>
            The company is based around {site.locality}, working across {site.region}, with a
            structure built to expand through East London, Kent, Hertfordshire and eventually
            nationwide. Coverage is honest — if we cannot attend, we will say so.
          </p>

          <h2>How we talk about risk</h2>
          <p>
            Nesting can contribute to debris, blocked drainage, staining, reduced light on the
            cells and additional electrical risk where dry material sits around cabling. We do not
            say your roof will leak, or that birds cut output by a fixed percentage. The point is
            preventative: check the array before a small gap becomes a larger job.
          </p>

          <h2>The law we follow</h2>
          <p>
            Wild birds, their nests and eggs are protected by UK law under the Wildlife &amp;
            Countryside Act 1981. PVDEFEND will never disturb an active nest. If eggs or chicks
            are present, work waits until it is safe and lawful to proceed. We recommend
            installation between September and February when the risk of encountering an active
            nest is lowest.
          </p>
          <p>
            See{" "}
            <Link href="/why-bird-protection/">why getting protection in place before nesting starts</Link>{" "}
            is so important.
          </p>

          <h2>What we do not claim</h2>
          <p>
            We do not publish fake reviews or invented customer numbers. We do not claim
            accreditations we do not hold. Insurance, trade memberships and star ratings only
            appear on the site once they are confirmed. If a claim is not verifiable, it is not
            on the page.
          </p>

          <CtaRow />
        </div>
      </section>

      {/* Trust */}
      <section className="section section-dark">
        <div className="wrap">
          <h2>What we can genuinely tell you about PVDEFEND</h2>
          <TrustStrip />
          <div style={{ marginTop: "1.4rem" }}>
            <Reviews />
          </div>
        </div>
      </section>

      {/* Services links */}
      <section className="section section-paper">
        <div className="wrap">
          <h2>What we offer</h2>
          <div className="grid-2" style={{ marginTop: "1rem" }}>
            <Link href="/solar-panel-bird-protection/" className="card">
              <h3>Solar panel bird protection</h3>
              <p>The core service — mesh systems professionally fitted around your array.</p>
            </Link>
            <Link href="/pigeon-proofing-solar-panels/" className="card">
              <h3>Pigeon proofing solar panels</h3>
              <p>Specific focus on the most common nesting species under UK solar arrays.</p>
            </Link>
            <Link href="/solar-panel-cleaning/" className="card">
              <h3>Solar panel cleaning</h3>
              <p>Professional cleaning to remove fouling and help maintain output.</p>
            </Link>
            <Link href="/solar-panel-maintenance/" className="card">
              <h3>Solar panel maintenance</h3>
              <p>Visual system checks, performance advice and practical ongoing support.</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
