import { TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckList } from "@/components/ui/CheckList";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LaptopMockup } from "@/components/media/LaptopMockup";

const financeFeatures = [
  "Receitas e despesas",
  "Fluxo de caixa",
  "Contas a pagar e receber",
  "Histórico financeiro",
  "Gráficos e indicadores",
  "Relatórios e exportações",
];

export function FinanceHighlight() {
  return (
    <section
      id="gestao-financeira"
      className="relative scroll-mt-24 overflow-hidden bg-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[520px] w-[520px] rounded-full bg-lime/[0.07] blur-[120px] animate-drift"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="dark"
              variant="left"
              eyebrow="Gestão financeira"
              title="Entenda seu dinheiro. Tenha controle das suas decisões."
              description="Acompanhe receitas, despesas, valores pendentes e saldo das suas contas. Tenha uma visão mais clara da saúde financeira do seu negócio."
            />

            <Reveal variant="blur" delay={100} className="mt-8">
              <CheckList
                items={financeFeatures}
                tone="dark"
                columns={2}
              />
            </Reveal>

            <Reveal variant="left" delay={180} className="mt-9">
              <Button href="/#gestao-financeira" variant="outline" size="lg" arrow>
                Conhecer gestão financeira
              </Button>
            </Reveal>
          </div>

          <Reveal variant="flip" delay={160} className="lg:col-span-7">
            <div className="relative mx-auto max-w-[680px] px-1 pb-8 pt-2 sm:px-4">
              <LaptopMockup slotKey="homeFinance" />
              <div className="absolute -bottom-1 left-0 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime/12 text-lime ring-1 ring-lime/25">
                  <TrendingUp aria-hidden="true" className="size-4" strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-[0.8rem] font-semibold text-white">
                    Visão consolidada
                  </span>
                  <span className="mt-0.5 block text-[0.68rem] text-mist-400">
                    Receitas, despesas e saldo em contas
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
