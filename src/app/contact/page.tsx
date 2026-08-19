import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackLink } from "@/components/TrackLink";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd } from "@/lib/seo";
import { emailHref, phoneHref, site, ctas } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Contact PVDEFEND | Book a Free Solar Check",
  description: `Contact PVDEFEND in ${site.locality}. Call ${site.phone}, email ${site.email}, or send a photo of your solar panels for a free check.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs)])} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="kicker">Get in touch</p>
          <h1>Contact us</h1>
          <p className="lead">
            Call, email or fill in the form below. You should never have to hunt for how to reach us.
          </p>
        </div>
      </section>

      <section className="section section-paper">
        <div className="wrap grid-2">
          <div>
            <h2>Talk to us directly</h2>
            <p>
              <strong>Phone:</strong>{" "}
              <TrackLink href={phoneHref()} className="" event="phone_click" extra={{ location: "contact_page" }}>
                {site.phone}
              </TrackLink>
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a href={emailHref()}>{site.email}</a>
            </p>
            <p>
              <strong>Based in:</strong> {site.locality}, {site.region}
            </p>
            <p>
              <strong>Hours:</strong> {site.hours}
            </p>

            <div style={{ marginTop: "1.4rem" }}>
              <h3>Find us on social</h3>
              <p>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram @pvdefend
                </a>
                <br />
                <a href={site.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook — PVDEFEND
                </a>
              </p>
            </div>

            <div className="card-dark" style={{ marginTop: "1.4rem" }}>
              <h3>Send a photo of your panels</h3>
              <p>
                Not sure if you have a problem? A photo of your solar array is often enough for us
                to give you an honest initial assessment — no visit required.
              </p>
              <TrackLink
                href="#lead-form"
                className="btn btn-gold"
                event="photo_cta_click"
                extra={{ location: "contact_sidebar" }}
              >
                Upload a photo below
              </TrackLink>
            </div>

            <div className="card-dark" style={{ marginTop: "1rem" }}>
              <h3>Book a free solar &amp; roof check</h3>
              <p>
                No obligation. We inspect the array, confirm whether protection is recommended and
                give you a clear price.
              </p>
              <TrackLink
                href={ctas.primary.href}
                className="btn btn-outline-gold"
                event="free_check_click"
                extra={{ location: "contact_sidebar" }}
              >
                {ctas.primary.short}
              </TrackLink>
            </div>
          </div>

          <div id="lead-form">
            <LeadForm heading="Send us a message" source="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
