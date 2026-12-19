import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { FinanceHighlight } from "@/components/home/FinanceHighlight";
import { IndicatorsSection } from "@/components/home/IndicatorsSection";
import { CommercialSection } from "@/components/home/CommercialSection";
import { ProSection } from "@/components/home/ProSection";
import { ClubSection } from "@/components/home/ClubSection";
import { Ecosystem } from "@/components/home/Ecosystem";
import { CtaSection } from "@/components/sections/CtaSection";
import { FinanceContent } from "@/components/areas/FinanceContent";
import { CommercialContent } from "@/components/areas/CommercialContent";
import { ProContent } from "@/components/areas/ProContent";
import { ClubContent } from "@/components/areas/ClubContent";
import { PlansContent } from "@/components/areas/PlansContent";
import { appHref } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "SuperMei — Gestão financeira e comercial para o seu negócio",
  },
  description:
    "Organize suas finanças, controle suas vendas, gerencie seus clientes e encontre novas oportunidades para crescer. Tudo em uma única plataforma.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />

      {/* Gestão Financeira */}
      <FinanceHighlight />
      <IndicatorsSection />
      <FinanceContent />

      {/* Gestão Comercial */}
      <CommercialSection />
      <CommercialContent />

      {/* SuperMei Pro */}
      <ProSection />
      <ProContent />

      {/* Clube de Fornecedores */}
      <ClubSection />
      <ClubContent />

      {/* Planos */}
      <PlansContent />

      <Ecosystem />

      <CtaSection
        tone="lime"
        eyebrow="Comece agora"
        title="Comece a organizar seu negócio com mais inteligência."
        description="Tenha suas ferramentas de gestão financeira e comercial reunidas em uma única plataforma."
        primary={{ label: "Conhecer o SuperMei", href: "/#plataforma" }}
        secondary={{ label: "Acessar plataforma", href: appHref }}
      />
    </>
  );
}
