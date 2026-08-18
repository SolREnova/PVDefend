import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaRow } from "@/components/CtaRow";
import { locationPath, townsByCounty } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas", path: "/areas/" },
  { name: "London", path: "/areas/london/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection East London | PVDEFEND",
  description:
    "Solar panel bird proofing on the Essex / East London fringe, including Romford and Havering. Free solar & roof checks. Send your postcode to confirm a visit.",
  path: "/areas/london/",
});

export default function Page() {
  const list = townsByCounty("london");
  return (
    <>
      <PageHero
        kicker="East London fringe"
        title="Solar panel bird protection in London"
        intro="We already work the Essex / East London edge. Urban pigeon pressure is higher here, which makes an unguarded solar void more likely to be found. Coverage further into London is by arrangement — send a postcode."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap prose">
          <p>
            Outer East London and Havering have streets of similar tiled semis with 8–14 panel arrays. The proofing
            job is the same as Essex: close the perimeter without damaging the modules, and do not disturb active
            nests.
          </p>
          <p>
            We do not claim a London-wide workforce. If the job is too far for a proper visit, we will say so rather
            than take a deposit and disappear.
          </p>
          <CtaRow />
          {list.map((town) => (
            <p key={town.slug}>
              <Link href={locationPath(town.slug)}>Solar panel bird proofing in {town.name}</Link>
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
