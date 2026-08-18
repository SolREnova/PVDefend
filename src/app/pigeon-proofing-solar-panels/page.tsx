import type { Metadata } from "next";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("pigeon-proofing-solar-panels")!;

export const metadata: Metadata = pageMetadata({
  title: service.title,
  description: service.description,
  path: service.path,
});

export default function Page() {
  return <ServiceTemplate service={service} />;
}
