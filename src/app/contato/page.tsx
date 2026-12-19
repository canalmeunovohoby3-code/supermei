import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  Mail,
  MessageCircle,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { appHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a equipe SuperMei pelos canais oficiais: WhatsApp, e-mail e Instagram.",
};

const quickLinks = [
  {
    title: "Conheça a plataforma",
    description: "Veja como finanças, vendas, equipe e fornecedores se conectam.",
    href: "/#plataforma",
    icon: Wallet,
  },
  {
    title: "Conheça os planos",
    description: "Entenda a estrutura de modalidades do SuperMei.",
    href: "/#planos",
    icon: ShoppingBag,
  },
  {
    title: "Clube de Fornecedores",
    description: "Descubra oportunidades para conectar e divulgar seu negócio.",
    href: "/#clube-de-fornecedores",
    icon: Handshake,
  },
];

export default function ContatoPage() {
  const { whatsapp, email, instagram } = siteConfig.contact;

  return (
    <>
      <PageHero
        textEffect="up"
        eyebrow="Contato"
        title="Estamos aqui para ajudar."
        description="Escolha o canal de sua preferência para falar com a equipe do SuperMei. Atendemos pelos canais oficiais abaixo."
      />

      {/* Canais oficiais */}
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
        />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <Reveal variant="clip">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center text-mist-600">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-lime-600"
                />
                Canais oficiais
              </p>
              <h2 className="mt-4 font-display text-[1.8rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.2rem]">
                Fale com o SuperMei pelo canal que preferir.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {/* WhatsApp */}
            <Reveal variant="zoom">
              <article className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-ink p-7 text-white shadow-device ring-1 ring-white/10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/[0.14] blur-3xl"
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime text-ink">
                      <MessageCircle aria-hidden="true" className="size-5" strokeWidth={1.9} />
                    </span>
                    <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-lime">
                      Canal direto
                    </span>
                  </div>
                  <p className="mt-7 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist-500">
                    WhatsApp
                  </p>
                  <h3 className="mt-2 font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-white">
                    {whatsapp.display}
                  </h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-mist-400">
                    Converse com a equipe do SuperMei pelo WhatsApp.
                  </p>
                </div>
                <div className="relative mt-auto pt-8">
                  <Button
                    href={whatsapp.href}
                    variant="primary"
                    size="lg"
                    arrow
                    className="w-full"
                  >
                    Conversar pelo WhatsApp
                  </Button>
                </div>
              </article>
            </Reveal>

            {/* E-mail */}
            <Reveal variant="flip" delay={90}>
              <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-card ring-hairline-light">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-lime">
                    <Mail aria-hidden="true" className="size-5" strokeWidth={1.9} />
                  </span>
                </div>
                <p className="mt-7 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist-500">
                  E-mail
                </p>
                <h3 className="mt-2 break-all font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
                  {email.display}
                </h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-mist-600">
                  Envie sua dúvida ou solicitação por e-mail.
                </p>
                <div className="mt-auto pt-8">
                  <Button
                    href={email.href}
                    variant="outlineLight"
                    size="lg"
                    arrow
                    className="w-full"
                  >
                    Enviar e-mail
                  </Button>
                </div>
              </article>
            </Reveal>

            {/* Instagram */}
            <Reveal variant="right" delay={180}>
              <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-card ring-hairline-light">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-lime">
                    <InstagramIcon className="size-5" />
                  </span>
                </div>
                <p className="mt-7 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist-500">
                  Instagram
                </p>
                <h3 className="mt-2 font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
                  {instagram.display}
                </h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-mist-600">
                  Acompanhe o SuperMei e fale com a equipe pelo Instagram.
                </p>
                <div className="mt-auto pt-8">
                  <Button
                    href={instagram.href}
                    variant="outlineLight"
                    size="lg"
                    arrow
                    className="w-full"
                  >
                    Acessar Instagram
                  </Button>
                </div>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Atalhos úteis */}
      <section className="relative overflow-hidden bg-white">
        <Container className="relative py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="light"
                variant="blur"
                eyebrow="Atalhos úteis"
                title="Conte com a equipe SuperMei."
                description="Seja para conhecer melhor a plataforma, entender as modalidades ou falar sobre o Clube de Fornecedores, estamos disponíveis pelos canais oficiais."
              />
            </div>
            <div className="lg:col-span-7">
              <ul className="grid gap-3">
                {quickLinks.map((link, index) => (
                  <Reveal
                    key={link.href}
                    variant={index % 2 === 0 ? "left" : "right"}
                    delay={index * 80}
                    as="li"
                  >
                    <Link
                      href={link.href}
                      className="group flex items-center gap-4 rounded-2xl bg-paper-50 p-5 ring-hairline-light transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-card"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-lime transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
                        <link.icon aria-hidden="true" className="size-5" strokeWidth={1.85} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[1rem] font-semibold tracking-[-0.015em] text-ink">
                          {link.title}
                        </span>
                        <span className="mt-1 block text-[0.84rem] leading-relaxed text-mist-600">
                          {link.description}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-mist-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CtaSection
        tone="navy"
        eyebrow="SuperMei"
        title="Já conhece a plataforma SuperMei?"
        description="Acesse a plataforma e reúna a gestão financeira e comercial do seu negócio em um único lugar."
        primary={{ label: "Acessar SuperMei", href: appHref }}
        secondary={{ label: "Conhecer a plataforma", href: "/#plataforma" }}
      />
    </>
  );
}
