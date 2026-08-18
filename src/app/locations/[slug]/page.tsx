import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { LeadForm } from "@/components/LeadForm";
import { PricingGrid } from "@/components/PricingGrid";
import { JsonLd } from "@/components/JsonLd";
import { getTown, locationPath, towns } from "@/lib/locations";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return towns.map((town) => ({ slug: town.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  return pageMetadata({
    title: town.title,
    description: town.description,
    path: locationPath(town.slug),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  const path = locationPath(town.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas/" },
    { name: town.countyName, path: `/areas/${town.county}/` },
    { name: town.name, path: path },
  ];

  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: `Solar panel bird proofing in ${town.name}`,
            description: town.description,
            path,
          }),
        ])}
      />
      <PageHero
        kicker={`Solar panel bird protection ${town.countyName}`}
        title={`Solar panel bird proofing in ${town.name}`}
        intro={town.intro}
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap prose">
          <h2>Why this matters locally</h2>
          <p>{town.localContext}</p>
          <h2>Roofs and arrays we typically see</h2>
          <p>{town.housing}</p>
          <h2>Birds and the solar void</h2>
          <p>{town.birds}</p>
          <h2>Access and site safety</h2>
          <p>{town.access}</p>
          <p>
            Nearby: {town.nearby.join(", ")}. Also see{" "}
            <Link href={`/areas/${town.county}/`}>{town.countyName} coverage</Link>,{" "}
            <Link href="/pigeon-proofing-solar-panels/">pigeon proofing solar panels</Link> and{" "}
            <Link href="/solar-panel-bird-protection/">solar panel bird protection</Link>.
          </p>
          <CtaRow />
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <PricingGrid heading={`Installed prices for ${town.name} arrays`} />
        </div>
      </section>
      <section className="section section-paper">
        <div className="wrap">
          <LeadForm heading={`Free check in ${town.name}`} source={`location-${town.slug}`} />
        </div>
      </section>
    </>
  );
}
