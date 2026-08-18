import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { LeadForm } from "@/components/LeadForm";
import { pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas", path: "/areas/" },
  { name: "Kent", path: "/areas/kent/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Kent | PVDEFEND",
  description:
    "PVDEFEND considers solar panel bird proofing jobs in Kent by arrangement. Send a photo and postcode. Essex-based specialists, expanding coverage.",
  path: "/areas/kent/",
});

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Expanding coverage"
        title="Solar panel bird protection in Kent"
        intro="Kent is on the expansion map. North and west Kent jobs are the most realistic from our Essex base. We will confirm whether we can attend before anyone is on the hook."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap grid-2">
          <div className="prose">
            <p>
              Kent has the same solar-and-pigeon problem as Essex: tiled roofs, retrofit arrays, and open perimeters.
              Medway, Dartford, Gravesend and the M25-adjacent towns are the usual starting point for a visit.
            </p>
            <p>
              This is not a thin “we cover Kent” page. If we cannot make the journey work, we will tell you. If we
              can, you get the same free check, the same published price bands, and the same wildlife-law approach.
            </p>
            <CtaRow />
          </div>
          <LeadForm heading="Check if we cover your Kent postcode" source="kent" />
        </div>
      </section>
    </>
  );
}
