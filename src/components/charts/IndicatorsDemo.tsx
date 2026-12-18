"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Gráficos ilustrativos (dados fictícios de demonstração).
 * Nenhum número representa resultados reais de usuários.
 * As animações contínuas simulam um painel em funcionamento.
 */

const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
const entries = [68, 92, 80, 118, 102, 128];
const exits = [54, 66, 84, 72, 90, 96];

function EntriesExitsChart() {
  const baseY = 160;
  const startX = 42;
  const group = 47;

  return (
    <svg
      viewBox="0 0 340 192"
      role="img"
      aria-label="Gráfico ilustrativo de barras comparando entradas e saídas em seis meses"
      className="h-auto w-full"
    >
      {[0, 1, 2, 3, 4].map((line) => {
        const y = 40 + line * 30;
        return (
          <line
            key={line}
            x1="30"
            x2="330"
            y1={y}
            y2={y}
            stroke="rgba(1,9,28,0.07)"
            strokeWidth="1"
          />
        );
      })}

      {months.map((month, index) => {
        const x = startX + index * group;
        const entryH = entries[index];
        const exitH = exits[index];
        return (
          <g key={month}>
            <rect
              className="chart-bar"
              style={{ animationDelay: `${-0.34 * index}s` }}
              x={x}
              y={baseY - entryH}
              width="11"
              height={entryH}
              rx="3.5"
              fill="#BAFD02"
            />
            <rect
              className="chart-bar chart-bar--exit"
              style={{ animationDelay: `${-0.46 * index - 0.22}s` }}
              x={x + 15}
              y={baseY - exitH}
              width="11"
              height={exitH}
              rx="3.5"
              fill="#8FA3BB"
            />
            <text
              x={x + 13}
              y={baseY + 19}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="500"
              fill="#5F7288"
              fontFamily="var(--font-sans)"
            >
              {month}
            </text>
          </g>
        );
      })}

      <line
        x1="30"
        x2="330"
        y1={baseY}
        y2={baseY}
        stroke="rgba(1,9,28,0.14)"
        strokeWidth="1"
      />
    </svg>
  );
}

