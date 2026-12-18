import type { Metadata } from "next";
import {
  Check,
  Eye,
  Link2,
  ShieldCheck,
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
import { ImageSlot } from "@/components/media/ImageSlot";
import { appHref } from "@/config/site";

export const metadata: Metadata = {
  title: "SuperMei Pro",
  description:
    "Com o SuperMei Pro, cadastre vendedores, compartilhe links de acesso e acompanhe estoque, vendas e recebimentos da sua equipe.",
};

const roles = [
  {
    icon: Link2,
    title: "Vendedores",
    description:
      "Acesso individual por link para registrar vendas e consultar o estoque disponível.",
  },
  {
    icon: Eye,
    title: "Proprietário",
    description:
      "Visão das atividades comerciais dos vendedores e dos resultados da equipe.",
  },
  {
    icon: ShieldCheck,
    title: "Sócios",
    description:
      "Acompanhamento das informações da equipe conforme as permissões disponíveis no sistema.",
  },
];

const partnerVisibility = [
  "Acompanhamento das vendas da equipe",
  "Consulta aos recebimentos",
  "Visualização do estoque de cada vendedor",
  "Acesso às informações conforme as permissões do sistema",
];

export default function SuperMeiProPage() {
  return (
    <>
      <PageHero
        mediaEffect="flip"
        eyebrow="SuperMei Pro"
        title="Mais controle sobre sua equipe. Mais organização para seu negócio."
        description="O SuperMei Pro amplia a gestão do seu negócio com ferramentas para cadastrar vendedores, compartilhar acessos e acompanhar as atividades comerciais da sua equipe."
        chips={[
          "Cadastro de vendedores",
          "Links de acesso",
          "Estoque individual",
          "Recebimentos",
        ]}
        actions={[
          { label: "Acessar SuperMei", href: appHref, arrow: true },
          { label: "Falar com a equipe", href: "/contato", variant: "outline", arrow: true },
        ]}
        media={
          <div className="relative mx-auto max-w-[620px] pb-10 pt-8">
            <span className="absolute left-3 top-0 z-20 inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 font-display text-[0.66rem] font-bold uppercase tracking-[0.16em] text-ink shadow-[0_12px_30px_-12px_rgba(186,253,2,0.8)]">
              SuperMei Pro
            </span>
            <WindowMockup
              slotKey="proHero"
              label="SuperMei Pro · Equipe"
              priority
            />
            <div className="absolute -bottom-1 left-2 z-10 flex max-w-[92%] items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:left-6">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime/12 text-lime ring-1 ring-lime/25">
                <Users aria-hidden="true" className="size-4" strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[0.8rem] font-semibold text-white">
                  Visão completa da equipe
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-mist-400">
                  Vendedores, estoque, vendas e recebimentos
                </span>
              </span>
            </div>
          </div>
        }
      />

      {/* Quem acompanha */}
      <section className="relative overflow-hidden border-b border-ink/[0.06] bg-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        />
        <Container className="relative py-16 sm:py-20">
          <SectionHeading
            tone="light"
            variant="clip"
            eyebrow="Visão da equipe"
            title="Uma visão compartilhada do negócio."
            description="O SuperMei Pro organiza o acesso de vendedores, proprietário e sócios às informações da operação."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {roles.map((role, index) => (
              <Reveal key={role.title} variant="zoom" delay={index * 90}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-card ring-hairline-light transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-lime">
                      <role.icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-mist-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-mist-600">
                    {role.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Gestão de vendedores */}
      <FeatureSplit
        textEffect="left"
        mediaEffect="flip"
        eyebrow="Gestão de vendedores"
        title="Cadastre vendedores e compartilhe acessos individuais."
        description="Organize sua equipe em um só lugar. Cada vendedor recebe um link individual de acesso para usar a plataforma, enquanto você gerencia todos os cadastros."
        bullets={[
          "Cadastro de vendedores",
          "Links individuais de acesso",
          "Gerenciamento da equipe",
        ]}
        media={
          <MediaFrame>
            <WindowMockup
              slotKey="proSellers"
              label="SuperMei Pro · Vendedores"
              aspectClass="aspect-[4/3]"
            />
          </MediaFrame>
        }
      />

      {/* Estoque e vendas */}
      <FeatureSplit
        tone="dark"
        reverse
        textEffect="right"
        mediaEffect="zoom"
        eyebrow="Estoque e vendas"
        title="Acompanhe o estoque de cada vendedor e as vendas realizadas."
        description="Consulte a disponibilidade de produtos por vendedor e acompanhe as vendas da equipe para ter uma visão mais clara do que está acontecendo no negócio."
        bullets={[
          "Consulta ao estoque de cada vendedor",
          "Acompanhamento das vendas",
          "Gerenciamento da equipe",
        ]}
        media={
          <div className="relative mx-auto w-full max-w-[600px] pb-16 sm:pb-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full bg-lime/[0.08] blur-3xl"
            />
            <div className="relative w-[86%]">
              <WindowMockup
                slotKey="proStock"
                label="SuperMei Pro · Estoque por vendedor"
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="absolute bottom-0 right-0 z-10 hidden w-[42%] sm:block">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8)]">
                <div className="flex items-center gap-2 border-b border-white/[0.08] bg-ink-900 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-white/10" aria-hidden="true" />
                  <span className="ml-1 text-[0.58rem] font-medium text-mist-400">
                    Vendas da equipe
                  </span>
                </div>
                <div className="relative aspect-[4/3] w-full">
                  <ImageSlot
                    slotKey="proSales"
                    tone="dark"
                    compact
                    sizes="(max-width: 768px) 45vw, 300px"
                  />
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* Recebimentos e visão para sócios */}
      <FeatureSplit
        tone="paper"
        textEffect="blur"
        mediaEffect="right"
        eyebrow="Recebimentos e sócios"
        title="Controle os recebimentos e compartilhe a visão do negócio."
        description="Acompanhe os recebimentos da equipe e permita que sócios acompanhem os resultados conforme as permissões disponíveis no sistema."
        bullets={[
          "Controle de recebimentos",
          "Acesso de sócios para acompanhamento das informações",
        ]}
        media={
          <div className="relative mx-auto w-full max-w-[520px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-lime/[0.12] blur-3xl"
            />
            <div className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white shadow-device ring-1 ring-white/10 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:linear-gradient(to_bottom_right,black,transparent_75%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime/[0.12] blur-[70px]"
              />
              <div className="relative flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-ink">
                  <ShieldCheck aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-lime">
                    SuperMei Pro
                  </p>
                  <h3 className="mt-0.5 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-white">
                    Visão para proprietários e sócios
                  </h3>
                </div>
              </div>
              <ul className="relative mt-7 space-y-3.5">
                {partnerVisibility.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.88rem] text-mist-200">
                    <span className="mt-0.5 inline-flex h-[1.15rem] w-[1.15rem] shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
                      <Check aria-hidden="true" className="size-3" strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="relative mt-7 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[0.78rem] leading-relaxed text-mist-400">
                O proprietário e os sócios podem acompanhar os resultados da
                equipe conforme as permissões disponíveis no sistema.
              </p>
            </div>
          </div>
        }
      />

      <CtaSection
        tone="navy"
        eyebrow="SuperMei Pro"
        title="Mais controle sobre a sua equipe."
        description="Cadastre vendedores, compartilhe acessos e acompanhe vendas, estoque e recebimentos da sua equipe em uma única plataforma."
        primary={{ label: "Acessar SuperMei", href: appHref }}
        secondary={{ label: "Conhecer os planos", href: "/planos" }}
      />
    </>
  );
}
