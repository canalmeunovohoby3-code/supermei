import {
  Handshake,
  ShoppingBag,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneMockup } from "@/components/media/PhoneMockup";
import { appHref } from "@/config/site";

function FeatureChip({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-ink-800/80 px-2 py-3 text-center shadow-[0_20px_50px_-25px_rgba(0,0,0,0.8)] backdrop-blur-md sm:flex-row sm:gap-3 sm:px-3.5 sm:py-3 sm:text-left">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-ink">
        <Icon aria-hidden="true" className="size-4" strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.75rem] font-semibold leading-tight text-white sm:text-[0.8rem]">
          {title}
        </span>
        <span className="mt-0.5 hidden text-[0.67rem] leading-snug text-mist-400 sm:block">
          {subtitle}
        </span>
      </span>
    </div>
  );
}

const heroPillars = [
  { icon: Wallet, label: "Financeiro" },
  { icon: ShoppingBag, label: "Comercial" },
  { icon: Users, label: "Equipe" },
  { icon: Handshake, label: "Fornecedores" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative scroll-mt-24 overflow-hidden bg-ink">
      {/* camadas de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_at_60%_35%,black_10%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[-18%] h-[640px] w-[640px] rounded-full bg-lime/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-35%] left-[-15%] h-[560px] w-[560px] rounded-full bg-ink-500/60 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-24 xl:py-28">
          {/* Texto */}
          <div className="lg:col-span-6">
            <Reveal variant="up">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[0.72rem] font-medium text-mist-200 backdrop-blur">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-lime"
                />
                Gestão financeira e comercial em uma única plataforma
              </p>
            </Reveal>

            <Reveal variant="left" delay={80}>
              <h1 className="mt-6 font-display text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-[3.1rem] lg:text-[3.35rem] xl:text-[3.7rem]">
                Seu negócio merece uma gestão{" "}
                <span className="text-gradient-lime">mais inteligente.</span>
              </h1>
            </Reveal>

            <Reveal variant="left" delay={160}>
              <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-mist-300 sm:text-[1.08rem]">
                Organize suas finanças, controle suas vendas, gerencie seus
                clientes e encontre novas oportunidades para crescer. Tudo em
                uma única plataforma.
              </p>
            </Reveal>

            <Reveal variant="left" delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/#plataforma" size="lg" arrow>
                  Conhecer a plataforma
                </Button>
                <Button href={appHref} variant="outline" size="lg" arrow>
                  Acessar SuperMei
                </Button>
              </div>
            </Reveal>

            <Reveal variant="up" delay={320}>
              <div className="mt-10 border-t border-white/[0.08] pt-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-mist-500">
                  Tudo conectado em um só lugar
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
                  {heroPillars.map((pillar) => (
                    <li
                      key={pillar.label}
                      className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-mist-200"
                    >
                      <pillar.icon
                        aria-hidden="true"
                        className="size-3.5 text-lime"
                        strokeWidth={2}
                      />
                      {pillar.label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Área visual */}
          <Reveal variant="zoom" delay={200} className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px] py-4 sm:py-8">
              <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-center sm:gap-6 lg:gap-5">
                {/* Pilares organizados ao lado do celular */}
                <div className="order-2 w-full max-w-[340px] sm:order-1 sm:w-[172px] sm:max-w-none lg:w-[184px]">
                  <p className="mb-3 hidden items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-mist-500 sm:flex">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-lime"
                    />
                    Visão integrada
                  </p>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-1 sm:gap-3">
                    <FeatureChip
                      icon={Wallet}
                      title="Financeiro"
                      subtitle="Receitas, despesas e fluxo de caixa"
                    />
                    <FeatureChip
                      icon={ShoppingBag}
                      title="Comercial"
                      subtitle="Vendas, estoque e clientes"
                    />
                    <FeatureChip
                      icon={Users}
                      title="Equipe"
                      subtitle="Vendedores e recebimentos"
                    />
                  </div>
                </div>

                {/* Celular com o app */}
                <div className="relative order-1 flex shrink-0 items-center justify-center sm:order-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-white/[0.07] sm:h-[330px] sm:w-[330px] lg:h-[350px] lg:w-[350px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[380px] w-[380px] rounded-full border border-dashed border-white/[0.07] animate-spin-slow sm:h-[420px] sm:w-[420px] lg:h-[440px] lg:w-[440px]"
                  />
                  <div className="relative z-10 w-[236px] sm:w-[226px] lg:w-[250px]">
                    <PhoneMockup slotKey="homeHero" priority />
                  </div>
                </div>
              </div>

              {/* detalhes decorativos de apoio */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 bg-dots-dark opacity-50 [mask-image:linear-gradient(to_top_right,black,transparent)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 hidden h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_0_6px_rgba(186,253,2,0.12)] lg:block"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
