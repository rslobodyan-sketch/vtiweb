import { ServicePage } from "@/components/services/ServicePage";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const service = getService("live-announcement-reading")!;

export const metadata = buildMetadata({
  title: "Live Announcement Reading",
  description: service.summary,
  path: service.href,
});

export default function LiveAnnouncementPage() {
  return <ServicePage service={service} />;
}
