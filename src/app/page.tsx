import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaRow } from "@/components/CtaRow";
import { TrackLink } from "@/components/TrackLink";
import { PricingGrid } from "@/components/PricingGrid";
import { FaqList } from "@/components/FaqList";
import { LeadForm } from "@/components/LeadForm";
import { TrustStrip } from "@/components/TrustStrip";
import { BeforeAfter } from "@/components/BeforeAfter";
import { JsonLd } from "@/components/JsonLd";
import { homepageFaqs } from "@/lib/faqs";
import { extraServices, services } from "@/lib/services";
import { locationPath, towns } from "@/lib/locations";
import { ctas, site } from "@/lib/site";
import { pageMetadata, jsonLdGraph, faqJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solar Panel Bird Protection Essex | PVDEFEND",
  description:
    "Professional solar panel bird protection across Southend and Essex. Protect your panels and roof from nesting birds. Free solar & roof checks. From £350.",
  path: "/",
  ogTitle: "PVDEFEND | Solar Panel Bird Protection Specialists",
  ogDescription:
    "Are birds getting under your solar panels? Protect your solar investment, roof and gutters. Free checks across Southend & Essex.",
});

const risks = [
  {
    title: "Nesting & debris",
    body: "Birds can build nests using twigs, leaves, feathers and other materials underneath panels.",
  },
  {
    title: "Blocked drainage",
    body: "Nest material and debris can contribute to blocked gutters and restricted drainage.",
  },
  {
    title: "Roof damage",
    body: "Long-term bird activity and trapped debris may contribute to deterioration of roofing materials.",
  },
  {
    title: "Bird droppings",
    body: "Droppings create fouling and can contribute to corrosion and staining.",
  },
  {
    title: "Solar system impact",
    body: "Bird fouling and debris can reduce the amount of sunlight reaching panels and may affect output.",
  },
  {
    title: "Expensive repairs",
    body: "A relatively small preventative measure can be significantly cheaper than dealing with a larger repair, access or cleaning problem later.",
  },
];

