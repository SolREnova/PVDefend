import { Logo } from "@/components/Logo";
import { footerNav } from "@/lib/nav";
import { legalNotice, site, emailHref, phoneHref } from "@/lib/site";
import { towns } from "@/lib/locations";
import { locationPath } from "@/lib/locations";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo variant="footer" />
          <p style={{ marginTop: "1rem" }}>
            {site.name} — {site.descriptor}. Protecting solar installations across {site.locality},{" "}
            {site.region} and surrounding areas.
          </p>
          <p>
            <a href={phoneHref()}>{site.phone}</a>
            <br />
            <a href={emailHref()}>{site.email}</a>
          </p>
          <p>
            <a href={site.instagram} rel="noopener noreferrer" target="_blank">
              Instagram
            </a>
            {" · "}
            <a href={site.facebook} rel="noopener noreferrer" target="_blank">
              Facebook
            </a>
          </p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {footerNav.services.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            {footerNav.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Local proofing</h2>
          <ul>
            {towns.map((town) => (
              <li key={town.slug}>
                <Link href={locationPath(town.slug)}>{town.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>{legalNotice}</p>
        <p>
          © {new Date().getFullYear()} {site.name}.{" "}
          {footerNav.legal.map((item, index) => (
            <span key={item.href}>
              {index > 0 ? " · " : ""}
              <Link href={item.href}>{item.label}</Link>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
