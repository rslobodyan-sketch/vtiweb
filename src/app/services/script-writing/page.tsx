import { ServicePage } from "@/components/services/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("script-writing")!;

export const metadata = buildMetadata({
  title: "Commencement Script-Writing",
  description: service.summary,
  path: service.href,
});

export default function ScriptWritingPage() {
  return <ServicePage service={service} />;
}
