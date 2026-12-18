import type { Metadata } from "next";
import {
  Building2,
  Filter,
  Handshake,
  MapPin,
  Megaphone,
  Package,
  Search,
  Sparkles,
  Tags,
  Truck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureSplit } from "@/components/sections/FeatureSplit";
import { CtaSection } from "@/components/sections/CtaSection";
import { WindowMockup } from "@/components/media/WindowMockup";
import { SlotBox } from "@/components/media/ImageSlot";
import { appHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Clube de Fornecedores",
  description:
    "Encontre fornecedores, distribuidores, produtos, equipamentos e ofertas para conectar seu negócio a novas oportunidades comerciais.",
};

const categories = [
  {
    icon: Package,
    label: "Produtos",
    description: "Pesquise produtos e categorias comerciais.",
  },
  {
    icon: Truck,
    label: "Distribuidores",
    description: "Encontre distribuidores para o seu negócio.",
  },
  {
    icon: Wrench,
    label: "Equipamentos",
    description: "Busque equipamentos e itens de apoio.",
  },
  {
    icon: Tags,
    label: "Ofertas",
    description: "Acompanhe ofertas em destaque.",
  },
  {
    icon: Building2,
    label: "Fornecedores nacionais",
    description: "Fornecedores de diferentes regiões do país.",
  },
  {
    icon: MapPin,
    label: "Estado e cidade",
    description: "Refine a pesquisa por localização.",
  },
];

const showcaseOffers = [
  "clubOffer3",
  "clubOffer4",
  "clubOffer5",
] as const;

const showcaseSuppliers = [
  "clubSupplier1",
  "clubSupplier2",
  "clubSupplier3",
  "clubSupplier4",
] as const;

const partnerBenefits = [
  {
    icon: Building2,
    number: "01",
    title: "Cadastro de fornecedores",
    description:
      "Cadastre sua empresa no clube e faça parte do ambiente de conexão comercial do SuperMei.",
  },
  {
    icon: Megaphone,
    number: "02",
    title: "Divulgação de produtos e oportunidades",
    description:
      "Apresente produtos, equipamentos e ofertas para empreendedores que buscam novas oportunidades.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Espaços patrocinados",
    description:
      "Áreas de destaque para dar mais visibilidade à sua marca e às suas ofertas.",
  },
];

