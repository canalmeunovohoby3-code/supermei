import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Percent,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { CtaSection } from "@/components/sections/CtaSection";
import { WindowMockup } from "@/components/media/WindowMockup";
import { MediaFrame } from "@/components/media/MediaFrame";
import { appHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Gestão Comercial",
  description:
    "Gerencie clientes, produtos, estoque, vendas e recebimentos em uma plataforma que simplifica a rotina comercial do seu negócio.",
};

const areas = [
  {
    number: "01",
    label: "Clientes",
    description: "Cadastro, consulta e histórico",
    href: "#clientes",
    icon: Users,
  },
  {
    number: "02",
    label: "Produtos e estoque",
    description: "Catálogo, preços e disponibilidade",
    href: "#produtos-estoque",
    icon: Boxes,
  },
  {
    number: "03",
    label: "Vendas e recebimentos",
    description: "Registro, pagamentos e comprovantes",
    href: "#vendas-recebimentos",
    icon: ShoppingBag,
  },
];

const profitParams = [
  { label: "Percentuais", description: "Defina os percentuais utilizados na estimativa." },
  { label: "Impostos", description: "Considere impostos no cálculo das retiradas." },
  { label: "Reservas", description: "Separe reservas antes de estimar a retirada." },
];

export default function GestaoComercialPage() {
  return (
    <>
      <PageHero
        mediaEffect="right"
        eyebrow="Gestão Comercial"
        title="Controle suas vendas e organize sua operação comercial."
        description="Gerencie clientes, produtos, estoque, vendas e recebimentos em uma plataforma que simplifica a rotina do seu negócio."
        chips={[
          "Clientes",
          "Produtos e estoque",
          "Vendas e recebimentos",
          "Estimativas de lucro",
        ]}
        actions={[
          { label: "Acessar SuperMei", href: appHref, arrow: true },
          { label: "Ver planos", href: "/planos", variant: "outline", arrow: true },
        ]}
        media={
          <div className="relative mx-auto max-w-[620px] pb-8 pt-4">
            <WindowMockup
              slotKey="commercialHero"
              label="SuperMei · Gestão comercial"
              priority
            />
            <div className="absolute -bottom-1 left-2 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime/12 text-lime ring-1 ring-lime/25">
                <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[0.8rem] font-semibold text-white">
                  Operação comercial
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-mist-400">
                  Clientes, produtos, vendas e recebimentos
                </span>
              </span>
            </div>
          </div>
        }
      />

      {/* Atalhos para as três áreas */}
      <section className="relative border-b border-ink/[0.06] bg-paper">
        <Container className="py-10 sm:py-12">
          <Reveal variant="clip">
            <p className="eyebrow text-mist-600">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-lime-600"
              />
              Três áreas da rotina comercial
            </p>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {areas.map((area, index) => (
              <Reveal key={area.href} variant="zoom" delay={index * 80}>
                <Link
                  href={area.href}
                  className="group flex h-full items-center gap-4 rounded-xl bg-white p-4 shadow-card ring-hairline-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:p-5"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-lime">
                    <area.icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-mist-500">
                      {area.number}
                    </span>
                    <span className="mt-0.5 block font-display text-[0.98rem] font-semibold tracking-[-0.02em] text-ink">
                      {area.label}
                    </span>
                    <span className="mt-0.5 block text-[0.78rem] text-mist-600">
                      {area.description}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-mist-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Clientes */}
      <FeatureSplit
        id="clientes"
        textEffect="blur"
        mediaEffect="right"
        eyebrow="Clientes"
        title="Conheça seus clientes e acompanhe cada relação."
        description="Tenha um cadastro organizado, encontre clientes rapidamente e consulte o histórico de vendas e as informações de recebimentos pendentes."
        bullets={[
          "Cadastro e consulta",
          "Pesquisa por nome, CPF ou telefone",
          "Clientes ativos",
          "Clientes com pendências",
          "Histórico de vendas",
          "Informações de recebimentos pendentes",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="commercialClients"
              label="SuperMei · Clientes"
              aspectClass="aspect-[16/10]"
            />
          </MediaFrame>
        }
      />

      {/* Produtos e estoque */}
      <FeatureSplit
        id="produtos-estoque"
        tone="dark"
        reverse
        textEffect="right"
        mediaEffect="zoom"
        eyebrow="Produtos e estoque"
        title="Tenha controle do que você vende e do que está disponível."
        description="Cadastre produtos com fotografias, preço de venda e custo, acompanhe a quantidade disponível e registre entradas e reposições de mercadorias."
        bullets={[
          "Cadastro de produtos",
          "Fotografias",
          "Quantidade disponível",
          "Preço de venda",
          "Custo do produto",
          "Entrada e reposição de mercadorias",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="commercialProducts"
              label="SuperMei · Produtos e estoque"
            />
          </MediaFrame>
        }
      />

      {/* Vendas e recebimentos */}
      <FeatureSplit
        id="vendas-recebimentos"
        tone="paper"
        textEffect="clip"
        mediaEffect="flip"
        eyebrow="Vendas e recebimentos"
        title="Registre vendas e acompanhe cada recebimento."
        description="Selecione produtos e quantidades, identifique o comprador, escolha a forma de pagamento e acompanhe valores recebidos, pendentes e o histórico completo."
        bullets={[
          "Registro de vendas",
          "Seleção de produtos e quantidades",
          "Identificação do comprador",
          "Formas de pagamento",
          "Parcelamentos",
          "Valores recebidos e pendentes",
          "Histórico",
          "Comprovantes",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="commercialSales"
              label="SuperMei · Vendas e recebimentos"
            />
          </MediaFrame>
        }
      />

      {/* Estimativas de lucro e retiradas */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-ink-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45 [mask-image:radial-gradient(ellipse_at_25%_50%,black,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/4 h-[480px] w-[480px] rounded-full bg-lime/[0.07] blur-[120px]"
        />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <Reveal variant="left" delay={120} className="order-2 lg:order-1 lg:col-span-6">
              <MediaFrame maxWidth="max-w-[560px]">
                <WindowMockup
                  slotKey="commercialProfit"
                  label="SuperMei · Lucro e retiradas"
                  aspectClass="aspect-[4/3]"
                />
              </MediaFrame>
            </Reveal>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <SectionHeading
                tone="dark"
                variant="right"
                eyebrow="Lucro e retiradas"
                title="Planeje suas retiradas com mais segurança."
                description="Utilize as estimativas de lucro e retiradas do SuperMei para visualizar cenários com percentuais, impostos e reservas configuráveis."
              />

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {profitParams.map((param, index) => (
                  <Reveal
                    key={param.label}
                    variant="tilt"
                    delay={100 + index * 70}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lime/12 text-lime ring-1 ring-lime/20">
                      <Percent aria-hidden="true" className="size-3.5" strokeWidth={2} />
                    </span>
                    <p className="mt-3.5 font-display text-[0.9rem] font-semibold text-white">
                      {param.label}
                    </p>
                    <p className="mt-1 text-[0.76rem] leading-relaxed text-mist-400">
                      {param.description}
                    </p>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="up" delay={220} className="mt-6 flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-mist-500">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-lime"
                  strokeWidth={1.8}
                />
                Os valores apresentados são estimativas calculadas a partir dos
                parâmetros definidos por você.
              </Reveal>

              <Reveal variant="up" delay={260} className="mt-7">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.82rem] text-mist-300">
                  <span className="inline-flex items-center gap-2">
                    <Receipt aria-hidden="true" className="size-4 text-lime" />
                    Vendas e recebimentos integrados
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag aria-hidden="true" className="size-4 text-lime" />
                    Rotina comercial organizada
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <CtaSection
        tone="navy"
        eyebrow="Gestão Comercial"
        title="Organize sua operação comercial em uma única plataforma."
        description="Clientes, produtos, estoque, vendas e recebimentos reunidos para você acompanhar a rotina do seu negócio com mais clareza."
        primary={{ label: "Acessar SuperMei", href: appHref }}
        secondary={{ label: "Falar com a equipe", href: "/contato" }}
      />
    </>
  );
}
