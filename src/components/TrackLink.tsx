"use client";

import Link from "next/link";
import { track, type TrackEvent } from "@/lib/analytics";

type Props = {
  href: string;
  className?: string;
  children: React.ReactNode;
  event: TrackEvent;
  extra?: Record<string, unknown>;
};

export function TrackLink({ href, className, children, event, extra }: Props) {
  const external = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");

  if (external) {
    return (
      <a
        href={href}
        className={className}
        onClick={() => track(event, extra)}
        data-track={event}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={() => track(event, extra)} data-track={event}>
      {children}
    </Link>
  );
}
