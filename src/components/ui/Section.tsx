import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  width?: "default" | "narrow" | "wide";
  tone?: "ivory" | "paper" | "navy" | "navy-deep";
};

const tones = {
  ivory: "bg-ivory text-ink",
  paper: "bg-paper text-ink",
  navy: "bg-navy text-paper",
  "navy-deep": "bg-navy-deep text-paper",
};

export function Section({
  children,
  className,
  containerClassName,
  id,
  width = "default",
  tone = "ivory",
}: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", tones[tone], className)}>
      <Container width={width} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
