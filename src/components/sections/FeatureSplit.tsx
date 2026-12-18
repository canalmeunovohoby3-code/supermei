import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckList } from "@/components/ui/CheckList";
import { Reveal, type RevealVariant } from "@/components/ui/Reveal";

/**
 * Bloco de destaque reutilizável das páginas internas:
 * texto + lista de recursos de um lado, mockup/print do outro.
 */
export function FeatureSplit({
  id,
  tone = "light",
  eyebrow,
  title,
  description,
  bullets,
  columns = 1,
  media,
  mediaClassName = "",
  reverse = false,
  textEffect = "up",
  mediaEffect = "zoom",
  children,
}: {
  id?: string;
  tone?: "light" | "dark" | "paper";
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  bullets?: string[];
  columns?: 1 | 2;
  media: ReactNode;
  mediaClassName?: string;
  reverse?: boolean;
  /** Efeito de entrada do texto. */
  textEffect?: RevealVariant;
  /** Efeito de entrada do mockup. */
  mediaEffect?: RevealVariant;
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  const paper = tone === "paper";

  return (
    <section
      id={id}
      className={`relative scroll-mt-24 overflow-hidden ${
        dark ? "bg-ink" : paper ? "bg-paper" : "bg-white"
      }`}
    >
      {dark && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_35%_40%,black,transparent_72%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full bg-lime/[0.07] blur-[120px]"
          />
        </>
      )}
      {paper && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
        />
      )}

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            className={`lg:col-span-5 ${reverse ? "order-1 lg:order-2" : ""}`}
          >
            <SectionHeading
              tone={dark ? "dark" : "light"}
              eyebrow={eyebrow}
              title={title}
              description={description}
              variant={textEffect}
            />

            {bullets && bullets.length > 0 && (
              <Reveal
                variant={textEffect}
                delay={110}
                className="mt-7"
              >
                <CheckList
                  items={bullets}
                  tone={dark ? "dark" : "light"}
                  columns={columns}
                />
              </Reveal>
            )}

            {children}
          </div>

          <Reveal
            variant={mediaEffect}
            delay={140}
            className={`${reverse ? "order-2 lg:order-1" : ""} lg:col-span-7 ${mediaClassName}`}
          >
            {media}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
