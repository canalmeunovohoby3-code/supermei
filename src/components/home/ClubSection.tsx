import { Megaphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckList } from "@/components/ui/CheckList";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const clubFeatures = [
  "Busca de fornecedores",
  "Pesquisa de produtos",
  "Categorias comerciais",
  "Ofertas em destaque",
  "Fornecedores nacionais",
  "Filtros por estado e cidade",
  "Cadastro de fornecedores",
  "Divulgação de produtos e oportunidades",
];

export function ClubSection() {
  return (
    <section
      id="clube-de-fornecedores"
      className="relative scroll-mt-24 overflow-hidden bg-[#031129]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dots-dark opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[520px] w-[520px] rounded-full bg-lime/[0.08] blur-[130px] animate-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[-10%] h-[380px] w-[380px] rounded-full bg-mist/[0.07] blur-[110px]"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            variant="clip"
            eyebrow="Clube de Fornecedores"
            title="Conecte seu negócio a novas oportunidades."
            description="Encontre fornecedores, distribuidores, produtos, equipamentos e ofertas que podem ajudar seu negócio a crescer."
          />
          <Reveal variant="tilt" delay={120} className="shrink-0 lg:pb-1">
            <Button
              href="/#clube-de-fornecedores"
              variant="outline"
              size="lg"
              arrow
            >
              Explorar o clube
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal variant="blur" className="lg:col-span-7">
            <h3 className="font-display text-[1.3rem] font-semibold tracking-[-0.02em] text-white">
              Tudo para encontrar novas oportunidades
            </h3>
            <CheckList
              items={clubFeatures}
              tone="dark"
              columns={2}
              className="mt-6"
            />
          </Reveal>

          <Reveal
            variant="tilt"
            delay={120}
            className="lg:relative lg:col-span-5 lg:-top-10"
          >
            <div className="relative overflow-hidden rounded-2xl border border-lime/20 bg-lime/[0.05] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/10 blur-3xl"
              />
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-ink">
                <Megaphone aria-hidden="true" className="size-5" strokeWidth={1.9} />
              </span>
              <h3 className="mt-5 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-white">
                Para fornecedores
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-mist-300">
                Apresente sua empresa, divulgue produtos e oportunidades e
                aproxime seu negócio de novos empreendedores.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Cadastro de fornecedores",
                  "Divulgação de produtos e oportunidades",
                  "Espaços patrocinados",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.85rem] text-mist-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Button href="/contato" variant="primary" arrow>
                  Falar com a equipe
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
