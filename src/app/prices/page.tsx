import type { Metadata } from "next";
import { TrackLink } from "@/components/TrackLink";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadForm } from "@/components/LeadForm";
import { faqs } from "@/lib/faqs";
import { pricingTiers, pricingDisclaimer, pricingPositioning } from "@/lib/pricing";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { ctas } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Prices", path: "/prices/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Prices | PVDEFEND",
  description:
    "Solar panel bird protection prices: from £350 (up to 6 panels), £475 (up to 10), £599 (up to 14). Fully installed in Southend and Essex. Larger arrays on enquiry.",
  path: "/prices/",
});

export default function PricesPage() {
  return (
    <>
      <JsonLd data={jsonLdGraph([breadcrumbJsonLd(crumbs), faqJsonLd(faqs)])} />

      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="kicker">Clear, installed prices</p>
          <h1>Prices</h1>
          <p className="lead">
            {pricingPositioning} One-off payment — no hidden costs.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section section-white">
        <div className="wrap">
          <h2>Fully installed prices</h2>
          <div className="grid-2" style={{ marginTop: "1.4rem" }}>
            {pricingTiers.map((tier) => (
              <article key={tier.id} className={`price-card${tier.featured ? " featured" : ""}`}>
                {tier.suffix ? <div className="from">{tier.suffix}</div> : <div className="from">Larger arrays</div>}
                <h3>{tier.name}</h3>
                <div className="amount">{tier.price}</div>
                <p className="note">{tier.note}</p>
                <TrackLink
                  href={tier.href}
                  className={tier.featured ? "btn btn-gold" : "btn btn-ghost-dark"}
                  event="pricing_engagement"
                  extra={{ tier: tier.id }}
                >
                  {tier.price === "Enquire" ? "Enquire now" : "Book this check"}
                </TrackLink>
              </article>
            ))}
          </div>
          <p className="muted" style={{ marginTop: "1.1rem", fontSize: "0.95rem" }}>
            {pricingDisclaimer}
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="section section-charcoal">
        <div className="wrap grid-2">
          <div>
            <h2>What is included</h2>
            <ul className="checklist">
              <li>Pre-installation inspection of the array</li>
              <li>Clearance of any empty, abandoned nest material</li>
              <li>Solar-specific mesh fitted around the full perimeter</li>
              <li>UV- and corrosion-resistant clips and fixings</li>
              <li>No drilling into panel glass or frames</li>
              <li>Final inspection and handover</li>
              <li>12-month workmanship guarantee</li>
            </ul>
          </div>
          <div>
            <h2>Access method</h2>
            <p>
              Where site conditions allow, we work by ladder and harness — no scaffolding required.
              Access always depends on roof type, height, pitch and ground conditions. We confirm
              this on the free check before quoting.
            </p>
            <h2 style={{ marginTop: "1.2rem" }}>Insurance &amp; wildlife law</h2>
            <p>
              If an active nest is found during inspection, the job is paused until it is safe and
              lawful to proceed. This is not optional — it is a legal requirement under the
              Wildlife &amp; Countryside Act 1981. We will always be honest about timing.
            </p>
          </div>
        </div>
      </section>

      {/* Compare to repair costs */}
      <section className="section section-dark">
        <div className="wrap">
          <h2>Prevention vs repair</h2>
          <p className="lead">
            Most home insurance policies exclude damage caused by wildlife. If bird activity under
            your array causes a gutter to fail, a tile to crack or worse, that bill comes to you.
          </p>
          <div className="grid-2" style={{ marginTop: "1.2rem" }}>
            <div className="card-dark" style={{ borderLeft: "4px solid var(--gold)" }}>
              <h3 style={{ color: "var(--gold)" }}>PVDEFEND bird-proofing</h3>
              <p className="amount" style={{ fontSize: "2.4rem", lineHeight: "1" }}>From £350</p>
              <p>Fully installed. One-off cost. Protects the array for years.</p>
            </div>
            <div className="card-dark" style={{ borderLeft: "4px solid var(--red)" }}>
              <h3 style={{ color: "var(--red)" }}>Typical repair costs</h3>
              <p><strong>Gutter repair:</strong> £200–£600+</p>
              <p><strong>Roof / tile repair:</strong> £400–£1,500+</p>
              <p><strong>Inverter / wiring fault:</strong> £500–£2,000+</p>
              <p style={{ color: "#cfc9bd", fontSize: "0.9rem" }}>
                Costs vary. Insurance usually excludes wildlife damage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Get a quote */}
      <section className="section section-gold">
        <div className="wrap center">
          <p className="kicker" style={{ color: "#9b0d24" }}>No obligation</p>
          <h2>Get a price for your array</h2>
          <p className="lead">
            Fill in the form below or call us. We will confirm the price after a free check —
            no surprises.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <TrackLink
              href={ctas.primary.href}
              className="btn btn-red"
              event="free_check_click"
              extra={{ location: "prices_cta" }}
            >
              {ctas.primary.label}
            </TrackLink>
            <TrackLink href={ctas.call.href} className="btn btn-ghost-dark" event="phone_click">
              {ctas.call.label}
            </TrackLink>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-paper" id="faq">
        <div className="wrap">
          <h2>Frequently asked questions</h2>
          <FaqList items={faqs} />
        </div>
      </section>

      {/* Quote form */}
      <section className="section section-white">
        <div className="wrap">
          <LeadForm heading="Get a price for your array" source="prices" />
        </div>
      </section>
    </>
  );
}
