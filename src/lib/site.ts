/**
 * Central business configuration.
 * Domain, email and tracking IDs should be set via environment variables
 * so the same codebase can be connected to a new domain without rewrites.
 */

function env(name: string, fallback = ""): string {
  return (process.env[name] ?? fallback).trim();
}

const domain = env("NEXT_PUBLIC_DOMAIN", "pvdefend.co.uk").replace(/^https?:\/\//, "");
const siteUrl = env("NEXT_PUBLIC_SITE_URL", `https://${domain}`).replace(/\/$/, "");

export const site = {
  name: env("NEXT_PUBLIC_BUSINESS_NAME", "PVDEFEND"),
  descriptor: "Solar Panel Bird Protection Specialists",
  tagline: "We protect the solar investment you’ve already made.",
  phone: env("NEXT_PUBLIC_PHONE", "01268 956664"),
  email: env("NEXT_PUBLIC_EMAIL", `info@${domain}`),
  domain,
  url: siteUrl,
  locality: env("NEXT_PUBLIC_LOCALITY", "Southend-on-Sea"),
  region: env("NEXT_PUBLIC_REGION", "Essex"),
  country: env("NEXT_PUBLIC_COUNTRY", "GB"),
  instagram: env("NEXT_PUBLIC_INSTAGRAM", "https://www.instagram.com/pvdefend/"),
  facebook: env("NEXT_PUBLIC_FACEBOOK", "https://www.facebook.com/share/19KXKDGMxQ/"),
  whatsapp: env("NEXT_PUBLIC_WHATSAPP", ""),
  hours: "Monday–Saturday, 8am–6pm",
  legalName: "PVDEFEND",
  slogan: "Protect your panels. Protect your home. Protect your investment.",
} as const;

export const tracking = {
  gaMeasurementId: env("NEXT_PUBLIC_GA_MEASUREMENT_ID"),
  metaPixelId: env("NEXT_PUBLIC_META_PIXEL_ID"),
  googleSiteVerification: env("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"),
} as const;

export function phoneHref(): string {
  const digits = site.phone.replace(/[^\d+]/g, "");
  const national = digits.startsWith("0") ? `+44${digits.slice(1)}` : digits;
  return `tel:${national}`;
}

export function whatsappHref(): string | null {
  if (!site.whatsapp) return null;
  if (site.whatsapp.startsWith("http")) return site.whatsapp;
  const digits = site.whatsapp.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}`;
}

export function emailHref(): string {
  return `mailto:${site.email}`;
}

export function absoluteUrl(path = "/"): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalised}`;
}

export const ctas = {
  primary: {
    label: "Book Your Free Solar & Roof Check",
    short: "Book My Free Check",
    href: "/solar-roof-check/",
  },
  quote: {
    label: "Get a Free Quote",
    href: "/contact/",
  },
  call: {
    label: `Call ${site.phone}`,
    short: "Call Now",
    href: phoneHref(),
  },
  photo: {
    label: "Send Us a Photo of Your Solar Panels",
    short: "Send a Photo",
    href: "/contact/#lead-form",
  },
} as const;

export const legalNotice =
  "PVDEFEND provides preventative bird-protection services for solar installations. Access methods are subject to roof type, height, condition and site safety. Active bird nests must not be disturbed. Advice and installation are provided subject to applicable UK wildlife, health & safety and manufacturer requirements.";

/**
 * Trust items. Only `published: true` items are rendered on the live site.
 * Insurance, trade memberships and third-party ratings stay unpublished
 * until independently confirmed — do not invent these.
 */
export const trustItems = [
  {
    id: "local",
    label: "Local specialist",
    detail: "Southend-on-Sea & Essex",
    published: true,
  },
  {
    id: "specialist",
    label: "Solar-panel specialists",
    detail: "Bird protection for PV arrays — not generic pest control",
    published: true,
  },
  {
    id: "install",
    label: "Professional installation",
    detail: "Solar-appropriate, non-penetrating fixing methods",
    published: true,
  },
  {
    id: "materials",
    label: "Quality materials",
    detail: "UV- and corrosion-resistant bird-protection systems",
    published: true,
  },
  {
    id: "inspection",
    label: "Free solar & roof check",
    detail: "No-obligation inspection of accessible areas",
    published: true,
  },
  {
    id: "quote",
    label: "No-obligation quote",
    detail: "Clear pricing after we understand the array",
    published: true,
  },
  {
    id: "guarantee",
    label: "12-month workmanship guarantee",
    detail: "As offered on current PVDEFEND materials",
    published: true,
  },
  {
    id: "insured",
    label: "Fully insured",
    detail: "PLACEHOLDER — do not publish until the policy is confirmed",
    published: false,
  },
] as const;

export const reviewsConfig = {
  enabled: false,
  heading: "Reviews coming soon",
  body: "We’re collecting genuine customer reviews. We don’t publish testimonials that haven’t been given by real PVDEFEND customers.",
} as const;
