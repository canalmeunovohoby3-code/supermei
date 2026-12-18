import type { Metadata } from "next";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CircleDollarSign,
  Clock,
  DatabaseBackup,
  Landmark,
  Layers,
  Receipt,
  Repeat,
  Target,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { CtaSection } from "@/components/sections/CtaSection";
import { LaptopMockup } from "@/components/media/LaptopMockup";
import { WindowMockup } from "@/components/media/WindowMockup";
import { MediaFrame } from "@/components/media/MediaFrame";
import { appHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Gestão Financeira",
  description:
    "Organize suas movimentações, acompanhe receitas, despesas, fluxo de caixa, histórico financeiro e indicadores do seu negócio com o SuperMei.",
};

const panelItems = [
  {
    title: "Receitas",
    description: "Acompanhe tudo o que entra no seu negócio.",
    icon: ArrowUpRight,
  },
  {
    title: "Despesas",
    description: "Veja com clareza para onde o dinheiro vai.",
    icon: ArrowDownLeft,
  },
  {
    title: "Valores pendentes",
    description: "Saiba o que ainda está em aberto.",
    icon: Clock,
  },
  {
    title: "Saldo em contas",
    description: "Tenha uma visão consolidada das suas contas.",
    icon: Landmark,
  },
];

const additionalResources = [
  {
    title: "Gerenciamento de contas",
    description: "Organize as contas utilizadas nas suas movimentações.",
    icon: Landmark,
  },
  {
    title: "Plano de contas",
    description: "Estruture categorias para classificar receitas e despesas.",
    icon: Layers,
  },
  {
    title: "Lançamentos recorrentes",
    description: "Padronize movimentações que se repetem na sua rotina.",
    icon: Repeat,
  },
  {
    title: "Contas a pagar",
    description: "Acompanhe os compromissos financeiros do negócio.",
    icon: Receipt,
  },
  {
    title: "Contas a receber",
    description: "Controle valores que ainda serão recebidos.",
    icon: CircleDollarSign,
  },
  {
    title: "Metas financeiras",
    description: "Defina objetivos para acompanhar seus resultados.",
    icon: Target,
  },
  {
    title: "Backup e restauração",
    description: "Preserve e recupere as informações do seu negócio.",
    icon: DatabaseBackup,
  },
];

