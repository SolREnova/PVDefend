import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { CtaRow } from "@/components/CtaRow";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Free solar & roof check", path: "/solar-roof-check/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Free Solar & Roof Check Essex | PVDEFEND",
  description:
    "Book a free, no-obligation solar and roof check in Southend and Essex. We’ll look for bird activity under your panels and advise if protection is recommended.",
  path: "/solar-roof-check/",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: "Free solar and roof check",
            description:
              "No-obligation inspection of your solar installation and accessible roof areas for bird activity.",
            path: "/solar-roof-check/",
          }),
        ])}
      />
      <PageHero
        kicker="Primary next step"
        title="Book your free solar & roof check"
        intro="We’ll inspect your solar installation and accessible roof areas, identify visible signs of bird activity and advise whether bird protection is recommended. No obligation."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap grid-2">
          <div className="prose">
            <h2>What happens on the check</h2>
            <ul className="checklist" style={{ color: "inherit" }}>
              <li>We look at the array edges and any visible void beneath the panels</li>
              <li>We note nesting material, fouling, debris and gutter issues where they can be seen safely</li>
              <li>We explain whether protection is worth doing on your layout</li>
              <li>We confirm access: ladder and harness where site conditions allow</li>
              <li>If an active nest is present, we explain why work may need to wait</li>
            </ul>
            <p>
              A photo of the array in advance helps. Call {site.phone} if you would rather talk it through first.
            </p>
            <CtaRow />
          </div>
          <LeadForm heading="Get my free solar check" source="solar-roof-check" />
        </div>
      </section>
    </>
  );
}
