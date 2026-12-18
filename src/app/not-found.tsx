import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.09] blur-[110px]"
      />
      <Container className="relative flex min-h-[62vh] flex-col items-center justify-center py-20 text-center sm:py-28">
        <p className="eyebrow justify-center text-lime">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
          Erro 404
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[3rem]">
          A página que você procura não foi encontrada.
        </h1>
        <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-mist-400">
          Verifique o endereço digitado ou utilize os atalhos abaixo para
          continuar navegando pelo site do SuperMei.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex h-[3.05rem] items-center justify-center gap-2 rounded-xl bg-lime px-6 text-[0.92rem] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Voltar ao início
          </Link>
          <Link
            href="/contato"
            className="group inline-flex h-[3.05rem] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 text-[0.92rem] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
          >
            Falar com a equipe
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
