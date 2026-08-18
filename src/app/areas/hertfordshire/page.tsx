import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { LeadForm } from "@/components/LeadForm";
import { pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas", path: "/areas/" },
  { name: "Hertfordshire", path: "/areas/hertfordshire/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Hertfordshire | PVDEFEND",
  description:
    "Solar panel bird proofing in Hertfordshire is considered by arrangement. Essex-based PVDEFEND specialists. Send your postcode for an honest yes or no.",
  path: "/areas/hertfordshire/",
});

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Expanding coverage"
        title="Solar panel bird protection in Hertfordshire"
        intro="Hertfordshire coverage is not automatic. Broxbourne, Hoddesdon, Ware and the Lea Valley edge are the most likely visits from Essex. Further west depends on the diary."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap grid-2">
          <div className="prose">
            <p>
              Hertfordshire roofs carry plenty of domestic PV, particularly on later housing and commuter-belt
              detached homes. The bird-protection job does not change with the county line: close the void, keep the
              panels intact, respect active nests.
            </p>
            <p>
              Use the form so we can say yes or no against a real postcode. We would rather decline a long run than
              pretend we have a local depot we do not have.
            </p>
            <CtaRow />
          </div>
          <LeadForm heading="Check a Hertfordshire postcode" source="hertfordshire" />
        </div>
      </section>
    </>
  );
}
