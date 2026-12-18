import {
  Boxes,
  Handshake,
  Package,
  ShoppingCart,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type EcosystemNode = {
  label: string;
  icon: LucideIcon;
  /** posição em % para o diagrama desktop */
  left: string;
  top: string;
};

const nodes: EcosystemNode[] = [
  { label: "Finanças", icon: Wallet, left: "20%", top: "28%" },
  { label: "Clientes", icon: UserRound, left: "50%", top: "12%" },
  { label: "Produtos", icon: Package, left: "78%", top: "26%" },
  { label: "Estoque", icon: Boxes, left: "86%", top: "60%" },
  { label: "Vendas", icon: ShoppingCart, left: "68%", top: "83%" },
  { label: "Equipe", icon: Users, left: "34%", top: "84%" },
  { label: "Fornecedores", icon: Handshake, left: "14%", top: "60%" },
];

const connections = [
  "M460 270 Q330 190 200 164",
  "M460 270 Q440 165 460 92",
  "M460 270 Q600 180 702 150",
  "M460 270 Q640 280 766 318",
  "M460 270 Q560 380 618 430",
  "M460 270 Q380 380 336 438",
  "M460 270 Q290 292 162 318",
];

function Hub({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-full bg-ink text-center shadow-[0_30px_80px_-25px_rgba(1,9,28,0.6)] ring-[6px] ring-white ${className}`}
    >
      <span className="font-display text-[1.15rem] font-bold leading-none tracking-[-0.045em]">
        <span className="text-white">SUPER</span>
        <span className="text-lime">MEI</span>
      </span>
      <span className="mt-2 text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-mist-400">
        Ecossistema
      </span>
    </div>
  );
}

function NodePill({ node }: { node: EcosystemNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-card ring-hairline-light">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-lime">
        <node.icon aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
      </span>
      <span className="whitespace-nowrap text-[0.8rem] font-semibold tracking-[-0.01em] text-ink">
        {node.label}
      </span>
    </span>
  );
}

function DesktopDiagram() {
  return (
    <div className="relative mx-auto hidden h-[540px] w-full max-w-[920px] lg:block">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.14] blur-[80px] animate-glow-pulse"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 920 540"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <ellipse
          cx="460"
          cy="270"
          rx="352"
          ry="212"
          stroke="rgba(1,9,28,0.09)"
          strokeDasharray="3 8"
          strokeWidth="1"
          className="animate-spin-slow"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <circle
          cx="460"
          cy="270"
          r="118"
          stroke="rgba(1,9,28,0.07)"
          strokeWidth="1"
        />
        {connections.map((path) => (
          <path
            key={path}
            d={path}
            stroke="rgba(95,114,136,0.45)"
            strokeWidth="1.3"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* hub central */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute left-1/2 top-1/2 h-[204px] w-[204px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/15" />
        <Hub className="relative h-[168px] w-[168px]" />
      </div>

      {nodes.map((node) => (
        <div
          key={node.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: node.left, top: node.top }}
        >
          <NodePill node={node} />
        </div>
      ))}
    </div>
  );
}

function MobileDiagram() {
  return (
    <div className="flex flex-col items-center lg:hidden">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.16] blur-[50px]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[184px] w-[184px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/15"
        />
        <Hub className="relative h-[148px] w-[148px]" />
      </div>
      <span
        aria-hidden="true"
        className="mt-5 h-8 w-px bg-gradient-to-b from-ink/20 to-transparent"
      />
      <ul className="grid w-full max-w-md grid-cols-2 gap-2.5 sm:max-w-xl sm:grid-cols-3">
        {nodes.map((node) => (
          <li key={node.label} className="flex justify-center">
            <NodePill node={node} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Ecosystem() {
  return (
    <section className="relative overflow-hidden bg-paper-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
      />
      <Container className="relative py-20 sm:py-24 lg:py-28">
        <SectionHeading
          tone="light"
          align="center"
          variant="zoom"
          eyebrow="Ecossistema SuperMei"
          title="Tudo conectado. Mais controle para você."
          description="Finanças, clientes, produtos, estoque, vendas, equipe e fornecedores fazem parte da mesma rotina. No SuperMei, tudo isso está reunido em um único ambiente."
        />

        <Reveal variant="clip" delay={140} className="mt-12 sm:mt-16">
          <DesktopDiagram />
          <MobileDiagram />
        </Reveal>
      </Container>
    </section>
  );
}
