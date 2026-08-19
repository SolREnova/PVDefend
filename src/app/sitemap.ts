import type { MetadataRoute } from "next";
import { extraServices, services } from "@/lib/services";
import { locationPath, towns } from "@/lib/locations";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "/",
    "/why-bird-protection/",
    "/solar-panel-bird-protection/",
    "/pigeon-proofing-solar-panels/",
    "/bird-proofing-solar-panels/",
    "/solar-panel-bird-proofing/",
    "/solar-panel-cleaning/",
    "/solar-panel-maintenance/",
    "/solar-roof-check/",
    "/prices/",
    "/about/",
    "/contact/",
    "/areas/",
    "/areas/essex/",
    "/areas/kent/",
    "/areas/hertfordshire/",
    "/areas/london/",
    "/privacy/",
    "/terms/",
    ...services.map((service) => service.path),
    ...extraServices.map((service) => service.path),
    ...towns.map((town) => locationPath(town.slug)),
  ];

  const unique = [...new Set(pages)];

  return unique.map((path) => ({
    url: `${site.url}${path === "/" ? "/" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1
        : path.includes("why-bird-protection") ||
          path.includes("solar-roof-check") ||
          path.includes("prices")
        ? 0.9
        : 0.7,
  }));
}
