import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "outlineLight";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-lime text-ink shadow-[0_12px_32px_-14px_rgba(186,253,2,0.7)] hover:bg-lime-300 hover:shadow-[0_16px_40px_-14px_rgba(186,253,2,0.85)] hover:-translate-y-0.5",
  dark: "bg-ink text-white shadow-[0_14px_34px_-16px_rgba(1,9,28,0.65)] hover:bg-ink-700 hover:-translate-y-0.5",
  outline:
    "border border-white/15 bg-white/[0.04] text-white hover:border-lime/50 hover:bg-white/[0.07] hover:text-lime",
  outlineLight:
    "border border-ink/15 bg-white text-ink hover:border-ink/35 hover:bg-paper-50 hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8rem] rounded-[0.65rem]",
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-[3.1rem] px-6 text-[0.95rem] rounded-xl",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  external,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  external?: boolean;
  className?: string;
}) {
  const isExternal =
    external ?? (href ? /^(https?:\/\/|mailto:|tel:)/.test(href) : false);

  const classes = [
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-semibold tracking-[-0.01em] transition-all duration-300",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(" ");

  const content = (
    <>
      <span>{children}</span>
      {arrow &&
        (isExternal ? (
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        ) : (
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        ))}
    </>
  );

  if (href) {
    if (isExternal) {
      const opensNewTab = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}
