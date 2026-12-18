import type { ReactNode } from "react";
import { Reveal, type RevealVariant } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  variant = "up",
  delay = 0,
  className = "",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** tone "dark" = texto claro sobre fundo escuro; "light" = texto escuro sobre fundo claro */
  tone?: "dark" | "light";
  align?: "left" | "center";
  /** Efeito de entrada do título. */
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  children?: ReactNode;
}) {
  const isDark = tone === "dark";

  return (
    <Reveal
      variant={variant}
      delay={delay}
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow mb-4 ${isDark ? "text-lime" : "text-ink-600"}`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 rounded-full ${isDark ? "bg-lime" : "bg-lime-600"}`}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.4rem] lg:text-[2.85rem] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[0.98rem] leading-relaxed sm:text-[1.05rem] ${
            isDark ? "text-mist-400" : "text-mist-600"
          }`}
        >
          {description}
        </p>
      )}
      {children}
    </Reveal>
  );
}
