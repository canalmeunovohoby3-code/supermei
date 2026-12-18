import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileText,
  Handshake,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { plansConfig, type Plan } from "@/config/plans";
import { appHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Planos",
  description:
    "Conheça as modalidades do SuperMei. A estrutura de planos, valores e condições comerciais será apresentada nesta página.",
};

const platformAreas = [
  {
    label: "Gestão Financeira",
    description: "Receitas, despesas, fluxo de caixa e indicadores.",
    href: "/gestao-financeira",
    icon: Wallet,
  },
  {
    label: "Gestão Comercial",
    description: "Clientes, produtos, estoque, vendas e recebimentos.",
    href: "/gestao-comercial",
    icon: ShoppingBag,
  },
  {
    label: "SuperMei Pro",
    description: "Vendedores, links de acesso e acompanhamento da equipe.",
    href: "/supermei-pro",
    icon: Users,
  },
  {
    label: "Clube de Fornecedores",
    description: "Fornecedores, produtos, equipamentos e ofertas.",
    href: "/clube-de-fornecedores",
    icon: Handshake,
  },
];

const skeletonWidths = ["w-11/12", "w-9/12", "w-10/12", "w-7/12", "w-8/12"];

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl p-7 sm:p-8 ${
        plan.highlight
          ? "bg-ink text-white shadow-device ring-1 ring-lime/35"
          : "bg-white shadow-card ring-hairline-light"
      }`}
    >
      {plan.highlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/[0.12] blur-3xl"
        />
      )}
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`font-display text-[1.25rem] font-semibold tracking-[-0.02em] ${
              plan.highlight ? "text-white" : "text-ink"
            }`}
          >
            {plan.name}
          </h3>
          {plan.badge && (
            <span className="inline-flex shrink-0 items-center rounded-full bg-lime px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink">
              {plan.badge}
            </span>
          )}
        </div>
        <p
          className={`mt-2 text-[0.86rem] leading-relaxed ${
            plan.highlight ? "text-mist-400" : "text-mist-600"
          }`}
        >
          {plan.description}
        </p>

        <div className="mt-6 flex items-end gap-1.5">
          <span
            className={`font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] ${
              plan.highlight ? "text-white" : "text-ink"
            }`}
          >
            {plan.price}
          </span>
          {plan.period && (
            <span
              className={`pb-0.5 text-[0.8rem] ${
                plan.highlight ? "text-mist-400" : "text-mist-600"
              }`}
            >
              {plan.period}
            </span>
          )}
        </div>

        <div
          className={`my-6 h-px ${
            plan.highlight ? "bg-white/10" : "bg-ink/[0.08]"
          }`}
        />

        <ul className="space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 inline-flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center rounded-full ${
                  plan.highlight ? "bg-lime/15 text-lime" : "bg-lime text-ink"
                }`}
              >
                <Check aria-hidden="true" className="size-3" strokeWidth={2.6} />
              </span>
              <span
                className={`text-[0.87rem] leading-relaxed ${
                  plan.highlight ? "text-mist-200" : "text-ink/80"
                }`}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto pt-8">
        <Button
          href={plan.ctaHref}
          variant={plan.highlight ? "primary" : "outlineLight"}
          size="lg"
          arrow
          className="w-full"
        >
          {plan.ctaLabel}
        </Button>
      </div>
    </article>
  );
}

