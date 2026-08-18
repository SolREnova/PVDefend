export const pricingDisclaimer =
  "Minimum price applies to standard layouts with one or two roof orientations. Final price depends on panel layout, access and site conditions.";

export const pricingTiers = [
  {
    id: "6",
    name: "Up to 6 panels",
    price: "£350",
    suffix: "from",
    note: "Fully installed",
    featured: false,
    href: "/solar-roof-check/?panels=6",
  },
  {
    id: "10",
    name: "Up to 10 panels",
    price: "£475",
    suffix: "from",
    note: "Fully installed",
    featured: true,
    href: "/solar-roof-check/?panels=10",
  },
  {
    id: "14",
    name: "Up to 14 panels",
    price: "£599",
    suffix: "from",
    note: "Fully installed",
    featured: false,
    href: "/solar-roof-check/?panels=14",
  },
  {
    id: "more",
    name: "14+ panels",
    price: "Enquire",
    suffix: "",
    note: "Commercial & larger arrays",
    featured: false,
    href: "/contact/?panels=more",
  },
] as const;

export const pricingPositioning =
  "Affordable protection. Professional installation. Peace of mind.";
