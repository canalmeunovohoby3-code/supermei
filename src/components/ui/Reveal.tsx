"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type RevealVariant =
  | "up"
  | "left"
  | "right"
  | "zoom"
  | "blur"
  | "flip"
  | "clip"
  | "tilt";

/**
 * Animação de entrada ao rolar a página.
 * Cada seção usa uma variante diferente:
 * - up: sobe suavemente
 * - left / right: desliza pelas laterais
 * - zoom: cresce a partir do centro
 * - blur: sai do desfoque
 * - flip: inclinação 3D
 * - clip: revelação tipo cortina
 * - tilt: inclina e endireita
 * Respeita `prefers-reduced-motion` via CSS global.
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
  threshold = 0.08,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "header" | "span";
  threshold?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  const isClip = variant === "clip";

  return (
    <Tag
      ref={ref as never}
      style={style}
      data-variant={variant}
      data-reveal-state={visible ? "visible" : "hidden"}
      className={`${isClip ? "reveal-clip" : "reveal"} ${visible ? "is-visible" : ""} ${className}`}
    >
      {isClip ? (
        <div
          className={`reveal-clip-inner h-full ${visible ? "is-visible" : ""}`}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </Tag>
  );
}
