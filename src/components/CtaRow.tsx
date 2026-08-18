import { ctas } from "@/lib/site";
import { TrackLink } from "@/components/TrackLink";

type Props = {
  align?: "left" | "center";
  ghost?: boolean;
  primaryLabel?: string;
};

export function CtaRow({ align = "left", ghost = false, primaryLabel }: Props) {
  return (
    <div className="btn-row" style={{ justifyContent: align === "center" ? "center" : "flex-start" }}>
      <TrackLink
        href={ctas.primary.href}
        className="btn btn-gold"
        event="free_check_click"
        extra={{ location: "cta_row" }}
      >
        {primaryLabel ?? ctas.primary.label}
      </TrackLink>
      <TrackLink
        href={ctas.call.href}
        className={ghost ? "btn btn-ghost" : "btn btn-outline-gold"}
        event="phone_click"
        extra={{ location: "cta_row" }}
      >
        {ctas.call.label}
      </TrackLink>
    </div>
  );
}
