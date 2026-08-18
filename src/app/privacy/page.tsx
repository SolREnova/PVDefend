import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Privacy", path: "/privacy/" },
];

export const metadata: Metadata = pageMetadata({
  title: "Privacy notice | PVDEFEND",
  description: `How ${site.name} handles enquiry data for solar panel bird-protection quotes and free checks.`,
  path: "/privacy/",
});

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Legal"
        title="Privacy notice"
        intro="This notice explains what we collect when you enquire, and why. It is written for a small specialist company, not as invented legal theatre."
        crumbs={crumbs}
      />
      <section className="section section-paper">
        <div className="wrap prose">
          <p>
            <strong>Controller:</strong> {site.name}, {site.locality}, {site.region}. Email {site.email}. Phone{" "}
            {site.phone}.
          </p>
          <h2>What we collect</h2>
          <p>
            Name, phone, email, postcode, panel count, answers about existing protection and bird activity, optional
            photos, and any notes you send. Server logs may include IP address and browser type.
          </p>
          <h2>Why we collect it</h2>
          <p>
            To respond to your request for a free check or quote, to contact you by your preferred method, and to
            keep a record of the enquiry. The lawful basis is our legitimate interest in answering a request you
            initiated, and/or steps toward a contract.
          </p>
          <h2>Who we share it with</h2>
          <p>
            We do not sell enquiries. Data may pass through an email provider or form webhook if those are configured.
            Analytics tools (Google Analytics 4, Meta Pixel) only run if tracking IDs are set, and are used to
            understand which pages and campaigns lead to calls and form submissions.
          </p>
          <h2>Retention</h2>
          <p>
            Enquiry records are kept for as long as needed to complete the job and handle any follow-up, then deleted
            or archived according to ordinary business record-keeping. You can ask us to delete an unused enquiry.
          </p>
          <h2>Your rights</h2>
          <p>
            You can ask for a copy of the data we hold, corrections, or deletion. Contact {site.email}. You can also
            complain to the ICO if you believe your data has been mishandled.
          </p>
        </div>
      </section>
    </>
  );
}
