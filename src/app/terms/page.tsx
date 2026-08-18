import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { legalNotice, site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Terms", path: "/terms/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Terms | PVDEFEND",
  description: `Website terms and service caveats for ${site.name} solar panel bird protection.`,
  path: "/terms/",
});

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Legal"
        title="Website terms"
        intro="Using this website to enquire does not form a contract until we have agreed the work in writing or by a clear booking confirmation."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap prose">
          <p>{legalNotice}</p>
          <h2>Quotes</h2>
          <p>
            Published prices start from £350 / £475 / £599 for the stated panel bands. They apply to standard layouts
            with one or two roof orientations. Final price depends on panel layout, access and site conditions.
          </p>
          <h2>Access</h2>
          <p>
            “No scaffolding required” applies only where site conditions allow. Access method depends on roof type,
            height, condition and site safety.
          </p>
          <h2>Wildlife</h2>
          <p>
            Active nests will not be disturbed. Work may be delayed until it is lawful to continue. Do not block or
            remove an active nest yourself.
          </p>
          <h2>Content</h2>
          <p>
            Statistics and technical explanations are written conservatively. The £375,000+ figure is based on
            publicly documented UK examples; it is not a national total.
          </p>
        </div>
      </section>
    </>
  );
}
