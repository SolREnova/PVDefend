import { pricingTiers, pricingDisclaimer, pricingPositioning } from "@/lib/pricing";
import { TrackLink } from "@/components/TrackLink";

export function PricingGrid({ heading = "Affordable protection" }: { heading?: string }) {
  return (
    <div>
      <p className="kicker">{heading}</p>
      <h2>One-off payment. No hidden costs.</h2>
      <p className="lead">{pricingPositioning}</p>
      <div className="grid-2" style={{ marginTop: "1.6rem" }}>
        {pricingTiers.map((tier) => (
          <article key={tier.id} className={`price-card${tier.featured ? " featured" : ""}`}>
            <div className="from">{tier.suffix ? `${tier.suffix}` : "Larger arrays"}</div>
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
  );
}
