import { ctas, site, whatsappHref } from "@/lib/site";
import { TrackLink } from "@/components/TrackLink";

export function StickyCta() {
  const whatsapp = whatsappHref();

  return (
    <nav className="sticky-cta" aria-label="Quick contact">
      <TrackLink href={ctas.call.href} className="call" event="phone_click" extra={{ location: "sticky" }}>
        Call {site.phone}
      </TrackLink>
      {whatsapp ? (
        <TrackLink href={whatsapp} className="wa" event="social_click" extra={{ network: "whatsapp" }}>
          WhatsApp
        </TrackLink>
      ) : null}
      <TrackLink
        href={ctas.primary.href}
        className="check"
        event="free_check_click"
        extra={{ location: "sticky" }}
      >
        Free check
      </TrackLink>
    </nav>
  );
}
