import type { Metadata } from "next";
import Link from "next/link";
import { TrackLink } from "@/components/TrackLink";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { counties, locationPath, towns } from "@/lib/locations";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd } from "@/lib/seo";
import { ctas } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas we cover", path: "/areas/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Areas We Cover | Solar Panel Bird Protection",
  description:
    "PVDEFEND covers Southend-on-Sea and Essex, with expanding reach into East London, Kent and Hertfordshire. Find solar panel bird proofing near you.",
  path: "/areas/",
});

export default function AreasPage() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs)])} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="kicker">Local &amp; expanding</p>
          <h1>Areas we cover</h1>
          <p className="lead">
            Based in Southend-on-Sea, working across Essex. Expanding into East London, Kent and
            Hertfordshire. Send your postcode — we will give you an honest yes or no.
          </p>
        </div>
      </section>

      {/* County overview */}
      <section className="section section-paper">
        <div className="wrap">
          <h2>Coverage by county</h2>
          <div className="grid-2" style={{ marginTop: "1.2rem" }}>
            {counties.map((county) => (
              <article key={county.slug} className="card">
                <p className="badge">
                  {county.status === "primary" ? "Primary area" : "By arrangement"}
                </p>
                <h3 style={{ marginTop: "0.8rem" }}>{county.name}</h3>
                <p>{county.summary}</p>
                <Link href={`/areas/${county.slug}/`}>
                  {county.name} coverage details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Town links */}
      <section className="section section-dark">
        <div className="wrap">
          <h2>Town pages</h2>
          <p>
            Each page includes local context, typical roof types and what bird activity looks like
            in that area. Not just thin duplicate pages.
          </p>
          <div className="grid-3" style={{ marginTop: "1.2rem" }}>
            {towns.map((town) => (
              <Link key={town.slug} href={locationPath(town.slug)} className="card-dark">
                <h3>{town.name}</h3>
                <p>{town.countyName}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Not in the list? */}
      <section className="section section-paper">
        <div className="wrap grid-2">
          <div>
            <h2>Not sure if we cover your area?</h2>
            <p>
              Send your postcode and we will tell you honestly whether we can attend. We would
              rather decline a long journey than take a booking we cannot deliver properly.
            </p>
            <p>
              We are adding new town pages as coverage expands. If you are in a neighbouring county
              — Kent, Hertfordshire, Middlesex, Suffolk — ask and we will confirm.
            </p>
            <TrackLink
              href={ctas.primary.href}
              className="btn btn-gold"
              event="free_check_click"
              extra={{ location: "areas_cta" }}
            >
              Check your postcode
            </TrackLink>
          </div>
          <LeadForm heading="Check if we cover your postcode" source="areas" />
        </div>
      </section>
    </>
  );
}
