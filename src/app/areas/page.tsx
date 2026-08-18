import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { counties, locationPath, towns } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas", path: "/areas/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Areas We Cover | Solar Panel Bird Protection",
  description:
    "PVDEFEND covers Southend-on-Sea and Essex, with expanding reach into East London, Kent and Hertfordshire. Find solar panel bird proofing near you.",
  path: "/areas/",
});

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Expandable coverage"
        title="Areas we cover"
        intro="Primary work is Southend and Essex. The site is structured so county and town pages can be added as coverage grows — without rebuilding the architecture."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap grid-2">
          {counties.map((county) => (
            <article key={county.slug} className="card">
              <p className="badge">{county.status === "primary" ? "Primary area" : "By arrangement"}</p>
              <h2 style={{ marginTop: "0.8rem" }}>{county.name}</h2>
              <p>{county.summary}</p>
              <Link href={`/areas/${county.slug}/`}>Open {county.name} page</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <h2>Town pages already live</h2>
          <div className="grid-3" style={{ marginTop: "1rem" }}>
            {towns.map((town) => (
              <Link key={town.slug} href={locationPath(town.slug)} className="card">
                <h3>{town.name}</h3>
                <p>Solar panel bird proofing in {town.name}.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
