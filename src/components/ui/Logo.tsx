import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Marca SUPERMEI.
 * - Enquanto `siteConfig.logoSrc` estiver vazio, exibe a representação
 *   tipográfica provisória (sem símbolos inventados).
 * - Ao preencher `siteConfig.logoSrc` com o arquivo oficial
 *   (ex.: "/images/brand/logo.svg"), a imagem é usada automaticamente.
 */
export function Logo({
  tone = "light",
  size = "default",
  className = "",
  href = "/",
}: {
  tone?: "light" | "dark";
  /** "lg" destaca a logo no cabeçalho. */
  size?: "default" | "lg";
  className?: string;
  href?: string;
}) {
  if (siteConfig.logoSrc) {
    return (
      <Link
        href={href}
        aria-label={`${siteConfig.name} — página inicial`}
        className={`inline-flex shrink-0 items-center ${className}`}
      >
        <Image
          src={siteConfig.logoSrc}
          alt={siteConfig.logoAlt}
          width={siteConfig.logoWidth}
          height={siteConfig.logoHeight}
          priority
          className={
            size === "lg"
              ? "h-12 w-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)] sm:h-14"
              : "h-10 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:h-11"
          }
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} — página inicial`}
      className={`inline-flex shrink-0 items-center font-display text-[1.3rem] font-bold leading-none tracking-[-0.045em] ${className}`}
    >
      <span className={tone === "light" ? "text-white" : "text-ink"}>SUPER</span>
      <span className={tone === "light" ? "text-lime" : "text-ink-600"}>MEI</span>
    </Link>
  );
}