export default function ClubeDeFornecedoresPage() {
  return (
    <>
      <PageHero
        mediaEffect="clip"
        eyebrow="Clube de Fornecedores"
        title="Encontre fornecedores e descubra novas oportunidades comerciais."
        description="O Clube de Fornecedores é um ambiente de conexão entre empreendedores, fornecedores e distribuidores dentro do SuperMei."
        chips={[
          "Busca de fornecedores",
          "Produtos e equipamentos",
          "Ofertas em destaque",
          "Filtros por estado e cidade",
        ]}
        actions={[
          { label: "Acessar SuperMei", href: appHref, arrow: true },
          { label: "Quero ser fornecedor", href: "/contato", variant: "outline", arrow: true },
        ]}
        media={
          <div className="relative mx-auto max-w-[620px] pb-8 pt-4">
            <WindowMockup
              slotKey="clubHero"
              label="SuperMei · Clube de Fornecedores"
              priority
            />
            <div className="absolute -bottom-1 left-2 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime/12 text-lime ring-1 ring-lime/25">
                <Handshake aria-hidden="true" className="size-4" strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[0.8rem] font-semibold text-white">
                  Conexões comerciais
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-mist-400">
                  Fornecedores, produtos e novas oportunidades
                </span>
              </span>
            </div>
          </div>
        }
      />

      {/* Categorias */}
      <section className="relative border-b border-ink/[0.06] bg-white">
        <Container className="py-12 sm:py-16">
          <Reveal variant="clip">
            <p className="eyebrow text-mist-600">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-lime-600"
              />
              Categorias e áreas do clube
            </p>
            <h2 className="mt-4 max-w-xl font-display text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[1.85rem]">
              Explore categorias, distribuidores, equipamentos e ofertas.
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.label} variant="tilt" delay={(index % 3) * 70}>
                <div className="group flex h-full items-start gap-4 rounded-2xl bg-paper-50 p-5 ring-hairline-light transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-card">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
                    <category.icon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.85} />
                  </span>
                  <div>
                    <h3 className="font-display text-[0.96rem] font-semibold tracking-[-0.015em] text-ink">
                      {category.label}
                    </h3>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-mist-600">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Busca de fornecedores */}
      <FeatureSplit
        tone="paper"
        textEffect="left"
        mediaEffect="zoom"
        eyebrow="Busca de fornecedores"
        title="Encontre fornecedores e produtos por categoria, estado e cidade."
        description="Pesquise fornecedores, distribuidores e produtos, explore categorias comerciais e refine os resultados por localização para encontrar as oportunidades mais adequadas ao seu negócio."
        bullets={[
          "Busca de fornecedores",
          "Pesquisa de produtos",
          "Categorias comerciais",
          "Filtros por estado e cidade",
          "Fornecedores nacionais",
        ]}
        media={
          <div className="relative mx-auto w-full max-w-[560px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full bg-lime/[0.12] blur-3xl"
            />

            <div className="relative rounded-2xl bg-white p-4 shadow-soft ring-hairline-light sm:p-5">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-lime-600/60 to-transparent"
              />

              <div className="flex items-center gap-2.5">
                <div className="flex h-11 flex-1 items-center gap-2.5 rounded-xl border border-ink/10 bg-paper-50 px-3.5 text-[0.8rem] text-mist-600">
                  <Search aria-hidden="true" className="size-4 shrink-0 text-ink-600" />
                  Buscar fornecedores, produtos e categorias
                </div>
                <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-ink/10 bg-white px-3.5 text-[0.76rem] font-medium text-ink">
                  <Filter aria-hidden="true" className="size-3.5 text-ink-600" />
                  Filtros
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Fornecedores nacionais",
                  "Por estado",
                  "Por cidade",
                  "Categorias comerciais",
                ].map((filter) => (
                  <span
                    key={filter}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/[0.08] bg-white px-3 py-1.5 text-[0.7rem] font-medium text-mist-600"
                  >
                    <MapPin aria-hidden="true" className="size-3 text-ink-600" />
                    {filter}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {(["clubOffer1", "clubOffer2"] as const).map((slot, index) => (
                  <article
                    key={slot}
                    className="overflow-hidden rounded-xl border border-ink/[0.07] bg-paper-50"
                  >
                    <SlotBox
                      slotKey={slot}
                      tone="light"
                      compact
                      rounded="rounded-none"
                    />
                    <div className="p-3.5">
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-600">
                        {index === 0 ? "Produto" : "Oferta em destaque"}
                      </p>
                      <p className="mt-1 text-[0.82rem] font-semibold text-ink">
                        Espaço para divulgação
                      </p>
                      <p className="mt-0.5 text-[0.7rem] leading-relaxed text-mist-600">
                        Imagem e informações do fornecedor.
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* Ofertas em destaque + fornecedores nacionais */}
      <section className="relative overflow-hidden bg-[#031129]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dots-dark opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-10%] h-[480px] w-[480px] rounded-full bg-lime/[0.08] blur-[120px]"
        />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="dark"
              variant="right"
              eyebrow="Ofertas em destaque"
              title="Uma vitrine de produtos, equipamentos e oportunidades."
              description="Espaços preparados para divulgar ofertas e fornecedores do clube, com imagens e informações de cada oportunidade."
            />
            <Reveal variant="tilt" delay={120} className="shrink-0 lg:pb-1">
              <Button href="/contato" variant="outline" size="lg" arrow>
                Quero divulgar meu negócio
              </Button>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseOffers.map((slot, index) => (
              <Reveal key={slot} variant="flip" delay={(index % 3) * 80}>
                <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 transition-all duration-300 hover:-translate-y-1 hover:border-lime/30">
                  <SlotBox
                    slotKey={slot}
                    tone="dark"
                    compact
                    rounded="rounded-none"
                  />
                  <div className="p-5">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-lime">
                      Oferta em destaque
                    </p>
                    <h3 className="mt-2 font-display text-[1rem] font-semibold tracking-[-0.015em] text-white">
                      Espaço para oferta
                    </h3>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-mist-400">
                      Área reservada para imagem, descrição do produto e
                      informações do fornecedor.
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Reveal variant="blur">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="eyebrow text-lime">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
                    />
                    Fornecedores nacionais
                  </p>
                  <h3 className="mt-3 font-display text-[1.35rem] font-semibold tracking-[-0.025em] text-white">
                    Fornecedores de diferentes regiões do país
                  </h3>
                </div>
                <p className="text-[0.78rem] text-mist-500">
                  Pesquisa por estado e cidade
                </p>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {showcaseSuppliers.map((slot, index) => (
                <Reveal key={slot} variant="zoom" delay={(index % 4) * 70}>
                  <article className="group h-full overflow-hidden rounded-xl border border-white/10 bg-ink-800/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/30">
                    <SlotBox
                      slotKey={slot}
                      tone="dark"
                      compact
                      rounded="rounded-none"
                    />
                    <div className="p-4">
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-mist-500">
                        Fornecedor
                      </p>
                      <h4 className="mt-1.5 font-display text-[0.92rem] font-semibold text-white">
                        Espaço para fornecedor
                      </h4>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-[0.74rem] text-mist-400">
                        <MapPin aria-hidden="true" className="size-3.5 text-lime" />
                        Estado · Cidade
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Para fornecedores */}
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
        />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="light"
                variant="blur"
                eyebrow="Para fornecedores"
                title="Apresente sua empresa a novos empreendedores."
                description="O Clube de Fornecedores também é um espaço para divulgar o seu negócio. Cadastre sua empresa e compartilhe produtos e oportunidades com quem está empreendendo."
              />
              <Reveal variant="up" delay={140} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/contato" size="lg" arrow>
                  Falar com a equipe
                </Button>
                <Button href={appHref} variant="outlineLight" size="lg" arrow>
                  Acessar SuperMei
                </Button>
              </Reveal>
            </div>

            <div className="space-y-3.5 lg:col-span-7">
              {partnerBenefits.map((benefit, index) => (
                <Reveal
                  key={benefit.title}
                  variant={index % 2 === 0 ? "left" : "right"}
                  delay={index * 80}
                >
                  <article className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-card ring-hairline-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:gap-5 sm:p-6">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
                      <benefit.icon aria-hidden="true" className="size-5" strokeWidth={1.85} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-ink">
                          {benefit.title}
                        </h3>
                        <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-mist-500">
                          {benefit.number}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-mist-600">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaSection
        tone="navy"
        eyebrow="Clube de Fornecedores"
        title="Conecte seu negócio a novas oportunidades."
        description="Encontre fornecedores, produtos, equipamentos e ofertas que podem ajudar o seu negócio a crescer, tudo dentro do SuperMei."
        primary={{ label: "Acessar SuperMei", href: appHref }}
        secondary={{ label: "Ver planos", href: "/planos" }}
      />
    </>
  );
}