function HealthGauge({ value }: { value: number }) {
  const arc = "M 24 106 A 76 76 0 0 1 176 106";
  const angle = Math.PI * (1 - value / 100);
  const dotX = 100 + 76 * Math.cos(angle);
  const dotY = 106 - 76 * Math.sin(angle);

  return (
    <svg
      viewBox="0 0 200 128"
      role="img"
      aria-label={`Indicador ilustrativo de saúde financeira marcando ${value} de 100`}
      className="h-auto w-full max-w-[220px]"
    >
      <path
        d={arc}
        fill="none"
        stroke="#E4E9F0"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d={arc}
        fill="none"
        stroke="#BAFD02"
        strokeWidth="14"
        strokeLinecap="round"
        pathLength={100}
        style={{
          strokeDasharray: `${value} 100`,
          transition: "stroke-dasharray 1.8s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
      <circle
        cx="0"
        cy="0"
        r="4"
        fill="#01091C"
        opacity="0.85"
        style={{
          transform: `translate(${dotX}px, ${dotY}px)`,
          transition: "transform 1.8s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
      <text
        x="100"
        y="92"
        textAnchor="middle"
        fontSize="30"
        fontWeight="700"
        fill="#01091C"
        fontFamily="var(--font-display)"
        letterSpacing="-1"
      >
        {value}
      </text>
      <text
        x="100"
        y="106"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="500"
        fill="#5F7288"
        fontFamily="var(--font-sans)"
      >
        de 100
      </text>
      <text
        x="28"
        y="122"
        fontSize="8"
        fontWeight="500"
        fill="#7E92A9"
        fontFamily="var(--font-sans)"
      >
        Baixo
      </text>
      <text
        x="172"
        y="122"
        textAnchor="end"
        fontSize="8"
        fontWeight="500"
        fill="#7E92A9"
        fontFamily="var(--font-sans)"
      >
        Alto
      </text>
    </svg>
  );
}

const expenseSegments = [
  { label: "Insumos", value: 38, color: "#BAFD02", offset: 0 },
  { label: "Operação", value: 27, color: "#9DAFC3", offset: 38 },
  { label: "Pessoal", value: 20, color: "#31507C", offset: 65 },
  { label: "Outros", value: 15, color: "#DCE3EC", offset: 85 },
];

function ExpensesDonut() {
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
      <svg
        viewBox="0 0 160 160"
        role="img"
        aria-label="Gráfico ilustrativo de distribuição de despesas por categoria"
        className="h-auto w-36 shrink-0"
      >
        <circle
          cx="80"
          cy="80"
          r="56"
          fill="none"
          stroke="#F0F3F7"
          strokeWidth="22"
        />
        <g className="chart-donut-ring">
          {expenseSegments.map((segment) => (
            <circle
              key={segment.label}
              cx="80"
              cy="80"
              r="56"
              fill="none"
              stroke={segment.color}
              strokeWidth="22"
              pathLength={100}
              strokeDasharray={`${segment.value - 1.4} ${100 - segment.value + 1.4}`}
              strokeDashoffset={-segment.offset}
            />
          ))}
        </g>
        <text
          x="80"
          y="78"
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          fill="#01091C"
          fontFamily="var(--font-display)"
        >
          Despesas
        </text>
        <text
          x="80"
          y="91"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="500"
          fill="#7E92A9"
          fontFamily="var(--font-sans)"
        >
          exemplo
        </text>
      </svg>

      <ul className="w-full space-y-2.5">
        {expenseSegments.map((segment) => (
          <li
            key={segment.label}
            className="flex items-center justify-between gap-3 text-[0.78rem]"
          >
            <span className="flex items-center gap-2 text-ink/80">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-sm"
                style={{ backgroundColor: segment.color }}
              />
              {segment.label}
            </span>
            <span className="font-semibold tabular-nums text-ink">
              {segment.value}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DemoBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/[0.08] bg-paper-100 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-mist-600">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-lime-600"
      />
      Exemplo ilustrativo
    </span>
  );
}

const gaugeSequence = [72, 76, 69, 74];

export function IndicatorsDemo() {
  const [gaugeIndex, setGaugeIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGaugeIndex((index) => (index + 1) % gaugeSequence.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Entradas e saídas */}
        <Reveal variant="left" className="h-full lg:col-span-5">
        <div className="h-full rounded-2xl bg-white p-5 shadow-card ring-hairline-light sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-[1.02rem] font-semibold tracking-[-0.02em] text-ink">
                Entradas e saídas
              </h3>
              <p className="mt-1 text-[0.78rem] text-mist-600">
                Comparativo por período
              </p>
            </div>
            <DemoBadge />
          </div>
          <div className="mt-5 flex items-center gap-4 text-[0.72rem] font-medium text-mist-600">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-sm bg-lime" />
              Entradas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-sm bg-[#8FA3BB]" />
              Saídas
            </span>
          </div>
          <div className="mt-2">
            <EntriesExitsChart />
          </div>
        </div>
        </Reveal>

        {/* Saúde financeira */}
        <Reveal variant="zoom" delay={120} className="h-full lg:col-span-3">
        <div className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-card ring-hairline-light sm:p-6">
          <div>
            <h3 className="font-display text-[1.02rem] font-semibold tracking-[-0.02em] text-ink">
              Saúde financeira
            </h3>
            <p className="mt-1 text-[0.78rem] text-mist-600">
              Indicador consolidado
            </p>
          </div>
          <div className="flex flex-1 items-center justify-center py-6">
            <HealthGauge value={gaugeSequence[gaugeIndex]} />
          </div>
          <div className="flex justify-center">
            <DemoBadge />
          </div>
        </div>
        </Reveal>

        {/* Distribuição de despesas */}
        <Reveal variant="right" delay={240} className="h-full lg:col-span-4">
        <div className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-card ring-hairline-light sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-[1.02rem] font-semibold tracking-[-0.02em] text-ink">
                Distribuição de despesas
              </h3>
              <p className="mt-1 text-[0.78rem] text-mist-600">
                Por categoria
              </p>
            </div>
            <DemoBadge />
          </div>
          <div className="flex flex-1 items-center py-5">
            <ExpensesDonut />
          </div>
        </div>
        </Reveal>
      </div>

      <p className="mt-5 text-center text-[0.75rem] text-mist-600">
        Os gráficos acima são demonstrações visuais com dados ilustrativos e não
        representam resultados reais de usuários.
      </p>
    </div>
  );
}
