/**
 * CONFIGURAÇÃO CENTRAL DO SITE SUPERMEI
 * ------------------------------------------------------------
 * Edite este arquivo para atualizar dados que se repetem em todas
 * as páginas: endereço do aplicativo, logo oficial, links de
 * contato e estrutura de navegação.
 */

export type AppIcon =
  | "finance"
  | "commercial"
  | "pro"
  | "club";

export type NavChild = {
  label: string;
  href: string;
  description: string;
  icon: AppIcon;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

export const siteConfig = {
  name: "SuperMei",
  legalName: "SuperMei",
  tagline: "Gestão financeira e comercial para quem empreende.",
  description:
    "O SuperMei reúne gestão financeira, gestão comercial, gestão de equipes e clube de fornecedores em uma única plataforma para o seu negócio.",

  /**
   * ENDEREÇO DO APLICATIVO
   * Preencha com a URL oficial de acesso, por exemplo:
   * appUrl: "https://app.seudominio.com.br"
   * Enquanto estiver vazio, os botões "Acessar SuperMei" direcionam
   * para a página de contato.
   */
  appUrl: "",

  /**
   * LOGOTIPO OFICIAL
   * Arquivo oficial posicionado em /public/images/brand/logo.png.
   * Para trocar a logo, substitua o arquivo ou altere o caminho abaixo.
   * Se `logoSrc` ficar vazio, o site exibe a representação tipográfica SUPERMEI.
   */
  logoSrc: "/images/brand/logo.png",
  logoAlt: "SuperMei — Gestão Financeira",
  logoWidth: 1000,
  logoHeight: 250,

  contact: {
    whatsapp: {
      label: "WhatsApp",
      display: "+55 18 99157-3074",
      href: "https://wa.me/5518991573074",
    },
    email: {
      label: "E-mail",
      display: "suporte.supermei@gmail.com",
      href: "mailto:suporte.supermei@gmail.com",
    },
    instagram: {
      label: "Instagram",
      display: "@supermei.app",
      href: "https://www.instagram.com/supermei.app/",
    },
  },
} as const;

export const appHref: string = siteConfig.appUrl || "/contato";

export const platformNav: NavChild[] = [
  {
    label: "Gestão Financeira",
    href: "/gestao-financeira",
    description: "Receitas, despesas, fluxo de caixa e indicadores.",
    icon: "finance",
  },
  {
    label: "Gestão Comercial",
    href: "/gestao-comercial",
    description: "Clientes, produtos, estoque, vendas e recebimentos.",
    icon: "commercial",
  },
  {
    label: "SuperMei Pro",
    href: "/supermei-pro",
    description: "Gestão de vendedores, equipe e resultados.",
    icon: "pro",
  },
  {
    label: "Clube de Fornecedores",
    href: "/clube-de-fornecedores",
    description: "Fornecedores, produtos e novas oportunidades.",
    icon: "club",
  },
];

export const mainNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Plataforma", children: platformNav },
  { label: "SuperMei Pro", href: "/supermei-pro" },
  { label: "Clube de Fornecedores", href: "/clube-de-fornecedores" },
  { label: "Planos", href: "/planos" },
  { label: "Contato", href: "/contato" },
];

export const footerNav = {
  plataforma: [
    { label: "Gestão Financeira", href: "/gestao-financeira" },
    { label: "Gestão Comercial", href: "/gestao-comercial" },
    { label: "SuperMei Pro", href: "/supermei-pro" },
    { label: "Clube de Fornecedores", href: "/clube-de-fornecedores" },
    { label: "Planos", href: "/planos" },
    { label: "Contato", href: "/contato" },
  ],
  institucional: [
    { label: "Início", href: "/" },
    { label: "Conhecer a plataforma", href: "/#plataforma" },
    { label: "Falar com a equipe", href: "/contato" },
  ],
};
