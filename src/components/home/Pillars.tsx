import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function CardLink({
  href,
  children,
  tone = "light",
}: {
  href: string;
  children: string;
  tone?: "light" | "lime" | "dark";
}) {
  const color =
    tone === "lime"
      ? "text-lime"
      : tone === "dark"
        ? "text-ink"
        : "text-white";
  return (
    <Link
      href={href}
      className={`group/link inline-flex items-center gap-1.5 text-[0.84rem] font-semibold ${color}`}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover/link:translate-x-1"
      />
    </Link>
  );
}

export function Pillars() {
  return (
    <section
      id="plataforma"
      className="relative scroll-mt-24 overflow-hidden bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-lime/[0.07] blur-[110px]"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="light"
            variant="clip"
            eyebrow="A plataforma"
            title={
              <>
                Muito mais que um{" "}
                <span className="relative whitespace-nowrap">
                  aplicativo
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-sm bg-lime/70 sm:h-3"
                  />
                </span>{" "}
                financeiro.
              </>
            }
            description="O SuperMei reúne ferramentas financeiras e comerciais para facilitar a rotina de quem empreende. Tenha mais controle sobre suas movimentações, acompanhe suas vendas e organize seu negócio em um só lugar."
          />
          <Reveal variant="right" delay={120} className="shrink-0 lg:pb-1">
            <Link
              href="/#gestao-financeira"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-[0.8rem] font-semibold text-ink shadow-card transition-all duration-300 hover:border-ink/25 hover:-translate-y-0.5"
            >
              Explorar a plataforma
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 text-ink-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Gestão financeira */}
          <Reveal variant="clip" className="lg:col-span-7">
            <article className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl bg-ink p-7 text-white ring-1 ring-ink transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-16 h-[320px] w-[320px] rounded-full bg-lime/[0.14] blur-[80px]"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 320 160"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 right-0 h-44 w-[62%] opacity-90"
              >
                <defs>
                  <linearGradient id="pillarSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#BAFD02" stopOpacity="0.26" />
                    <stop offset="1" stopColor="#BAFD02" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 134 C 30 124, 48 98, 78 104 S 124 124, 154 88 S 206 62, 236 72 S 284 32, 320 22 L 320 160 L 0 160 Z"
                  fill="url(#pillarSpark)"
                />
                <path
                  d="M0 134 C 30 124, 48 98, 78 104 S 124 124, 154 88 S 206 62, 236 72 S 284 32, 320 22"
                  fill="none"
                  stroke="#BAFD02"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="318" cy="23" r="4.5" fill="#BAFD02" />
              </svg>

              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime text-ink shadow-[0_12px_30px_-12px_rgba(186,253,2,0.8)]">
                  <Wallet aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-mist-500">
                  01 — Financeiro
                </span>
              </div>

              <div className="relative z-10 mt-7 max-w-md">
                <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-white sm:text-[1.75rem]">
                  Gestão financeira
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-mist-400">
                  Acompanhe receitas, despesas, contas e indicadores para
                  entender a saúde do seu negócio e decidir com mais segurança.
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                {["Receitas e despesas", "Fluxo de caixa", "Indicadores"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.7rem] font-medium text-mist-300"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              <div className="relative z-10 mt-auto pt-8">
                <CardLink href="/#gestao-financeira" tone="lime">
                  Explorar gestão financeira
                </CardLink>
              </div>
            </article>
          </Reveal>

          {/* Gestão comercial */}
          <Reveal variant="clip" delay={90} className="lg:col-span-5">
            <article className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl bg-paper-50 p-7 shadow-card ring-hairline-light transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-9">
              <ShoppingBag
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-6 size-44 text-ink/[0.045]"
                strokeWidth={1}
              />
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-lime">
                  <ShoppingBag aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-mist-500">
                  02 — Comercial
                </span>
              </div>

              <div className="relative z-10 mt-7">
                <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-ink sm:text-[1.65rem]">
                  Gestão comercial
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-mist-600">
                  Organize clientes, produtos, estoque, vendas e recebimentos em
                  uma rotina comercial simples e completa.
                </p>
              </div>

              <div className="mt-auto pt-8">
                <CardLink href="/#gestao-comercial" tone="dark">
                  Explorar gestão comercial
                </CardLink>
              </div>
            </article>
          </Reveal>

          {/* Gestão de equipes */}
          <Reveal variant="clip" delay={120} className="lg:col-span-5">
            <article className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl bg-paper-50 p-7 shadow-card ring-hairline-light transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-dots-dark opacity-[0.35] [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-lime">
                  <Users aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime">
                  SuperMei Pro
                </span>
              </div>

              <div className="relative z-10 mt-7">
                <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-ink sm:text-[1.65rem]">
                  Gestão de equipes
                </h3>
                <p className="mt-3 max-w-sm text-[0.92rem] leading-relaxed text-mist-600">
                  Com o SuperMei Pro, cadastre vendedores, compartilhe links de
                  acesso e acompanhe vendas, estoque e recebimentos da equipe.
                </p>
              </div>

              <div className="mt-auto pt-8">
                <CardLink href="/#supermei-pro" tone="dark">
                  Conhecer o SuperMei Pro
                </CardLink>
              </div>
            </article>
          </Reveal>

          {/* Clube de fornecedores */}
          <Reveal variant="clip" delay={180} className="lg:col-span-7">
            <article className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl bg-ink-800 p-7 text-white ring-1 ring-white/[0.08] transition-all duration-500 hover:-translate-y-1 hover:ring-lime/30 hover:shadow-soft sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-[300px] w-[300px] rounded-full bg-lime/[0.1] blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 right-8 hidden h-28 w-28 rounded-full border border-dashed border-white/10 sm:block"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime text-ink shadow-[0_12px_30px_-12px_rgba(186,253,2,0.8)]">
                  <Handshake aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-mist-500">
                  04 — Oportunidades
                </span>
              </div>

              <div className="relative z-10 mt-7 max-w-lg">
                <h3 className="font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-white sm:text-[1.75rem]">
                  Clube de fornecedores
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-mist-400">
                  Encontre fornecedores, distribuidores, produtos, equipamentos e
                  ofertas que podem ajudar seu negócio a crescer.
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                {["Fornecedores", "Produtos", "Ofertas", "Por estado e cidade"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.7rem] font-medium text-mist-300"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              <div className="relative z-10 mt-auto pt-8">
                <CardLink href="/#clube-de-fornecedores" tone="lime">
                  Explorar o clube de fornecedores
                </CardLink>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
