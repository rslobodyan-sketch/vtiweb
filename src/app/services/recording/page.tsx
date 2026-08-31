import { ServicePage } from "@/components/services/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("recording")!;

export const metadata = buildMetadata({
  title: "Recording of Names",
  description: service.summary,
  path: service.href,
});

export default function RecordingPage() {
  return <ServicePage service={service} />;
}
