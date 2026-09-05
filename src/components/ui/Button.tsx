import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "on-dark";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-paper hover:bg-orange-bright shadow-[0_16px_32px_-18px_rgba(196,92,20,0.8)]",
  secondary:
    "border border-navy/15 bg-transparent text-navy hover:border-navy/40 hover:bg-navy/[0.03]",
  ghost: "text-navy hover:text-orange",
  "on-dark":
    "border border-white/25 bg-transparent text-paper hover:border-white hover:bg-white/8",
};

type Common = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  onClick?: () => void;
};

type ButtonAsLink = Common & {
  href: string;
  type?: never;
};

type ButtonAsButton = Common & {
  href?: never;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonAsLink | ButtonAsButton) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-[0.8rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-200",
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      disabled={buttonProps.disabled}
      onClick={buttonProps.onClick}
      className={cn(classes, "disabled:cursor-not-allowed disabled:opacity-60")}
    >
      {children}
    </button>
  );
}