const warnings = [
  "Nesting material beneath panels",
  "Birds frequently visiting the roof",
  "Blocked or overflowing gutters",
  "Visible staining or fouling",
  "Debris under panels",
  "Unusual solar performance changes",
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
          faqJsonLd(homepageFaqs),
        ])}
      />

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
            Protect your solar investment before nesting, debris and bird activity become a bigger problem.
          </p>
          <CtaRow ghost />
          <p className="trust-line">
            {site.locality} &amp; {site.region} • {site.descriptor}
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap stat-block">
          <div className="stat-number">£375,000+</div>
          <div className="stat-copy">
            <h2>Documented UK costs linked to solar-panel pigeon problems</h2>
            <p>
              This is not a claim that the entire country has spent this sum. It is a powerful reminder that
              pigeon-related protection, cleaning and remedial work on solar arrays is a real, documented cost — and
              that waiting rarely makes the job smaller.
            </p>
            <details className="footnote">
              <summary>Where does this figure come from?</summary>
              <p>
                Based on publicly documented UK examples of solar-panel pigeon-related protection, cleaning and
                remedial expenditure. It is not a national total. The true UK total is unknown.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="section section-paper" id="why">
        <div className="wrap">
          <p className="kicker">The problem most owners ignore</p>
          <h2>Why birds under panels are a problem</h2>
          <p className="lead">
            Roof-mounted solar panels sit above the tiles, leaving a sheltered gap. That space can be used for
            nesting. The issue is not only the birds — it is what nesting, debris and fouling can do to the array,
            the roof and the gutters around it.
          </p>
          <p>
            Many installations were never fitted with bird protection. Homeowners often do not realise there is an
            accessible nesting space beneath the panels until twigs appear at the edges, gutters overflow, or
            output looks worse than it should.
          </p>
          <CtaRow />
        </div>
      </section>

      <section className="section section-charcoal" id="risks">
        <div className="wrap">
          <p className="kicker">Why bird protection matters</p>
          <h2>The real mechanisms — not scare stories</h2>
          <p className="lead">
            We use careful language because the risks are genuine without needing absolute claims. Birds will not
            automatically wreck every roof. Leaving the void open can increase the chance of problems that are
            harder and more expensive to deal with later.
          </p>
          <div className="grid-6" style={{ marginTop: "1.6rem" }}>
            {risks.map((risk) => (
              <article key={risk.title} className="risk-card">
                <h3>{risk.title}</h3>
                <p>{risk.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap grid-2">
          <div>
            <p className="kicker">Cabling &amp; dry material</p>
            <h2>Nesting around wiring is another reason to act</h2>
            <p>
              Nesting material around solar wiring and electrical components is another reason to take bird activity
              seriously. Dry grass, twigs and feathers can collect in the same roof space as warm cabling and
              junctions.
            </p>
            <p>
              That does not mean every nest will cause a fire. It does mean an unprotected array can create an
              additional electrical and fire risk that is straightforward to reduce by denying birds access in the
              first place.
            </p>
          </div>
          <div>
            <p className="kicker">Output</p>
            <h2>Fouling can reduce the light reaching your cells</h2>
            <p>
              Bird fouling can reduce solar output — sometimes significantly where contamination or shading affects
              the cells. Discussion of certain soiling scenarios refers to around 5–15% lower annual energy yield
              across an array, while localised dirt on individual cells can have a larger effect.
            </p>
            <p>
              We will not tell you that “birds reduce your solar output by 15%”. The honest position is: dirty glass
              generates less, and nesting makes soiling more likely to keep coming back.
            </p>
            <TrackLink href="/solar-panel-cleaning/" className="btn btn-outline-gold" event="quote_click">
              Cleaning &amp; protection together
            </TrackLink>
          </div>
        </div>
      </section>

      <section className="section section-paper" id="gallery">
        <div className="wrap">
          <p className="kicker">Finished workmanship</p>
          <h2>Protection you can actually see</h2>
          <p className="lead">
            We do not hide the system. A well-fitted mesh skirt sits on the panel edge, follows the roof profile and
            is meant to be discreet from the street — not invisible to the owner who paid for it.
          </p>
          <div className="photo-grid" style={{ marginTop: "1.4rem" }}>
            <Image
              className="wide"
              src="/images/install-mesh-closeup.jpg"
              alt="Close-up of bird-protection mesh fitted between solar panel frames and roof tiles"
              width={1600}
              height={1066}
              sizes="(max-width: 800px) 100vw, 60vw"
            />
            <Image
              src="/images/install-clip-detail.jpg"
              alt="Specialist clip holding bird-protection mesh to a solar panel frame without drilling the glass"
              width={1400}
              height={933}
              sizes="(max-width: 800px) 100vw, 40vw"
            />
            <Image
              src="/images/install-array.jpg"
              alt="Rooftop solar array with discrete perimeter bird-protection mesh installed"
              width={1600}
              height={900}
              sizes="(max-width: 800px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="section section-white" id="before-after">
        <div className="wrap">
          <p className="kicker">Same solar installation</p>
          <h2>Before and after bird access is closed</h2>
          <p className="lead">Open access beneath the panels. Then a discrete bird-protection mesh around the array.</p>
          <BeforeAfter />
          <p className="muted" style={{ marginTop: "0.8rem" }}>
            Same solar installation. Protected from bird access.
          </p>
          <p>
            Don’t wait for the damage to start. The longer nesting continues, the more debris can accumulate. A small
            preventative job can be far easier than dealing with a larger repair later.
          </p>
          <CtaRow />
        </div>
      </section>

      <section className="section section-dark" id="why-us">
        <div className="wrap">
          <p className="kicker">Why PVDEFEND</p>
          <h2>Solar-panel specialists — not generic pest control</h2>
          <p className="lead">{site.tagline}</p>
          <p>
            PVDEFEND exists because many solar installations were never fitted with bird protection. We focus on this
            problem: the gap under the array, the roof it sits on, and the system you have already paid for.
          </p>
          <TrustStrip />
          <CtaRow ghost />
        </div>
      </section>

      <section className="section section-paper" id="how">
        <div className="wrap grid-2">
          <div>
            <p className="kicker">How PVDEFEND protects your panels</p>
            <h2>Show the actual product</h2>
            <p>
              Professional systems can use solar-specific mesh, UV-resistant materials, corrosion-resistant materials
              and specialist clips or fixings. Non-penetrating mesh around the panel perimeter is an established
              approach — clips rather than drilling into panels.
            </p>
            <ul className="checklist">
              <li>Solar-specific mesh around the array perimeter</li>
              <li>UV- and corrosion-resistant components for roof exposure</li>
              <li>Specialist clips and fixings designed for panel frames</li>
              <li>Detailed to keep birds out while allowing the array to ventilate</li>
            </ul>
            <p style={{ marginTop: "1rem" }}>
              We use solar-appropriate fixing methods designed to avoid unnecessary penetration or damage to your
              solar panels. Where applicable, we recommend checking the original panel manufacturer’s requirements
              before installation.
            </p>
          </div>
          <div className="card-dark">
            <p className="badge">Designed to protect — not damage your panels</p>
            <h3 style={{ marginTop: "1rem" }}>We never disturb active nests</h3>
            <p>
              Wild birds, their nests and eggs are protected by UK law. If an active nest is identified, work may need
              to stop until it is safe and lawful to proceed. We do not remove active nests, and we will not ask you
              to block one yourself.
            </p>
            <TrackLink href="/about/" className="btn btn-outline-gold" event="quote_click">
              How we work
            </TrackLink>
          </div>
        </div>
      </section>

      <section className="section section-charcoal" id="access">
        <div className="wrap grid-2">
          <div>
            <p className="kicker">Installation method</p>
            <h2>No scaffolding required*</h2>
            <p className="lead">*Where site conditions allow.</p>
            <p>
              Many domestic arrays can be protected via ladder and harness — a discreet, efficient way to work when
              the roof can be reached safely. Access method depends on roof type, height, condition and site safety.
              We will not imply every roof can be done this way.
            </p>
          </div>
          <div className="card">
            <h3>Access via ladder &amp; harness</h3>
            <p>
              If the building, pitch or ground conditions are not suitable, we will say so on the free check. Safety
              decides the method — not the marketing line.
            </p>
            <CtaRow />
          </div>
        </div>
      </section>

      <section className="section section-white" id="prices">
        <div className="wrap">
          <PricingGrid />
        </div>
      </section>

      <section className="section section-gold" id="free-check">
        <div className="wrap center">
          <p className="kicker" style={{ color: "#9b0d24" }}>
            No obligation
          </p>
          <h2>Book your free solar &amp; roof check</h2>
          <p className="lead">
            We’ll inspect your solar installation and accessible roof areas, identify visible signs of bird activity
            and advise whether bird protection is recommended.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <TrackLink
              href={ctas.primary.href}
              className="btn btn-red"
              event="free_check_click"
              extra={{ location: "midpage_check" }}
            >
              Book my free check
            </TrackLink>
            <TrackLink href={ctas.call.href} className="btn btn-ghost-dark" event="phone_click">
              {ctas.call.label}
            </TrackLink>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="services">
        <div className="wrap">
          <p className="kicker">More than proofing</p>
          <h2>Solar panel services &amp; advice</h2>
          <div className="grid-2" style={{ marginTop: "1.3rem" }}>
            {services.slice(0, 2).map((service) => (
              <article key={service.slug} className="card-dark">
                <h3>{service.h1}</h3>
                <p>{service.intro[0]}</p>
                <Link href={service.path}>Read more</Link>
              </article>
            ))}
            {extraServices.map((service) => (
              <article key={service.slug} className="card-dark">
                <h3>{service.h1}</h3>
                <p>{service.body[0]}</p>
                <Link href={service.path}>Read more</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-red" id="warning">
        <div className="wrap grid-2">
          <div>
            <p className="kicker" style={{ color: "#ffe08a" }}>
              Check your panels
            </p>
            <h2>Your panels may already be at risk</h2>
            <p>
              Check your panels before the problem gets worse. If you can see any of these signs, send a photo — it
              is often enough for us to advise the next step.
            </p>
            <TrackLink
              href={ctas.photo.href}
              className="btn btn-gold"
              event="photo_cta_click"
              extra={{ location: "warning" }}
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

      <section className="section section-paper" id="faq">
        <div className="wrap">
          <p className="kicker">Straight answers</p>
          <h2>Frequently asked questions</h2>
          <FaqList items={homepageFaqs} />
          <p style={{ marginTop: "1rem" }}>
            <Link href="/prices/#faq">See all FAQs, including wildlife law and warranties</Link>
          </p>
        </div>
      </section>

      <section className="section section-charcoal" id="areas">
        <div className="wrap">
          <p className="kicker">Local &amp; expanding</p>
          <h2>Areas we cover</h2>
          <p className="lead">
            Based around {site.locality}, working across {site.region}, with a site structure ready for Kent,
            Hertfordshire, London and nationwide coverage as the company grows.
          </p>
          <div className="grid-3" style={{ marginTop: "1.2rem" }}>
            {towns.map((town) => (
              <Link key={town.slug} href={locationPath(town.slug)} className="card-dark">
                <h3>{town.name}</h3>
                <p>Solar panel bird proofing in {town.name}.</p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "1.2rem" }}>
            <Link href="/areas/">All coverage areas</Link>
          </p>
        </div>
      </section>

      <section className="section section-white" id="contact">
        <div className="wrap grid-2">
          <div>
            <p className="kicker">Talk to a specialist</p>
            <h2>Book the free check — or send a photo today</h2>
            <p className="lead">
              Most homeowners contact us because they have seen birds on the roof, debris at the panel edge, or they
              simply never had proofing fitted. You do not need to wait for a leak.
            </p>
            <p>
              <strong>Phone:</strong> <a href={ctas.call.href}>{site.phone}</a>
              <br />
              <strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              Find us on{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>{" "}
              and{" "}
              <a href={site.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              .
            </p>
          </div>
          <LeadForm source="homepage" />
        </div>
      </section>
    </>
  );
}
