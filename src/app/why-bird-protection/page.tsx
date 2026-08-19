import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CtaRow } from "@/components/CtaRow";
import { TrackLink } from "@/components/TrackLink";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata, jsonLdGraph, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { ctas } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Why bird protection?", path: "/why-bird-protection/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Why Get Solar Panel Bird Protection? | PVDEFEND",
  description:
    "Once birds nest under your solar panels, UK law stops you moving them. Understand the legal, financial and safety reasons to protect your array before nesting season.",
  path: "/why-bird-protection/",
  ogTitle: "Why You Must Protect Your Solar Panels Before Birds Nest | PVDEFEND",
  ogDescription:
    "Under the Wildlife & Countryside Act 1981, active nests cannot be disturbed. Find out why you need protection before birds settle — not after.",
});

const faqs = [
  {
    question: "Can I remove a nest from under my solar panels?",
    answer:
      "Not if the nest is active. Under the Wildlife & Countryside Act 1981 it is a criminal offence to disturb, damage or destroy the nest of any wild bird while it is in use or being built. If eggs or chicks are present, work must stop until the nest is empty — which may mean waiting several months.",
  },
  {
    question: "When is it safe to install bird protection?",
    answer:
      "The safest window is September to February, after the main nesting season ends in late August. Some species, including pigeons, can breed year-round in mild conditions, so a pre-installation inspection is always carried out. We will not start work if a live nest is present.",
  },
  {
    question: "What happens if I ignore the problem?",
    answer:
      "Debris accumulates, gutters block, fouling on the glass reduces output, dry nesting material creates an increased fire risk around wiring, and the repair bill grows. Most home insurance policies exclude damage caused by wildlife, so the cost falls on the homeowner.",
  },
  {
    question: "Will my home insurance cover bird damage?",
    answer:
      "Most standard home insurance policies explicitly exclude damage caused by pests or wildlife, including bird infestations. Any repair costs from a leak, fire or gutter failure linked to nesting would typically not be covered.",
  },
  {
    question: "Does bird-proofing affect my solar panel warranty?",
    answer:
      "Professional systems use solar-appropriate fixings — clips that attach to the panel frame rather than drilling into the glass. This is the established method for preserving panel warranties. We still recommend checking your original manufacturer's requirements before installation.",
  },
];

