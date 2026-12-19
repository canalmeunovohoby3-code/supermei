import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal, type RevealVariant } from "@/components/ui/Reveal";

type HeroAction = {
  label: string;
  href: string;
  variant?: "primary" | "outline";
  arrow?: boolean;
  external?: boolean;
};

/**
 * Hero institucional reutilizável para as páginas internas.
 * Composição: texto à esquerda e área visual (mockup) à direita.
 */
export function PageHero({
  id,
  eyebrow,
  title,
  description,
  actions = [],
  chips = [],
  accent = "lime",
  media,
  mediaClassName = "",
  textEffect = "left",
  mediaEffect = "zoom",
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  actions?: HeroAction[];
  chips?: string[];
  accent?: "lime" | "mist";
  media?: ReactNode;
  mediaClassName?: string;
  /** Efeito de entrada do bloco de texto. */
  textEffect?: RevealVariant;
  /** Efeito de entrada do mockup. */
  mediaEffect?: RevealVariant;
}) {
  return (
    <section
      id={id}
      className="relative scroll-mt-24 overflow-hidden bg-ink"
    >
      {/* fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-40 right-[-8%] h-[520px] w-[520px] rounded-full blur-[120px] ${
          accent === "lime" ? "bg-lime/[0.09]" : "bg-mist/[0.10]"
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[420px] w-[420px] rounded-full bg-ink-600/40 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent"
      />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div
          className={
            media
              ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
              : ""
          }
        >
          <Reveal
            variant={textEffect}
            className={media ? "lg:col-span-6" : "mx-auto max-w-3xl text-center"}
          >
            <p
              className={`eyebrow mb-5 ${media ? "" : "justify-center"} ${
                accent === "lime" ? "text-lime" : "text-mist-300"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  accent === "lime" ? "bg-lime" : "bg-mist-300"
                }`}
              />
              {eyebrow}
            </p>
            <h1 className="font-display text-[2.1rem] font-semibold leading-[1.07] tracking-[-0.035em] text-white sm:text-[2.7rem] lg:text-[3.1rem]">
              {title}
            </h1>
            <p
              className={`mt-6 text-[1rem] leading-relaxed text-mist-400 sm:text-[1.06rem] ${
                media ? "max-w-xl" : "mx-auto max-w-2xl"
              }`}
            >
              {description}
            </p>

            {chips.length > 0 && (
              <ul
                className={`mt-7 flex flex-wrap gap-2 ${
                  media ? "" : "justify-center"
                }`}
              >
                {chips.map((chip) => (
                  <li
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.74rem] font-medium text-mist-200"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-lime"
                    />
                    {chip}
                  </li>
                ))}
              </ul>
            )}

            {actions.length > 0 && (
              <div
                className={`mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
                  media ? "" : "justify-center"
                }`}
              >
                {actions.map((action) => (
                  <Button
                    key={action.label}
                    href={action.href}
                    variant={action.variant ?? "primary"}
                    size="lg"
                    arrow={action.arrow}
                    external={action.external}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
          </Reveal>

          {media && (
            <Reveal
              variant={mediaEffect}
              delay={140}
              className={`relative ${mediaClassName || "lg:col-span-6"}`}
            >
              {media}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
