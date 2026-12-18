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
};

const nodes: EcosystemNode[] = [
  { label: "Finanças", icon: Wallet },
  { label: "Clientes", icon: UserRound },
  { label: "Produtos", icon: Package },
  { label: "Estoque", icon: Boxes },
  { label: "Vendas", icon: ShoppingCart },
  { label: "Equipe", icon: Users },
  { label: "Fornecedores", icon: Handshake },
];

const ORBIT_RADIUS = 238;

/** Distribui as opções em órbita circular ao redor do hub central. */
const orbitNodes = nodes.map((node, index) => {
  const angle = -90 + (360 / nodes.length) * index;
  const radians = (angle * Math.PI) / 180;
  return {
    ...node,
    angle,
    x: Math.cos(radians) * ORBIT_RADIUS,
    y: Math.sin(radians) * ORBIT_RADIUS,
  };
});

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
      {/* brilho central */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.14] blur-[80px] animate-glow-pulse"
      />

      {/* anel externo tracejado girando junto com as opções */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[504px] w-[504px] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="orbit-spin h-full w-full rounded-full border border-dashed border-ink/[0.14]" />
      </div>

      {/* anel interno estático */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.06]"
      />

      {/* órbita infinita: linhas e opções giram ao redor do app */}
      <div className="orbit-spin pointer-events-none absolute left-1/2 top-1/2 h-0 w-0">
        {orbitNodes.map((node) => (
          <span
            key={`spoke-${node.label}`}
            aria-hidden="true"
            className="absolute left-[106px] top-0 h-px w-[134px] bg-gradient-to-r from-transparent via-ink/15 to-ink/30"
            style={{
              transform: `rotate(${node.angle}deg)`,
              transformOrigin: "-106px 0px",
            }}
          />
        ))}
        {orbitNodes.map((node) => (
          <div
            key={node.label}
            className="absolute flex h-0 w-0 items-center justify-center"
            style={{ left: `${node.x}px`, top: `${node.y}px` }}
          >
            <div className="orbit-counter">
              <NodePill node={node} />
            </div>
          </div>
        ))}
      </div>

      {/* hub central */}
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute left-1/2 top-1/2 h-[204px] w-[204px] -translate-x-1/2 -translate-y-1/2">
          <div className="orbit-spin-slow h-full w-full rounded-full border border-dashed border-ink/15" />
        </div>
        <Hub className="relative h-[168px] w-[168px]" />
      </div>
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
