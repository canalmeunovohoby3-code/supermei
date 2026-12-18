import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IndicatorsDemo } from "@/components/charts/IndicatorsDemo";


export function IndicatorsSection() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <Container className="relative py-16 sm:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            tone="light"
            variant="blur"
            eyebrow="Indicadores"
            title="Informação clara para decidir melhor."
            description="Uma amostra visual do tipo de indicador que o SuperMei disponibiliza para acompanhar a saúde financeira do seu negócio."
          />
          <Reveal variant="zoom" delay={100} className="shrink-0 sm:pb-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-mist-600 shadow-card">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime-600" />
              Demonstração visual
            </span>
          </Reveal>
        </div>

        <div className="mt-10">
          <IndicatorsDemo />
        </div>
      </Container>
    </section>
  );
}
