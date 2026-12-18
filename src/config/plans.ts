/**
 * CONFIGURAÇÃO DA PÁGINA DE PLANOS
 * ------------------------------------------------------------
 * Os planos, preços e condições comerciais ainda não foram definidos.
 * Quando forem confirmados, preencha a lista `plans` abaixo.
 * Enquanto a lista estiver vazia, a página exibe uma estrutura de
 * cards com espaços reservados, sem nenhum valor ou nome inventado.
 *
 * Exemplo de preenchimento:
 * {
 *   name: "Nome oficial do plano",
 *   description: "Descrição curta do plano.",
 *   price: "R$ 00,00",
 *   period: "/mês",
 *   highlight: false,
 *   badge: "",
 *   features: ["Recurso confirmado 1", "Recurso confirmado 2"],
 *   ctaLabel: "Começar agora",
 *   ctaHref: "/contato",
 * }
 */

export type Plan = {
  name: string;
  description: string;
  price: string;
  period: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
};

export type PlanPlaceholder = {
  index: string;
  highlight?: boolean;
};

export const plansConfig: {
  heroTitle: string;
  heroDescription: string;
  plans: Plan[];
  placeholderCount: number;
  placeholderHighlights: boolean[];
  note: string;
} = {
  heroTitle: "Conheça as modalidades do SuperMei.",
  heroDescription:
    "A estrutura de planos do SuperMei está sendo definida. Em breve, esta página apresentará as modalidades disponíveis, os valores e as condições comerciais de cada opção.",
  plans: [],
  placeholderCount: 3,
  placeholderHighlights: [false, true, false],
  note: "Os nomes dos planos, valores, períodos de cobrança e recursos de cada modalidade serão publicados aqui após a definição comercial. Fale com a equipe para conhecer as condições atuais.",
};
