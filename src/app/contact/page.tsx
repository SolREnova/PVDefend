import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd } from "@/lib/seo";
import { emailHref, phoneHref, site } from "@/lib/site";
import { TrackLink } from "@/components/TrackLink";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Contact PVDEFEND | Book a Free Solar Check",
  description: `Contact PVDEFEND in ${site.locality}. Call ${site.phone}, email ${site.email}, or send a photo of your solar panels for a free check.`,
  path: "/contact/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs)])} />
      <PageHero
        kicker="Southend & Essex"
        title="Contact"
        intro="Call, email, or send a photo of your solar panels. You should never have to hunt for how to reach us."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap grid-2">
          <div>
            <h2>Talk to us</h2>
            <p>
              <strong>Phone:</strong>{" "}
              <TrackLink href={phoneHref()} className="" event="phone_click">
                {site.phone}
              </TrackLink>
              <br />
              <strong>Email:</strong> <a href={emailHref()}>{site.email}</a>
              <br />
              <strong>Base:</strong> {site.locality}, {site.region}
            </p>
            <p>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram @pvdefend
              </a>
              <br />
              <a href={site.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </p>
            <p className="muted">
              Leaflet QR codes and social posts can land here with <code>?src=qr</code> or UTM tags so we can tell
              which campaigns are working.
            </p>
          </div>
          <LeadForm heading="Get a free quote or solar check" source="contact" />
        </div>
      </section>
    </>
  );
}
