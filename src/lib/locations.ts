export type TownPage = {
  slug: string;
  name: string;
  county: "essex" | "london" | "kent" | "hertfordshire";
  countyName: string;
  title: string;
  description: string;
  intro: string;
  localContext: string;
  housing: string;
  birds: string;
  access: string;
  nearby: string[];
};

export const counties = [
  {
    slug: "essex",
    name: "Essex",
    status: "primary" as const,
    summary:
      "Our home ground. PVDEFEND provides solar panel bird protection across Southend-on-Sea, Essex and surrounding towns.",
  },
  {
    slug: "london",
    name: "London",
    status: "expanding" as const,
    summary:
      "We already work on the Essex / East London fringe (including Romford) and can often attend further into outer East London by arrangement.",
  },
  {
    slug: "kent",
    name: "Kent",
    status: "expanding" as const,
    summary:
      "Kent jobs are considered by arrangement. If you have solar panels in north or west Kent, send a photo and postcode and we will confirm whether we can attend.",
  },
  {
    slug: "hertfordshire",
    name: "Hertfordshire",
    status: "expanding" as const,
    summary:
      "Hertfordshire is on our expansion map. Coverage is not automatic — we will tell you honestly if the location works for a visit.",
  },
] as const;

export const towns: TownPage[] = [
  {
    slug: "southend",
    name: "Southend-on-Sea",
    county: "essex",
    countyName: "Essex",
    title: "Solar Panel Bird Proofing Southend-on-Sea | PVDEFEND",
    description:
      "Solar panel bird protection in Southend-on-Sea. Pigeon proofing for rooftop arrays across Southend, Leigh and Shoeburyness. Free solar & roof check. From £350.",
    intro:
      "Southend-on-Sea has a large number of rooftop solar arrays on terraces, semis and newer coastal estates. Many of those systems were fitted without bird protection, leaving an open gap between the panel and the tiles — a gap pigeons are very willing to use.",
    localContext:
      "As a coastal town, Southend has steady feral pigeon pressure as well as gull activity around the seafront, high streets and roofscapes of Southchurch, Thorpe Bay, Westcliff and Leigh-on-Sea. A sheltered void under solar panels is an attractive nesting ledge, particularly on south-facing roofs that stay warmer.",
    housing:
      "Typical Southend solar roofs include 1930s–1960s clay-tiled semis, denser terraces closer to the town, and later infill housing toward Shoeburyness and Eastwood. Array sizes are often 8–14 panels on a single pitch — a common domestic layout we price from the published bands.",
    birds:
      "Pigeons are the usual issue under solar panels here. Gulls more often perch on ridges and chimney stacks, but the nesting problem under an array is still most often pigeon-related: twigs, debris, fouling and blocked gutters on the downhill edge of the panels.",
    access:
      "Many Southend houses can be reached by ladder and harness where the roof height, pitch and ground conditions allow. Taller townhouses, restricted side access or fragile tiles may need a different approach — we assess that on the free check, not from the pavement alone.",
    nearby: ["Leigh-on-Sea", "Westcliff", "Shoeburyness", "Rochford", "Rayleigh"],
  },
  {
    slug: "chelmsford",
    name: "Chelmsford",
    county: "essex",
    countyName: "Essex",
    title: "Solar Panel Bird Proofing Chelmsford | PVDEFEND",
    description:
      "Pigeon proofing and solar panel bird protection in Chelmsford. Protect domestic arrays across the city and surrounding villages. Free check. From £350.",
    intro:
      "Chelmsford’s mix of new-build estates and older tiled roofs means a lot of domestic solar was added in the last 15 years — often without a bird-protection skirt. PVDEFEND provides solar-specific proofing for those arrays, not a generic pest-control visit.",
    localContext:
      "As Essex’s county town, Chelmsford has dense suburban solar uptake in Springfield, Beaulieu, Chelmer Village, Great Baddow and the villages toward Writtle and Galleywood. Pigeons use warehouse, retail and residential roofs across the urban area, and an unguarded solar void is simply another nesting option.",
    housing:
      "Newer estates often have consistent panel layouts on concrete or clay tiles, which can make proofing straightforward. Older Chelmsford houses may have mixed pitches, dormers or conservatory junctions that change how mesh is detailed at the edges.",
    birds:
      "Inland Chelmsford is less about gulls and more about feral pigeons, plus occasional smaller birds using tight gaps. The practical issue is the same: nesting material under the array, debris in the gutter line, and fouling on the glass.",
    access:
      "Estate housing is frequently suitable for ladder access, subject to height and soft ground. We will not assume every Chelmsford roof can be done without scaffolding — site safety decides.",
    nearby: ["Great Baddow", "Springfield", "Writtle", "Ingatestone", "Maldon"],
  },
  {
    slug: "basildon",
    name: "Basildon",
    county: "essex",
    countyName: "Essex",
    title: "Solar Panel Bird Proofing Basildon | PVDEFEND",
    description:
      "Solar bird protection and pigeon proofing for homes in Basildon, Laindon and Pitsea. Free solar & roof check. Fully installed from £350.",
    intro:
      "Basildon and the surrounding new-town neighbourhoods have a high number of similar rooftop solar installations. Where those arrays sit on a standard tiled pitch with an open perimeter, birds can treat the underside as sheltered housing.",
    localContext:
      "Laindon, Pitsea, Vange, Wickford and the Langdon Hills edges all show clusters of domestic PV. Repeat roof types make it easier to plan protection, but they also mean the same design omission — no mesh — appears street after street.",
    housing:
      "New-town housing, later private estates and some steeper pitches toward Langdon Hills. Panel counts are often in the 10–14 range. Concrete interlocking tiles are common and need the right clip and mesh detailing so the skirt follows the tile profile.",
    birds:
      "Pigeons move between retail parks, flats and housing roofs across Basildon. Once a pair finds a solar void, neighbouring arrays of the same design are the next obvious sites. Proofing is about closing that opportunity, not chasing birds around the town.",
    access:
      "Most two-storey estate houses can be assessed for ladder and harness working. Three-storey townhouses and restricted rear gardens are the usual exceptions.",
    nearby: ["Laindon", "Pitsea", "Wickford", "Billericay", "Stanford-le-Hope"],
  },
  {
    slug: "brentwood",
    name: "Brentwood",
    county: "essex",
    countyName: "Essex",
    title: "Solar Panel Bird Proofing Brentwood | PVDEFEND",
    description:
      "Solar panel bird protection in Brentwood and nearby villages. Discreet pigeon proofing for domestic arrays. Free check. From £350.",
    intro:
      "Brentwood’s housing mix — larger detached homes, older tiled roofs and commuter-belt infill — includes many solar arrays that are visible from the street but unprotected at the perimeter. That is the gap PVDEFEND closes.",
    localContext:
      "Shenfield, Hutton, Warley, Ingatestone and the rural edges toward the M25 all have domestic PV on clay and slate-style roofs. Higher-value arrays still have the same physical weakness: a warm, sheltered void if the edges are open.",
    housing:
      "Detached and semi-detached properties with one or two roof orientations are typical. More complex roofs (valleys, conservation-area detailing, mixed slate and tile) need a survey rather than a one-size mesh run.",
    birds:
      "Pigeons and, on some rural edges, corvids using roofs and chimneys. The solar-specific problem remains nesting and debris under the panels, plus fouling that can affect output.",
    access:
      "Longer frontages and rear-only access are common in Brentwood. We plan the safe route on the survey. Ladder access is used where it is genuinely safe — not as a promise for every house.",
    nearby: ["Shenfield", "Hutton", "Ingatestone", "Billericay", "Romford"],
  },
  {
    slug: "colchester",
    name: "Colchester",
    county: "essex",
    countyName: "Essex",
    title: "Solar Panel Bird Proofing Colchester | PVDEFEND",
    description:
      "Bird proofing for solar panels in Colchester and north Essex. Pigeon protection, free solar & roof checks, installed from £350.",
    intro:
      "Colchester and the wider north Essex district have seen steady domestic solar uptake on both older town roofs and newer perimeter estates. PVDEFEND attends from our Essex base to proof arrays against bird access.",
    localContext:
      "Stanway, Greenstead, Highwoods, Wivenhoe and the villages toward Tiptree and Marks Tey all include rooftop PV. A garrison and university town also means plenty of larger buildings that keep feral pigeon numbers up — and those birds do not stay on civic roofs.",
    housing:
      "Victorian and inter-war tiles in the older town, plus large estates with consistent panel layouts. Listed or conservation constraints are more likely in the historic core; we will not attach a system that is clearly inappropriate for the building.",
    birds:
      "Pigeons are the main species using solar voids. Seagulls are less dominant than on the Southend coast, but the debris, fouling and drainage issues under an array are the same mechanism.",
    access:
      "Travel from Southend is routine for us. Access on site still depends on height, pitch and ground — we confirm that before quoting installation.",
    nearby: ["Wivenhoe", "Tiptree", "Clacton", "Maldon", "Chelmsford"],
  },
  {
    slug: "romford",
    name: "Romford",
    county: "london",
    countyName: "East London / Havering",
    title: "Solar Panel Bird Proofing Romford | PVDEFEND",
    description:
      "Pigeon proofing solar panels in Romford and Havering. Essex-based solar bird protection for East London fringe homes. Free check. From £350.",
    intro:
      "Romford sits on the Essex / East London fringe — close enough for PVDEFEND to treat it as a regular working area. Plenty of inter-war and post-war roofs here carry solar that was never bird-proofed.",
    localContext:
      "Havering’s suburban streets, Gidea Park, Hornchurch and Upminster have large numbers of similar tiled pitches. Urban pigeon pressure is higher than in rural Essex, which makes an open solar void more likely to be found and reused.",
    housing:
      "Classic 1930s semis with clay tiles are common, along with later infill. Arrays are often on the front or rear slope facing the street, so a discreet mesh skirt matters as much as performance.",
    birds:
      "Feral pigeons are the dominant issue. Fouling on panels and nesting under the downhill edge can also contribute to gutter problems on narrower plots where downpipes already work hard.",
    access:
      "Parking and side access vary street to street. We use ladder and harness where the building and ground allow; we will not work a roof that is not safe to reach that way.",
    nearby: ["Hornchurch", "Upminster", "Gidea Park", "Brentwood", "Basildon"],
  },
  {
    slug: "billericay",
    name: "Billericay",
    county: "essex",
    countyName: "Essex",
    title: "Solar Panel Bird Proofing Billericay | PVDEFEND",
    description:
      "Solar panel bird protection in Billericay. Discreet pigeon proofing for domestic arrays across Billericay and nearby villages. From £350.",
    intro:
      "Billericay has a high proportion of larger domestic roofs and a visible amount of rooftop solar. If the perimeter of those arrays is open, the void underneath is still a nesting space — regardless of how well the system was installed electrically.",
    localContext:
      "The town, Queens Park, and the lanes toward Little Burstead, Stock and Wickford include many south-facing tiled roofs. That orientation is good for generation and equally attractive as a warm ledge for pigeons.",
    housing:
      "Detached houses with 10–16 panel arrays are typical, sometimes split across two pitches. Split arrays are why we qualify the published prices: two orientations can change the amount of edge that needs protecting.",
    birds:
      "Pigeons plus occasional rural species on the town edge. The damage mechanism is still nesting debris, fouling, drainage obstruction and the extra risk of dry material around cabling.",
    access:
      "Generous plots can make ladder siting easier; steeper decorative pitches and conservatory abutments can make it harder. The free check is there to sort that out before anyone buys materials.",
    nearby: ["Wickford", "Basildon", "Brentwood", "Ingatestone", "Chelmsford"],
  },
];

export function getTown(slug: string): TownPage | undefined {
  return towns.find((town) => town.slug === slug);
}

export function townsByCounty(county: TownPage["county"]): TownPage[] {
  return towns.filter((town) => town.county === county);
}

export function locationPath(slug: string): string {
  return `/solar-panel-bird-proofing-${slug}/`;
}