export default function WhyBirdProtectionPage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd(crumbs),
          faqJsonLd(faqs),
        ])}
      />

      {/* ── PAGE HERO ─────────────────────────────────────────────── */}
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="kicker">The case for acting now</p>
          <h1>Why you need bird protection before they nest</h1>
          <p className="lead">
            Once a bird builds a nest under your solar panels, UK law means you cannot touch it.
            You wait — sometimes for months — while the damage continues. The only practical answer
            is to protect the array before nesting begins.
          </p>
          <CtaRow ghost />
        </div>
      </section>

      {/* ── THE LAW — most important section ─────────────────────── */}
      <section className="section section-dark" id="legal">
        <div className="wrap grid-2">
          <div>
            <p className="kicker" style={{ color: "var(--red)" }}>UK wildlife law</p>
            <h2>Once they nest, the law protects them — not you</h2>
            <p>
              The <strong>Wildlife &amp; Countryside Act 1981</strong> gives full legal protection
              to all wild birds, their nests and their eggs. This is not a guideline — it is a
              criminal offence carrying an unlimited fine.
            </p>
            <p>
              In practice this means: if a pigeon builds a nest under your solar panels, and that
              nest contains eggs or chicks, <strong>no one can legally remove or disturb it</strong>
              — not PVDEFEND, not a pest controller, not the homeowner. The work stops. You wait
              until the chicks fledge and the nest is confirmed empty.
            </p>
            <p>
              Pigeons can breed year-round in mild UK conditions. That means a nest discovered in
              spring could mean waiting until late summer before any protection can be fitted —
              months of accumulating damage while your hands are legally tied.
            </p>
          </div>
          <div className="card-dark" style={{ borderTop: "4px solid var(--red)" }}>
            <h3 style={{ color: "var(--red)" }}>The legal position in plain language</h3>
            <ul className="checklist">
              <li>All wild birds are protected under the Wildlife &amp; Countryside Act 1981</li>
              <li>It is a criminal offence to disturb an active nest with eggs or chicks</li>
              <li>Pigeons and starlings can breed almost year-round in the UK</li>
              <li>An active nest = work stops — no exceptions</li>
              <li>Waiting until the nest is empty could mean several months of ongoing damage</li>
              <li>The ideal installation window is September–February</li>
              <li>PVDEFEND will never disturb an active nest under any circumstances</li>
            </ul>
            <p style={{ marginTop: "1rem", color: "#cfc9bd", fontSize: "0.9rem" }}>
              Source: Wildlife &amp; Countryside Act 1981; Natural England guidance on wild bird
              protection; industry guidance from GreenHat Renewables.
            </p>
          </div>
        </div>
      </section>

      {/* ── URGENCY: BEFORE vs AFTER ─────────────────────────────── */}
      <section className="section section-paper">
        <div className="wrap">
          <p className="kicker">Why timing is everything</p>
          <h2>Before they nest — and after</h2>
          <div className="grid-2" style={{ marginTop: "1.4rem" }}>
            <article style={{ background: "var(--black)", color: "var(--white)", padding: "1.4rem", borderTop: "4px solid var(--gold)" }}>
              <p className="kicker" style={{ color: "var(--gold)" }}>Before — protect the array</p>
              <h3 style={{ color: "var(--white)" }}>Act now while you have a choice</h3>
              <ul style={{ padding: "0 0 0 1.2rem", lineHeight: "1.8" }}>
                <li>Installation can be booked and completed</li>
                <li>No legal delays — no waiting on eggs or chicks</li>
                <li>One-off cost from £350, fully installed</li>
                <li>Protects the array for years</li>
                <li>No insurance issue, no legal risk</li>
              </ul>
            </article>
            <article style={{ background: "var(--red)", color: "var(--white)", padding: "1.4rem", borderTop: "4px solid #7a0a1b" }}>
              <p className="kicker" style={{ color: "#ffe08a" }}>After — legally stuck</p>
              <h3 style={{ color: "var(--white)" }}>Once they settle, your options disappear</h3>
              <ul style={{ padding: "0 0 0 1.2rem", lineHeight: "1.8" }}>
                <li>Work must stop if a nest is active</li>
                <li>Weeks or months before installation is lawful</li>
                <li>Damage continues while you wait</li>
                <li>Debris, fouling and fire risk accumulate</li>
                <li>Insurance almost certainly won&apos;t cover it</li>
              </ul>
            </article>
          </div>
          <p style={{ marginTop: "1.4rem" }}>
            <strong>Don&apos;t wait for visible damage.</strong> The time to protect is before nesting
            season — or as soon as you know the array is unprotected.
          </p>
          <CtaRow />
        </div>
      </section>

      {/* ── THE RISKS ────────────────────────────────────────────── */}
      <section className="section section-charcoal" id="risks">
        <div className="wrap">
          <p className="kicker">What nesting birds actually cause</p>
          <h2>Six reasons bird activity under solar panels is a serious problem</h2>
          <p className="lead">
            This isn&apos;t about being unkind to birds. It&apos;s about the physical, financial and legal
            consequences of leaving a gap under a solar array unprotected.
          </p>
          <div className="grid-3" style={{ marginTop: "1.6rem" }}>
            <article className="risk-card">
              <h3>Reduced solar output</h3>
              <p>
                Bird fouling on panel glass blocks sunlight reaching the cells. Even partial soiling
                can reduce local output by 20–30%, translating to around 5–15% lower annual energy
                yield across the whole array. Hotspots caused by uneven shading can further degrade
                panels over time.
              </p>
            </article>
            <article className="risk-card">
              <h3>Blocked gutters &amp; drainage</h3>
              <p>
                Nest material — twigs, straw, feathers, debris — accumulates under the panels and
                spills into gutters. This clogs drainage and can cause water to pond and overflow.
                Uric acid in bird droppings is corrosive and accelerates wear on tiles, gutters and
                any metal rail beneath.
              </p>
            </article>
            <article className="risk-card">
              <h3>Fire &amp; electrical risk</h3>
              <p>
                Dry nesting material collects around warm electrical cables and inverter junctions.
                An arcing fault or overheating cable in a thick nest can start a roof fire. This
                risk is well documented by installers and safety organisations. It is one of the
                most serious consequences of leaving an array unprotected.
              </p>
            </article>
            <article className="risk-card">
              <h3>Cable &amp; component damage</h3>
              <p>
                Corvids and rodents sometimes chew rubber cable insulation and panel sealants.
                This can cause short circuits or DC isolation faults requiring a qualified
                electrician and potentially a new inverter. Even non-catastrophic wiring damage
                means downtime and maintenance costs.
              </p>
            </article>
            <article className="risk-card">
              <h3>Roof &amp; tile damage</h3>
              <p>
                Trapped debris under panels retains moisture. Combined with the corrosive effect
                of droppings on tiles and flashing, long-term bird activity can accelerate
                deterioration of the roof covering beneath and around the array — adding to the
                cost of any eventual repair or replacement.
              </p>
            </article>
            <article className="risk-card">
              <h3>Health &amp; noise nuisance</h3>
              <p>
                Nesting pigeons are active from dawn. Dried droppings can contain fungal spores
                including Cryptococcus and Aspergillus. Disturbing old nests during any
                maintenance requires appropriate PPE. A large accumulation of nest material can
                also be an unpleasant sight and smell for the household.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── INSURANCE ────────────────────────────────────────────── */}
      <section className="section section-dark">
        <div className="wrap grid-2">
          <div>
            <p className="kicker" style={{ color: "var(--red)" }}>Insurance reality</p>
            <h2>Most home insurance won&apos;t pay for bird damage</h2>
            <p>
              Most standard home insurance policies explicitly exclude damage caused by pests or
              wildlife — including bird infestations. This means that if a nest under your solar
              panels causes a gutter to fail, a tile to crack, or — worst case — a roof fire, the
              repair bill lands entirely on you.
            </p>
            <p>
              Bird-proofing is not a nice-to-have. It is a preventative measure that sits between
              your solar investment and a repair bill your insurer will decline to cover.
            </p>
          </div>
          <div>
            <p className="kicker" style={{ color: "var(--gold)" }}>Cost comparison</p>
            <h2>Prevention vs repair</h2>
            <div className="card-dark" style={{ borderLeft: "4px solid var(--gold)" }}>
              <p><strong style={{ color: "var(--gold)" }}>Bird-proofing installed:</strong> from £350</p>
              <p><strong style={{ color: "var(--red)" }}>Gutter repair &amp; clearance:</strong> £200–£600+</p>
              <p><strong style={{ color: "var(--red)" }}>Tile or roof repair:</strong> £400–£1,500+</p>
              <p><strong style={{ color: "var(--red)" }}>Inverter fault / wiring repair:</strong> £500–£2,000+</p>
              <p><strong style={{ color: "var(--red)" }}>Roof fire remediation:</strong> many thousands</p>
              <p style={{ color: "#cfc9bd", fontSize: "0.9rem", marginTop: "0.8rem" }}>
                None of the above likely covered by standard home insurance where the cause is
                wildlife or pest activity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEASONAL URGENCY ─────────────────────────────────────── */}
      <section className="section section-paper" id="timing">
        <div className="wrap">
          <p className="kicker">Best time to act</p>
          <h2>The installation window — and what happens when you miss it</h2>
          <p className="lead">
            Most UK bird species complete nesting by late August. September to February is the
            ideal window: nests are legally empty and installation can proceed without delay.
          </p>
          <div className="grid-2" style={{ marginTop: "1.4rem" }}>
            <div>
              <h3>September – February: the safe window</h3>
              <p>
                This is when PVDEFEND recommends installation. No active nests, no legal risk, no
                waiting. We inspect before starting and clear any empty, abandoned material as part
                of the job.
              </p>
              <p>
                Even outside this window, if an inspection confirms no active nesting, we can
                proceed. We will never guess — we check first.
              </p>
            </div>
            <div>
              <h3>February – August: higher risk of delay</h3>
              <p>
                Many songbird species nest through spring and into summer. Pigeons can breed almost
                any month in mild conditions. An active nest discovered during a planned installation
                means the job pauses until the nest is legally empty.
              </p>
              <p>
                This isn&apos;t an inconvenience — it could mean several months&apos; delay while your
                unprotected array continues to accumulate debris and exposure.
              </p>
              <p>
                <strong>Book now. Don&apos;t find yourself on the wrong side of nesting season.</strong>
              </p>
            </div>
          </div>
          <CtaRow />
        </div>
      </section>

      {/* ── PHOTO SECTION ────────────────────────────────────────── */}
      <section className="section section-white">
        <div className="wrap grid-2">
          <div>
            <Image
              src="/images/before-nesting.jpg"
              alt="Nesting material packed under solar panels — the risk you are preventing"
              width={1200}
              height={800}
              sizes="(max-width: 800px) 100vw, 50vw"
              style={{ width: "100%", height: "auto" }}
            />
            <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              This is what unprotected panels can look like. Nesting material, debris and fouling
              accumulate over time — and once a nest is active, UK law requires you to leave it.
            </p>
          </div>
          <div>
            <Image
              src="/images/after-mesh.jpg"
              alt="Solar array with professional bird-protection mesh fitted around the perimeter"
              width={1200}
              height={800}
              sizes="(max-width: 800px) 100vw, 50vw"
              style={{ width: "100%", height: "auto" }}
            />
            <p className="muted" style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              The same style of array with professional bird-protection mesh. Discrete, durable,
              fitted without drilling into the panels.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="section section-paper" id="faq">
        <div className="wrap wrap-narrow">
          <p className="kicker">Your questions answered</p>
          <h2>Legal and practical questions</h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/prices/#faq">See all FAQs including warranty and access questions</Link>
          </p>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────────── */}
      <section className="section section-dark">
        <div className="wrap center">
          <p className="kicker">Don&apos;t wait for the damage to start</p>
          <h2>Protect your panels before nesting season</h2>
          <p className="lead">
            The free check is no-obligation. We inspect the array, confirm whether protection is
            recommended and give you a clear price — before a single bird has settled.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <TrackLink
              href={ctas.primary.href}
              className="btn btn-gold"
              event="free_check_click"
              extra={{ location: "why_bottom" }}
            >
              {ctas.primary.label}
            </TrackLink>
            <TrackLink href={ctas.call.href} className="btn btn-ghost" event="phone_click">
              {ctas.call.label}
            </TrackLink>
          </div>
        </div>
      </section>
    </>
  );
}
