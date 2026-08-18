import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { locationPath, townsByCounty } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas", path: "/areas/" },
  { name: "Essex", path: "/areas/essex/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Essex | Areas We Cover",
  description:
    "Solar panel bird protection and pigeon proofing across Essex: Southend, Chelmsford, Basildon, Brentwood, Colchester, Billericay and surrounding towns. From £350.",
  path: "/areas/essex/",
});

export default function Page() {
  const list = townsByCounty("essex");
  return (
    <>
      <PageHero
        kicker="Primary coverage"
        title="Solar panel bird protection in Essex"
        intro="Essex is where PVDEFEND is based and where most of our solar bird-proofing work happens. From coastal Southend to inland Chelmsford and north Essex, the physical problem is the same: an open gap under rooftop panels that pigeons can use."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap prose">
          <p>
            Essex has a high density of domestic solar on clay and concrete tiled roofs — 1930s semis, new-town
            estates and later infill. Many of those systems were specified for generation, not for bird exclusion. If
            you can see daylight under the panel edge, birds can usually get in.
          </p>
          <p>
            Coastal towns add pigeon and gull pressure; inland towns still have feral pigeons using retail parks and
            housing roofs. Either way, solar panel bird proofing is about closing the void, not about a spray-and-go
            pest visit.
          </p>
          <CtaRow />
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap grid-3">
          {list.map((town) => (
            <Link key={town.slug} href={locationPath(town.slug)} className="card">
              <h2 style={{ fontSize: "1.3rem" }}>{town.name}</h2>
              <p>{town.intro}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
