import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckList } from "@/components/ui/CheckList";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneMockup } from "@/components/media/PhoneMockup";

const commercialFeatures = [
  "Cadastro de clientes",
  "Histórico de vendas",
  "Cadastro de produtos",
  "Controle de estoque",
  "Registro de vendas",
  "Controle de pagamentos e parcelamentos",
  "Emissão de comprovantes",
];

export function CommercialSection() {
  return (
    <section
      id="gestao-comercial"
      className="relative scroll-mt-24 overflow-hidden bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[460px] w-[460px] rounded-full bg-lime/[0.08] blur-[120px]"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="light"
              variant="left"
              eyebrow="Gestão comercial"
              title="Seu negócio organizado em cada detalhe."
              description="Gerencie clientes, produtos, estoque, vendas e recebimentos em uma plataforma que simplifica sua rotina comercial."
            />

            <Reveal variant="blur" delay={100} className="mt-8">
              <CheckList
                items={commercialFeatures}
                tone="light"
                columns={1}
              />
            </Reveal>

            <Reveal variant="up" delay={180} className="mt-9">
              <Button href="/#gestao-comercial" size="lg" arrow>
                Conhecer gestão comercial
              </Button>
            </Reveal>
          </div>

          <Reveal variant="right" delay={140} className="lg:col-span-7">
            <div className="relative mx-auto flex w-full max-w-[480px] items-start justify-center pb-16 pt-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-0 h-24 w-24 bg-dots-dark opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent)]"
              />

              <div className="relative z-10 w-[160px] shrink-0 sm:w-[236px]">
                <PhoneMockup slotKey="homeCommercialA" tone="dark" />
              </div>
              <div className="relative z-20 -ml-3 w-[160px] shrink-0 translate-y-10 sm:-ml-4 sm:w-[236px] sm:translate-y-12">
                <PhoneMockup slotKey="homeCommercialB" tone="dark" compact />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
