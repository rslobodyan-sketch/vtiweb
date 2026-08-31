import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  onNavigate?: () => void;
  priority?: boolean;
};

export function Logo({
  tone = "dark",
  className,
  onNavigate,
  priority = false,
}: LogoProps) {
  const light = tone === "light";

  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={cn("flex items-center gap-3", className)}
      aria-label="Voice Talent International home"
    >
      <Image
        src={light ? "/images/logo-white.png" : "/images/logo-navy.png"}
        alt=""
        width={44}
        height={62}
        className="h-11 w-auto"
        priority={priority}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] tracking-[-0.03em]",
            light ? "text-paper" : "text-navy",
          )}
        >
          Voice Talent
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-semibold tracking-[0.22em] uppercase",
            light ? "text-orange-soft" : "text-orange",
          )}
        >
          International
        </span>
      </span>
    </Link>
  );
}