export default function GestaoFinanceiraPage() {
  return (
    <>
      <PageHero
        eyebrow="Gestão Financeira"
        title="Tenha uma visão completa da saúde financeira do seu negócio."
        description="Organize suas movimentações, acompanhe seus resultados e tenha informações para tomar decisões melhores."
        mediaEffect="zoom"
        chips={[
          "Receitas e despesas",
          "Fluxo de caixa",
          "Indicadores",
          "Relatórios",
        ]}
        actions={[
          { label: "Acessar SuperMei", href: appHref, arrow: true },
          { label: "Ver planos", href: "/planos", variant: "outline", arrow: true },
        ]}
        media={
          <div className="relative mx-auto max-w-[620px] pb-8 pt-4">
            <LaptopMockup slotKey="financeHero" priority />
            <div className="absolute -bottom-1 left-2 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime/12 text-lime ring-1 ring-lime/25">
                <Landmark aria-hidden="true" className="size-4" strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[0.8rem] font-semibold text-white">
                  Painel financeiro
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-mist-400">
                  Receitas, despesas, pendências e saldo
                </span>
              </span>
            </div>
          </div>
        }
      />

      {/* Painel financeiro — visão geral */}
      <section className="relative border-b border-ink/[0.06] bg-white">
        <Container className="py-10 sm:py-12">
          <Reveal variant="left">
            <p className="eyebrow text-mist-600">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-lime-600"
              />
              Painel financeiro
            </p>
          </Reveal>
          <div className="mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
            {panelItems.map((item, index) => (
              <Reveal
                key={item.title}
                variant="zoom"
                delay={index * 70}
                className={`flex items-start gap-3.5 ${
                  index > 0 ? "lg:border-l lg:border-ink/[0.08] lg:pl-6" : "lg:pl-0"
                }`}
              >
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper-100 text-ink ring-hairline-light">
                  <item.icon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.9} />
                </span>
                <div>
                  <p className="font-display text-[0.98rem] font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-mist-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FeatureSplit
        textEffect="left"
        mediaEffect="zoom"
        eyebrow="Receitas e despesas"
        title="Registre cada movimentação com clareza."
        description="Cadastre receitas e despesas, registre recebimentos e pagamentos e mantenha o controle do que já foi resolvido e do que ainda está pendente."
        bullets={[
          "Cadastro de movimentações",
          "Registro de recebimentos e pagamentos",
          "Controle de pendências",
          "Pesquisa e filtros",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="financeTransactions"
              label="SuperMei · Receitas e despesas"
              aspectClass="aspect-[4/3]"
            />
          </MediaFrame>
        }
      />

      <FeatureSplit
        tone="dark"
        reverse
        textEffect="right"
        mediaEffect="flip"
        eyebrow="Fluxo de caixa"
        title="Acompanhe o que entra, o que sai e o resultado do período."
        description="Visualize as entradas e saídas do seu negócio e entenda o resultado de cada período para planejar os próximos passos com mais segurança."
        bullets={["Entradas", "Saídas", "Resultado por período"]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="financeCashflow"
              label="SuperMei · Fluxo de caixa"
              aspectClass="aspect-[4/3]"
            />
          </MediaFrame>
        }
      />

      <FeatureSplit
        textEffect="blur"
        mediaEffect="clip"
        eyebrow="Histórico financeiro"
        title="Encontre qualquer movimentação quando precisar."
        description="Consulte o histórico financeiro do seu negócio e refine a busca por descrição, categoria, conta ou tipo de movimentação."
        bullets={[
          "Pesquisa por descrição",
          "Categorias",
          "Contas",
          "Filtros de movimentação",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="financeHistory"
              label="SuperMei · Histórico financeiro"
              aspectClass="aspect-[4/3]"
            />
          </MediaFrame>
        }
      />

      <FeatureSplit
        tone="paper"
        reverse
        textEffect="right"
        mediaEffect="tilt"
        eyebrow="Indicadores e relatórios"
        title="Informações que ajudam você a decidir melhor."
        description="Acompanhe indicadores da saúde financeira do negócio, compare entradas e saídas e identifique as categorias com maiores despesas. Imprima relatórios ou exporte os dados quando precisar."
        bullets={[
          "Saúde financeira",
          "Margem líquida",
          "Comparação entre entradas e saídas",
          "Categorias com maiores despesas",
          "Impressão e PDF",
          "Exportação de planilhas",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="financeReports"
              label="SuperMei · Indicadores e relatórios"
              aspectClass="aspect-[4/3]"
            />
          </MediaFrame>
        }
      />

      {/* Recursos adicionais */}
      <section className="relative overflow-hidden border-y border-white/[0.06] bg-ink-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-lime/[0.07] blur-[110px]"
        />
        <Container className="relative py-16 sm:py-24">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Reveal variant="clip">
                <p className="eyebrow mb-4 text-lime">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
                  />
                  Recursos adicionais
                </p>
                <h2 className="font-display text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.4rem] lg:text-[2.7rem]">
                  Mais estrutura para a rotina financeira.
                </h2>
                <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-mist-400">
                  Recursos que complementam o dia a dia financeiro do seu
                  negócio, do planejamento à organização das informações.
                </p>
              </Reveal>
            </div>
            <Reveal variant="tilt" delay={120} className="shrink-0">
              <Button href="/contato" variant="outline" size="lg" arrow>
                Falar com a equipe
              </Button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {additionalResources.map((resource, index) => (
              <Reveal
                key={resource.title}
                variant={index % 2 === 0 ? "left" : "right"}
                delay={(index % 2) * 80}
                className="group border-t border-white/[0.08] py-5"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-lime ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-lime group-hover:text-ink group-hover:ring-lime">
                    <resource.icon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1rem] font-semibold tracking-[-0.015em] text-white">
                      {resource.title}
                    </h3>
                    <p className="mt-1 text-[0.84rem] leading-relaxed text-mist-400">
                      {resource.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        tone="navy"
        eyebrow="Gestão Financeira"
        title="Tenha clareza sobre o dinheiro do seu negócio."
        description="Organize suas movimentações, acompanhe seus resultados e reúna as informações financeiras do seu negócio em uma única plataforma."
        primary={{ label: "Acessar SuperMei", href: appHref }}
        secondary={{ label: "Conhecer os planos", href: "/planos" }}
      />
    </>
  );
}
