import type { ReactNode } from "react";

/**
 * Moldura de apoio para mockups: centraliza, limita a largura e adiciona
 * um brilho sutil na cor da marca. O mockup em si é passado como children.
 */
export function MediaFrame({
  children,
  className = "",
  maxWidth = "max-w-[600px]",
}: {
  children: ReactNode;
  className?: string;
  maxWidth?: string;
}) {
  return (
    <div className={`relative mx-auto w-full ${maxWidth} ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full bg-lime/[0.09] blur-3xl"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
