import { ServicePage } from "@/components/services/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("name-reading")!;

export const metadata = buildMetadata({
  title: "Professional Name Reading",
  description: service.summary,
  path: service.href,
});

export default function NameReadingPage() {
  return <ServicePage service={service} />;
}
