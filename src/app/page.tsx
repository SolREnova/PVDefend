import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TrackLink } from "@/components/TrackLink";
import { JsonLd } from "@/components/JsonLd";
import { ctas, site } from "@/lib/site";
import { pageMetadata, jsonLdGraph, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Essex | PVDEFEND",
  description:
    "Professional solar panel bird protection across Southend and Essex. Protect your panels and roof from nesting birds. Free solar & roof checks. From £350.",
  path: "/",
  ogTitle: "PVDEFEND | Solar Panel Bird Protection Specialists",
  ogDescription:
    "Are birds getting under your solar panels? Protect your solar investment, roof and gutters. Free checks across Southend & Essex.",
});

const warnings = [
  "Nesting material visible beneath the panels",
  "Birds frequently visiting or perching on the roof",
  "Blocked or overflowing gutters below the array",
  "Visible staining or fouling on glass or tiles",
  "Debris accumulating at the panel edges",
  "Unexplained drop in solar performance",
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          serviceJsonLd({
            name: "Solar panel bird protection",
            description:
              "Professional bird-protection systems for rooftop solar arrays across Southend and Essex.",
            path: "/",
          }),
        ])}
      />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-media">
          <Image
            src="/images/hero-pigeon-panels.jpg"
            alt="Pigeon standing on a rooftop solar panel array"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="wrap hero-content">
          <p className="kicker">{site.descriptor}</p>
          <h1>Are birds getting under your solar panels?</h1>
          <p className="lead">
            Nesting birds can damage your roof, block your gutters, reduce your solar output and
            create electrical and fire risks — all while UK law prevents you moving them once they
            have settled.
          </p>
          <div className="btn-row">
            <TrackLink
              href={ctas.primary.href}
              className="btn btn-gold"
              event="free_check_click"
              extra={{ location: "hero" }}
            >
              {ctas.primary.label}
            </TrackLink>
            <TrackLink
              href={ctas.call.href}
              className="btn btn-ghost"
              event="phone_click"
              extra={{ location: "hero" }}
            >
              {ctas.call.label}
            </TrackLink>
          </div>
          <p className="trust-line">
            {site.locality} &amp; {site.region} • {site.descriptor}
          </p>
        </div>
      </section>

      {/* ── £375K STAT ───────────────────────────────────────────── */}
      <section className="section section-dark">
        <div className="wrap stat-block">
          <div className="stat-number">£375,000+</div>
          <div className="stat-copy">
            <h2>Documented UK costs linked to solar-panel pigeon problems</h2>
            <p>
              Most homeowners don&apos;t realise birds can nest under solar panels until the
              damage has already begun.
            </p>
            <Link href="/why-bird-protection/" className="btn btn-gold" style={{ marginTop: "0.8rem", display: "inline-flex" }}>
              Why you need to act before they nest
            </Link>
            <details className="footnote">
              <summary>Where does this figure come from?</summary>
              <p>
                Based on publicly documented UK examples of solar-panel pigeon-related protection,
                cleaning and remedial expenditure. It is not a national total. The true UK total is
                unknown.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ── PVDEFEND VS REPAIR COSTS ─────────────────────────────── */}
      <section className="section section-charcoal">
        <div className="wrap">
          <div className="cost-compare">
            <div className="cost-pvdefend">
              <p className="cost-label">PVDEFEND bird-proofing</p>
              <p className="cost-price">From £350</p>
              <p className="cost-sub">Fully installed. One-off cost. Protects the array for years.</p>
            </div>
            <div className="cost-repairs">
              <p className="cost-label" style={{ color: "var(--red)" }}>Typical repair costs</p>
              <div className="cost-repair-rows">
                <div className="cost-repair-row">
                  <span>Gutter repair</span>
                  <span className="cost-repair-amount">£200–£600+</span>
                </div>
                <div className="cost-repair-row">
                  <span>Roof / tile repair</span>
                  <span className="cost-repair-amount">£400–£1,500+</span>
                </div>
                <div className="cost-repair-row">
                  <span>Inverter / wiring fault</span>
                  <span className="cost-repair-amount">£500–£2,000+</span>
                </div>
              </div>
              <p className="cost-disclaimer">
                Insurance usually excludes wildlife damage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── THREE CARDS ──────────────────────────────────────────── */}
      <section className="section section-paper">
        <div className="wrap">
          <p className="kicker">The three things to understand</p>
          <h2>What PVDEFEND does — and why it matters now</h2>
          <div className="grid-3" style={{ marginTop: "1.4rem" }}>
            <article className="card">
              <h3 style={{ color: "var(--red)" }}>Once they nest, you cannot move them</h3>
              <p>
                Under the Wildlife &amp; Countryside Act 1981, active bird nests cannot legally be
                disturbed. If eggs or chicks are present, you wait — sometimes months — while the
                damage continues.
              </p>
              <Link href="/why-bird-protection/#legal">Read about the law</Link>
            </article>
            <article className="card">
              <h3 style={{ color: "var(--gold-2)" }}>Prevention costs a fraction of the repair</h3>
              <p>
                Bird-proofing starts from £350 fully installed. Roof repairs, gutter replacement,
                panel cleaning and wiring work can cost many times that. Most home insurance
                policies exclude wildlife damage.
              </p>
              <Link href="/prices/">See installation prices</Link>
            </article>
            <article className="card">
              <h3>A specialist job — not pest control</h3>
              <p>
                PVDEFEND installs solar-specific mesh using non-penetrating fixings designed not
                to void your panel warranty. This is protection built for PV arrays.
              </p>
              <Link href="/solar-panel-bird-protection/">How the protection works</Link>
            </article>
          </div>
        </div>
      </section>

      {/* ── WARNING SIGNS ─────────────────────────────────────────── */}
      <section className="section section-red">
        <div className="wrap grid-2">
          <div>
            <p className="kicker" style={{ color: "#ffe08a" }}>Check your panels today</p>
            <h2>Your panels may already be at risk</h2>
            <p>
              If you can see any of these signs, don&apos;t wait. Send a photo — it is often
              enough for us to advise the next step without a visit.
            </p>
            <TrackLink
              href={ctas.photo.href}
              className="btn btn-gold"
              event="photo_cta_click"
              extra={{ location: "warning_home" }}
            >
              See something? Send us a photo.
            </TrackLink>
          </div>
          <ul className="warning-list">
            {warnings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FREE CHECK CTA ────────────────────────────────────────── */}
      <section className="section section-gold">
        <div className="wrap center">
          <p className="kicker" style={{ color: "#9b0d24" }}>No obligation</p>
          <h2>Book your free solar &amp; roof check</h2>
          <p className="lead">
            We&apos;ll inspect your array and accessible roof areas, identify any signs of bird
            activity and advise whether protection is recommended — at no cost and no pressure.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <TrackLink
              href={ctas.primary.href}
              className="btn btn-red"
              event="free_check_click"
              extra={{ location: "home_cta" }}
            >
              Book my free check
            </TrackLink>
            <TrackLink
              href={ctas.call.href}
              className="btn btn-ghost-dark"
              event="phone_click"
              extra={{ location: "home_cta" }}
            >
              {ctas.call.label}
            </TrackLink>
          </div>
        </div>
      </section>
    </>
  );
}
