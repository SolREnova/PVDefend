export type ServicePage = {
  slug: string;
  path: string;
  nav: string;
  h1: string;
  title: string;
  description: string;
  keyword: string;
  intro: string[];
  points: { title: string; body: string }[];
};

export const services: ServicePage[] = [
  {
    slug: "solar-panel-bird-protection",
    path: "/solar-panel-bird-protection/",
    nav: "Bird protection",
    h1: "Solar panel bird protection",
    title: "Solar Panel Bird Protection Essex | PVDEFEND",
    description:
      "Specialist solar panel bird protection across Southend and Essex. Mesh systems that help stop birds nesting under your array. Free solar & roof check. From £350.",
    keyword: "solar panel bird protection",
    intro: [
      "PVDEFEND specialises in protecting residential and commercial solar-panel installations from birds nesting underneath the panels.",
      "Bird protection is not simply about stopping pigeons. It is about protecting the solar investment, the roof, the gutters and the system from problems caused by nesting, debris and bird activity.",
    ],
    points: [
      {
        title: "Built for solar arrays",
        body: "This is a solar-protection job: closing the perimeter of the array with a system designed for panel frames, not a generic pest visit.",
      },
      {
        title: "Protect the investment",
        body: "You have already paid for the panels. Proofing is a comparatively small preventative step that helps keep that system cleaner, clearer and less attractive to nesting birds.",
      },
      {
        title: "Essex specialists",
        body: "We work from Southend-on-Sea across Essex, with a structure ready to expand into neighbouring counties.",
      },
    ],
  },
  {
    slug: "pigeon-proofing-solar-panels",
    path: "/pigeon-proofing-solar-panels/",
    nav: "Pigeon proofing",
    h1: "Pigeon proofing solar panels",
    title: "Pigeon Proofing Solar Panels Essex | PVDEFEND",
    description:
      "Pigeon proofing for solar panels in Southend and Essex. Stop pigeons using the gap under your array. Free roof check. Fully installed from £350.",
    keyword: "pigeon proofing solar panels",
    intro: [
      "Pigeons are the species most often found using the gap under UK rooftop solar panels. The void is raised, sheltered and usually quiet — which is why an unprotected array can become a regular nesting site.",
      "PVDEFEND pigeon-proofs solar panels by closing that access with a solar-specific system around the array, rather than treating the problem as a general pest-control issue.",
    ],
    points: [
      {
        title: "Why pigeons choose solar roofs",
        body: "The ledge under a panel is similar to a nesting loft: cover from rain, a view of the street, and warmth from the roof. Once a pair succeeds, they may return.",
      },
      {
        title: "What pigeon activity leaves behind",
        body: "Twigs, debris, fouling on the glass, and material that can spill into gutters. Over time that can contribute to staining, drainage problems and reduced light reaching the cells.",
      },
      {
        title: "Proofing, not chasing",
        body: "The lasting answer is to deny access to the void. Removing birds without closing the gap simply leaves the next pair an empty nest site.",
      },
    ],
  },
  {
    slug: "bird-proofing-solar-panels",
    path: "/bird-proofing-solar-panels/",
    nav: "Bird proofing",
    h1: "Bird proofing solar panels",
    title: "Bird Proofing Solar Panels Essex | PVDEFEND",
    description:
      "Bird proofing for solar panels across Essex. Professional mesh systems to help keep birds out from under your array. Free check. From £350.",
    keyword: "bird proofing solar panels",
    intro: [
      "Bird proofing a solar array means fitting a physical barrier so birds cannot enter the gap between the panels and the roof. Done properly, it is discreet, solar-specific and designed not to fight the panel manufacturer’s fixing rules.",
      "PVDEFEND bird-proofs solar panels for homeowners who want the system protected before nesting becomes a larger cleaning, access or repair job.",
    ],
    points: [
      {
        title: "A full perimeter, not a token strip",
        body: "Birds use whatever gap is left. Proofing has to follow the array edges — including returns, corners and the downhill gutter line.",
      },
      {
        title: "Materials that belong on a roof",
        body: "Professional systems use solar-specific mesh and UV- and corrosion-resistant components, with specialist clips or fixings rather than improvised netting.",
      },
      {
        title: "Lawful working",
        body: "We never disturb an active nest. If eggs or chicks are present, work waits until it is safe and lawful to continue.",
      },
    ],
  },
  {
    slug: "solar-panel-bird-proofing",
    path: "/solar-panel-bird-proofing/",
    nav: "Bird proofing systems",
    h1: "Solar panel bird proofing",
    title: "Solar Panel Bird Proofing Essex | PVDEFEND",
    description:
      "Solar panel bird proofing in Southend, Essex and surrounding areas. Non-penetrating mesh systems, free inspections, installed from £350.",
    keyword: "solar panel bird proofing",
    intro: [
      "Solar panel bird proofing is the practical name for closing the nesting space under a PV array. Industry practice centres on non-penetrating mesh around the panel perimeter, held with clips rather than drilling into the modules.",
      "That is the approach PVDEFEND takes: protect the array, respect the roof, and keep the original panels intact.",
    ],
    points: [
      {
        title: "Non-penetrating by design",
        body: "Clips and solar-appropriate fixings are used so the glass and frames are not drilled. Where applicable, we recommend checking the original panel manufacturer’s requirements before installation.",
      },
      {
        title: "Airflow still matters",
        body: "A correctly detailed mesh should keep birds out while still allowing the array to ventilate. Blocking the void entirely with improvised board or foam is not the same job.",
      },
      {
        title: "One-off protection",
        body: "Published prices are fully installed, one-off payments for standard layouts. No invented call-out windows — just a clear first visit.",
      },
    ],
  },
];

export const extraServices = [
  {
    slug: "cleaning",
    path: "/solar-panel-cleaning/",
    title: "Solar Panel Cleaning Essex | PVDEFEND",
    h1: "Solar panel cleaning",
    description:
      "Professional solar panel cleaning in Southend and Essex. Help keep glass clear of fouling and debris. Book a free check or ask about cleaning.",
    nav: "Cleaning",
    body: [
      "Bird fouling, dust and debris on the glass reduce the light reaching the cells. Cleaning will not fix a nesting problem on its own — if birds still have access under the array, soiling can return — but it is a practical way to help maintain cleanliness and performance.",
      "PVDEFEND offers professional solar panel cleaning for homeowners who want the array looked after as well as protected. We do not use this page to oversell miracle output gains. Cleaning helps; the size of the difference depends on how dirty the panels actually are.",
    ],
  },
  {
    slug: "maintenance",
    path: "/solar-panel-maintenance/",
    title: "Solar Panel Maintenance Essex | PVDEFEND",
    h1: "Solar panel maintenance",
    description:
      "Practical solar panel maintenance support in Essex: visual health checks, performance advice and bird-protection care. Not electrical repairs.",
    nav: "Maintenance",
    body: [
      "Once solar is on the roof, most homeowners have no routine way of knowing whether birds have moved in, gutters are blocking behind the array, or the glass is heavily soiled.",
      "PVDEFEND provides visual system checks for obvious issues, general advice on getting the most from an existing solar system, and ongoing practical maintenance support. We do not pretend to offer electrical repairs or specialist electrical testing unless that work is separately confirmed.",
    ],
  },
];

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