function PlanPlaceholderCard({
  index,
  highlight,
}: {
  index: number;
  highlight: boolean;
}) {
  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-7 sm:p-8 ${
        highlight
          ? "bg-ink text-white shadow-device ring-1 ring-lime/35"
          : "bg-white shadow-card ring-hairline-light"
      }`}
    >
      {highlight && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/[0.13] blur-3xl"
          />
        </>
      )}

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className={`text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${
                highlight ? "text-lime" : "text-mist-500"
              }`}
            >
              Espaço reservado
            </p>
            <h3
              className={`mt-2 font-display text-[1.3rem] font-semibold tracking-[-0.02em] ${
                highlight ? "text-white" : "text-ink"
              }`}
            >
              Plano 0{index + 1}
            </h3>
          </div>
          {highlight && (
            <span className="inline-flex shrink-0 items-center rounded-full bg-lime px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink">
              Destaque
            </span>
          )}
        </div>

        <p
          className={`mt-2.5 text-[0.86rem] leading-relaxed ${
            highlight ? "text-mist-400" : "text-mist-600"
          }`}
        >
          Nome, descrição e posicionamento da modalidade serão definidos aqui.
        </p>

        <div className="mt-6">
          <p
            className={`text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${
              highlight ? "text-mist-500" : "text-mist-500"
            }`}
          >
            Valor
          </p>
          <div className="mt-1.5 flex items-end gap-2">
            <span
              className={`font-display text-[2.1rem] font-semibold leading-none tracking-[-0.03em] ${
                highlight ? "text-white/90" : "text-ink/85"
              }`}
            >
              R$ —
            </span>
            <span
              className={`pb-1 text-[0.78rem] ${
                highlight ? "text-mist-400" : "text-mist-600"
              }`}
            >
              período a definir
            </span>
          </div>
        </div>

        <div
          className={`my-6 h-px ${
            highlight ? "bg-white/10" : "bg-ink/[0.08]"
          }`}
        />

        <ul className="space-y-3.5" aria-label="Recursos do plano (a definir)">
          {skeletonWidths.map((width, rowIndex) => (
            <li key={rowIndex} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`inline-flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center rounded-full ${
                  highlight
                    ? "bg-lime/15 text-lime"
                    : "bg-paper-200 text-mist-500"
                }`}
              >
                <Check aria-hidden="true" className="size-3" strokeWidth={2.6} />
              </span>
              <span
                aria-hidden="true"
                className={`h-2.5 rounded-full ${width} ${
                  highlight ? "bg-white/10" : "bg-ink/[0.07]"
                }`}
              />
              <span className="sr-only">Recurso a definir</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto pt-8">
        <Button
          href="/contato"
          variant={highlight ? "primary" : "outlineLight"}
          size="lg"
          arrow
          className="w-full"
        >
          Falar com a equipe
        </Button>
      </div>
    </article>
  );
}

export default function PlanosPage() {
  const { plans, placeholderCount, placeholderHighlights, note } = plansConfig;
  const isPlaceholder = plans.length === 0;
  const count = isPlaceholder ? placeholderCount : plans.length;

  const gridClass =
    count === 1
      ? "mx-auto max-w-md"
      : count === 2
        ? "mx-auto max-w-3xl sm:grid-cols-2"
        : count === 4
          ? "sm:grid-cols-2 lg:grid-cols-4"
          : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <PageHero
        textEffect="blur"
        eyebrow="Planos"
        title={plansConfig.heroTitle}
        description={plansConfig.heroDescription}
        actions={[
          { label: "Falar com a equipe", href: "/contato", arrow: true },
          {
            label: "Conhecer a plataforma",
            href: "/#plataforma",
            variant: "outline",
            arrow: true,
          },
        ]}
      />

      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-light opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
        />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <Reveal variant="clip">
            <div className="mx-auto max-w-3xl rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-card sm:flex sm:items-start sm:gap-4 sm:p-6">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-100 text-ink-600 ring-hairline-light">
                <FileText aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.8} />
              </span>
              <div className="mt-3 sm:mt-0">
                <p className="font-display text-[0.92rem] font-semibold tracking-[-0.01em] text-ink">
                  Estrutura em definição
                </p>
                <p className="mt-1 text-[0.84rem] leading-relaxed text-mist-600">
                  {note}
                </p>
              </div>
            </div>
          </Reveal>

          <div className={`mt-10 grid items-stretch gap-5 ${gridClass}`}>
            {isPlaceholder
              ? Array.from({ length: placeholderCount }).map((_, index) => (
                  <Reveal key={index} variant="flip" delay={index * 90} className="h-full">
                    <PlanPlaceholderCard
                      index={index}
                      highlight={Boolean(placeholderHighlights[index])}
                    />
                  </Reveal>
                ))
              : plans.map((plan, index) => (
                  <Reveal key={plan.name} variant="flip" delay={index * 90} className="h-full">
                    <PlanCard plan={plan} />
                  </Reveal>
                ))}
          </div>
        </Container>
      </section>

      {/* O que você encontra no SuperMei */}
      <section className="relative overflow-hidden bg-white">
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="light"
                variant="left"
                eyebrow="A plataforma"
                title="O que você encontra no SuperMei."
                description="Uma plataforma completa para organizar as áreas financeira e comercial do seu negócio, com recursos para a sua equipe e conexões com fornecedores."
              />
              <Reveal delay={140} className="mt-6 rounded-xl border border-ink/[0.08] bg-paper-50 px-4 py-3.5 text-[0.8rem] leading-relaxed text-mist-600">
                A disponibilidade de cada recurso por plano será informada na
                configuração comercial das modalidades.
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {platformAreas.map((area, index) => (
                  <Reveal
                    key={area.href}
                    variant={index % 2 === 0 ? "left" : "right"}
                    delay={index * 80}
                    as="li"
                  >
                    <Link
                      href={area.href}
                      className="group flex h-full items-start gap-4 border-t border-ink/[0.08] py-5 transition-colors"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-100 text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-lime">
                        <area.icon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.85} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 font-display text-[1rem] font-semibold tracking-[-0.015em] text-ink">
                          {area.label}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 -translate-x-1 text-mist-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-ink group-hover:opacity-100"
                          />
                        </span>
                        <span className="mt-1 block text-[0.84rem] leading-relaxed text-mist-600">
                          {area.description}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CtaSection
        tone="navy"
        eyebrow="Planos"
        title="Quer entender qual modalidade faz sentido para o seu negócio?"
        description="Fale com a nossa equipe para conhecer as condições comerciais atuais e tirar suas dúvidas sobre as modalidades do SuperMei."
        primary={{ label: "Falar com a equipe", href: "/contato" }}
        secondary={{ label: "Acessar SuperMei", href: appHref }}
      />
    </>
  );
}
