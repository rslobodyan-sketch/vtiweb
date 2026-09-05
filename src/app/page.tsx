import { Clients } from "@/components/home/Clients";
import { FaqPreview } from "@/components/home/FaqPreview";
import { Founder } from "@/components/home/Founder";
import { Hero } from "@/components/home/Hero";
import { Media } from "@/components/home/Media";
import { Problem } from "@/components/home/Problem";
import { Process } from "@/components/home/Process";
import { Proof } from "@/components/home/Proof";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TrustStrip } from "@/components/home/TrustStrip";
import { VisualStory } from "@/components/home/VisualStory";
import { WhyVti } from "@/components/home/WhyVti";
import { CallSheetSection } from "@/components/home/CallSheetSection";
import { WorkBehindTheName } from "@/components/home/WorkBehindTheName";
import { ContactSection } from "@/components/home/ContactSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Voice Talent International | Professional Commencement Name Readers",
  description:
    "Professional name readers and commencement specialists helping universities deliver accurate, polished, and memorable commencement ceremonies.",
  path: "/",
  ogTitle: "Every Name Matters. | Voice Talent International",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Problem />
      <WhyVti />
      <ServicesPreview />
      <Process />
      <WorkBehindTheName />
      <CallSheetSection />
      <Proof />
      <Founder />
      <VisualStory />
      <Media />
      <Clients />
      <FaqPreview />
      <ContactSection />
    </>
  );
}
