import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckList } from "@/components/ui/CheckList";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WindowMockup } from "@/components/media/WindowMockup";

const proFeatures = [
  "Cadastro de vendedores",
  "Links individuais de acesso",
  "Gerenciamento da equipe",
  "Consulta ao estoque de cada vendedor",
  "Acompanhamento das vendas",
  "Controle de recebimentos",
  "Acesso de sócios para acompanhamento das informações",
];

export function ProSection() {
  return (
    <section
      id="supermei-pro"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/[0.06] bg-ink-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_45%,rgba(186,253,2,0.09),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-lime/30 to-transparent"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Visual */}
          <Reveal variant="zoom" delay={120} className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] pb-10 pt-6">
              <span className="absolute -top-1 left-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink shadow-[0_12px_30px_-12px_rgba(186,253,2,0.8)]">
                SuperMei Pro
              </span>
              <WindowMockup slotKey="homePro" label="SuperMei Pro" />
              <div className="absolute -bottom-0 left-0 z-10 flex max-w-[92%] items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime/12 text-lime ring-1 ring-lime/25">
                  <ShieldCheck aria-hidden="true" className="size-4" strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-[0.8rem] font-semibold text-white">
                    Visão para proprietários e sócios
                  </span>
                  <span className="mt-0.5 block text-[0.68rem] text-mist-400">
                    Acompanhamento conforme as permissões do sistema
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          {/* Conteúdo */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              tone="dark"
              variant="right"
              eyebrow="SuperMei Pro"
              title="Seu negócio cresce. Sua equipe cresce junto."
              description="Com o SuperMei Pro, você acompanha as atividades comerciais dos vendedores e tem mais controle sobre os resultados da sua equipe."
            />

            <Reveal variant="blur" delay={100} className="mt-8">
              <CheckList items={proFeatures} tone="dark" columns={1} />
            </Reveal>

            <Reveal variant="up" delay={160} className="mt-8">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-[0.82rem] leading-relaxed text-mist-400">
                O proprietário e os sócios podem acompanhar os resultados da
                equipe conforme as permissões disponíveis no sistema.
              </div>
            </Reveal>

            <Reveal variant="up" delay={200} className="mt-8">
              <Button href="/#supermei-pro" size="lg" arrow>
                Conhecer o SuperMei Pro
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
