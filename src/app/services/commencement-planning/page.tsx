import { ServicePage } from "@/components/services/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("commencement-planning")!;

export const metadata = buildMetadata({
  title: "Commencement Planning & Logistics",
  description: service.summary,
  path: service.href,
});

export default function PlanningPage() {
  return <ServicePage service={service} />;
}
