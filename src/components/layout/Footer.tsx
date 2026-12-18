import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { footerNav, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-lime/[0.06] blur-[110px]"
      />

      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-mist-400">
              O SuperMei reúne ferramentas de gestão financeira e comercial para
              ajudar quem empreende a organizar o negócio, acompanhar resultados
              e encontrar novas oportunidades de crescimento.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={contact.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram do SuperMei: ${contact.instagram.display}`}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-[0.78rem] font-medium text-mist-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 hover:text-lime"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp do SuperMei: ${contact.whatsapp.display}`}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-[0.78rem] font-medium text-mist-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 hover:text-lime"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp
              </a>
              <a
                href={contact.email.href}
                aria-label={`E-mail do SuperMei: ${contact.email.display}`}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-[0.78rem] font-medium text-mist-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 hover:text-lime"
              >
                <Mail aria-hidden="true" className="size-4" />
                E-mail
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-mist-500">Plataforma</p>
            <ul className="mt-5 space-y-3">
              {footerNav.plataforma.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-[0.88rem] text-mist-300 transition-colors hover:text-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow text-mist-500">Contato</p>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl text-[0.88rem] text-mist-300 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime/[0.08] text-lime ring-1 ring-lime/15">
                    <MessageCircle aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-mist-500">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 font-medium">
                      {contact.whatsapp.display}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.email.href}
                  className="group flex items-start gap-3 rounded-xl text-[0.88rem] text-mist-300 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime/[0.08] text-lime ring-1 ring-lime/15">
                    <Mail aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-mist-500">
                      E-mail
                    </span>
                    <span className="mt-0.5 block break-all font-medium">
                      {contact.email.display}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl text-[0.88rem] text-mist-300 transition-colors hover:text-white"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime/[0.08] text-lime ring-1 ring-lime/15">
                    <InstagramIcon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[0.7rem] uppercase tracking-[0.16em] text-mist-500">
                      Instagram
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 font-medium">
                      {contact.instagram.display}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] py-6 text-[0.74rem] text-mist-500 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.legalName}. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />
            Gestão financeira e comercial para quem empreende.
          </p>
        </div>
      </Container>
    </footer>
  );
}
