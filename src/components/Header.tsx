"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { TrackLink } from "@/components/TrackLink";
import { navLinks } from "@/lib/nav";
import { ctas } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Logo variant="header" />
        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <TrackLink
          href={ctas.primary.href}
          className="btn btn-gold header-cta"
          event="free_check_click"
          extra={{ location: "header" }}
        >
          Free check
        </TrackLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`}>
        <div className="wrap">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <TrackLink
            href={ctas.primary.href}
            className="btn btn-gold"
            event="free_check_click"
            extra={{ location: "mobile_nav" }}
          >
            {ctas.primary.short}
          </TrackLink>
        </div>
      </div>
    </header>
  );
}
