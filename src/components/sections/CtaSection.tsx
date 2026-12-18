import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CtaSection({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  tone = "lime",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
  tone?: "lime" | "navy";
}) {
  const lime = tone === "lime";
  const isExternal = (href: string) => /^(https?:\/\/|mailto:|tel:)/.test(href);

  const renderButton = (
    item: { label: string; href: string; external?: boolean },
    kind: "primary" | "secondary",
  ) => {
    const external = item.external ?? isExternal(item.href);
    const classes =
      kind === "primary"
        ? lime
          ? "bg-ink text-white shadow-[0_16px_36px_-16px_rgba(1,9,28,0.55)] hover:bg-ink-700"
          : "bg-lime text-ink shadow-[0_14px_34px_-14px_rgba(186,253,2,0.65)] hover:bg-lime-300"
        : lime
          ? "border border-ink/20 bg-transparent text-ink hover:border-ink/50 hover:bg-ink/[0.05]"
          : "border border-white/20 bg-transparent text-white hover:border-lime/50 hover:text-lime";

    const base = `group inline-flex h-[3.05rem] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 text-[0.92rem] font-semibold tracking-[-0.01em] transition-all duration-300 hover:-translate-y-0.5 ${classes}`;

    const content = (
      <>
        {item.label}
        {external ? (
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        ) : (
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        )}
      </>
    );

    if (external) {
      const opensNewTab = item.href.startsWith("http");
      return (
        <a
          href={item.href}
          className={base}
          {...(opensNewTab
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={item.href} className={base}>
        {content}
      </Link>
    );
  };

  return (
    <section
      className={`relative overflow-hidden ${lime ? "bg-lime text-ink" : "bg-ink text-white"}`}
    >
      {lime ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,#01091C_1px,transparent_1px),linear-gradient(to_bottom,#01091C_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border border-ink/[0.12]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 h-[280px] w-[280px] rounded-full border border-dashed border-ink/20 animate-spin-slow"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.09] blur-[100px] animate-glow-pulse"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border border-dashed border-white/[0.08] animate-spin-slow"
          />
        </>
      )}

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-6">
            {eyebrow && (
              <p
                className={`eyebrow mb-4 ${
                  lime ? "text-ink/70" : "text-lime"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    lime ? "bg-ink" : "bg-lime"
                  }`}
                />
                {eyebrow}
              </p>
            )}
            <h2
              className={`max-w-2xl font-display text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.4rem] lg:text-[2.75rem] ${
                lime ? "text-ink" : "text-white"
              }`}
            >
              {title}
            </h2>
            <p
              className={`mt-5 max-w-xl text-[0.98rem] leading-relaxed sm:text-[1.05rem] ${
                lime ? "text-ink/70" : "text-mist-400"
              }`}
            >
              {description}
            </p>
          </Reveal>

          <Reveal
            variant="right"
            delay={120}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-6 lg:flex-col lg:items-end xl:flex-row xl:justify-end"
          >
            {renderButton(primary, "primary")}
            {secondary && renderButton(secondary, "secondary")}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
