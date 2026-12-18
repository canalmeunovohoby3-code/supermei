/**
 * SISTEMA DE IMAGENS E MOCKUPS
 * ------------------------------------------------------------
 * Cada espaço de imagem do site é registrado aqui.
 * Para substituir um placeholder pela imagem real:
 *   1. Coloque o arquivo em /public/images/app/ (ex.: /public/images/app/home-hero.png)
 *   2. Informe o caminho em `src` (ex.: src: "/images/app/home-hero.png")
 *   3. Ajuste `fit` ("cover" ou "contain") e `position` (ex.: "center 20%")
 * A proporção recomendada está em `ratio`. Os componentes cuidam do
 * enquadramento sem distorcer a imagem.
 */

export type ImageSlotKey =
  | "homeHero"
  | "homeFinance"
  | "homeCommercialA"
  | "homeCommercialB"
  | "homePro"
  | "financeHero"
  | "financeTransactions"
  | "financeCashflow"
  | "financeHistory"
  | "financeReports"
  | "commercialHero"
  | "commercialClients"
  | "commercialProducts"
  | "commercialSales"
  | "commercialProfit"
  | "proHero"
  | "proSellers"
  | "proStock"
  | "proSales"
  | "clubHero"
  | "clubOffer1"
  | "clubOffer2"
  | "clubOffer3"
  | "clubOffer4"
  | "clubOffer5"
  | "clubSupplier1"
  | "clubSupplier2"
  | "clubSupplier3"
  | "clubSupplier4";

export type ImageSlot = {
  /** Caminho da imagem em /public. Vazio = placeholder elegante. */
  src: string;
  alt: string;
  /** Nome exibido no placeholder durante o desenvolvimento. */
  label: string;
  /** Código de referência do espaço de imagem. */
  code: string;
  /** Proporção recomendada, ex.: "9 / 19", "16 / 10", "4 / 3". */
  ratio: string;
  /** Ajuste da imagem dentro do espaço. */
  fit: "cover" | "contain";
  /** object-position, ex.: "center top". */
  position: string;
  /** Dimensão sugerida em pixels para orientar a captura. */
  suggestedSize: string;
};

const slot = (data: ImageSlot): ImageSlot => data;

export const imageSlots: Record<ImageSlotKey, ImageSlot> = {
  homeHero: slot({
    src: "/images/app/home-hero.jpg",
    alt: "Tela inicial do aplicativo SuperMei com visão financeira",
    label: "Tela inicial do aplicativo",
    code: "IMG-HOME-01",
    ratio: "9 / 19",
    fit: "cover",
    position: "center",
    suggestedSize: "1080 × 2280 px",
  }),
  homeFinance: slot({
    src: "/images/app/home-painel-financeiro.jpg",
    alt: "Painel financeiro e relatórios do SuperMei em um notebook",
    label: "Painel financeiro",
    code: "IMG-HOME-02",
    ratio: "16 / 10",
    fit: "cover",
    position: "center",
    suggestedSize: "1600 × 1000 px",
  }),
  homeCommercialA: slot({
    src: "/images/app/home-vendas.jpg",
    alt: "Tela de pagamentos recebidos do aplicativo SuperMei",
    label: "Vendas e recebimentos",
    code: "IMG-HOME-03",
    ratio: "9 / 19",
    fit: "cover",
    position: "center",
    suggestedSize: "1080 × 2280 px",
  }),
  homeCommercialB: slot({
    src: "/images/app/home-graficos.jpg",
    alt: "Gráficos e indicadores do SuperMei no celular",
    label: "Gráficos e indicadores",
    code: "IMG-HOME-04",
    ratio: "9 / 19",
    fit: "cover",
    position: "center",
    suggestedSize: "1080 × 2280 px",
  }),
  homePro: slot({
    src: "/images/app/home-painel-equipe.jpg",
    alt: "Painel da equipe e visão do SuperMei Pro no aplicativo",
    label: "Painel da equipe — SuperMei Pro",
    code: "IMG-HOME-05",
    ratio: "16 / 10",
    fit: "cover",
    position: "center",
    suggestedSize: "1600 × 1000 px",
  }),
  financeHero: slot({
    src: "",
    alt: "Visão geral do painel financeiro do SuperMei",
    label: "Painel financeiro — visão geral",
    code: "IMG-FIN-01",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  financeTransactions: slot({
    src: "",
    alt: "Tela de receitas e despesas do SuperMei",
    label: "Receitas e despesas",
    code: "IMG-FIN-02",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  financeCashflow: slot({
    src: "",
    alt: "Tela de fluxo de caixa do SuperMei",
    label: "Fluxo de caixa",
    code: "IMG-FIN-03",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  financeHistory: slot({
    src: "",
    alt: "Tela de histórico financeiro do SuperMei",
    label: "Histórico financeiro",
    code: "IMG-FIN-04",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  financeReports: slot({
    src: "",
    alt: "Tela de indicadores e relatórios do SuperMei",
    label: "Indicadores e relatórios",
    code: "IMG-FIN-05",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  commercialHero: slot({
    src: "",
    alt: "Visão geral da gestão comercial do SuperMei",
    label: "Gestão comercial — visão geral",
    code: "IMG-COM-01",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  commercialClients: slot({
    src: "",
    alt: "Tela de clientes do SuperMei",
    label: "Clientes",
    code: "IMG-COM-02",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  commercialProducts: slot({
    src: "",
    alt: "Tela de produtos e estoque do SuperMei",
    label: "Produtos e estoque",
    code: "IMG-COM-03",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  commercialSales: slot({
    src: "",
    alt: "Tela de vendas e recebimentos do SuperMei",
    label: "Vendas e recebimentos",
    code: "IMG-COM-04",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  commercialProfit: slot({
    src: "",
    alt: "Tela de estimativas de lucro e retiradas do SuperMei",
    label: "Estimativas de lucro e retiradas",
    code: "IMG-COM-05",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  proHero: slot({
    src: "",
    alt: "Painel do SuperMei Pro com a visão da equipe",
    label: "SuperMei Pro — visão da equipe",
    code: "IMG-PRO-01",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  proSellers: slot({
    src: "",
    alt: "Tela de cadastro e gestão de vendedores",
    label: "Vendedores e links de acesso",
    code: "IMG-PRO-02",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  proStock: slot({
    src: "",
    alt: "Tela de estoque individual por vendedor",
    label: "Estoque por vendedor",
    code: "IMG-PRO-03",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  proSales: slot({
    src: "",
    alt: "Tela de vendas e recebimentos da equipe",
    label: "Vendas e recebimentos da equipe",
    code: "IMG-PRO-04",
    ratio: "4 / 3",
    fit: "cover",
    position: "center top",
    suggestedSize: "1200 × 900 px",
  }),
  clubHero: slot({
    src: "",
    alt: "Vitrine do Clube de Fornecedores do SuperMei",
    label: "Clube de Fornecedores — vitrine",
    code: "IMG-CLUB-01",
    ratio: "16 / 10",
    fit: "cover",
    position: "center top",
    suggestedSize: "1600 × 1000 px",
  }),
  clubOffer1: slot({
    src: "",
    alt: "Espaço para imagem de oferta em destaque",
    label: "Oferta em destaque 01",
    code: "IMG-CLUB-02",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubOffer2: slot({
    src: "",
    alt: "Espaço para imagem de oferta em destaque",
    label: "Oferta em destaque 02",
    code: "IMG-CLUB-03",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubOffer3: slot({
    src: "",
    alt: "Espaço para imagem de oferta em destaque",
    label: "Oferta em destaque 03",
    code: "IMG-CLUB-04",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubOffer4: slot({
    src: "",
    alt: "Espaço para imagem de oferta em destaque",
    label: "Oferta em destaque 04",
    code: "IMG-CLUB-09",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubOffer5: slot({
    src: "",
    alt: "Espaço para imagem de oferta em destaque",
    label: "Oferta em destaque 05",
    code: "IMG-CLUB-10",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubSupplier1: slot({
    src: "",
    alt: "Espaço para imagem de fornecedor",
    label: "Fornecedor 01",
    code: "IMG-CLUB-05",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubSupplier2: slot({
    src: "",
    alt: "Espaço para imagem de fornecedor",
    label: "Fornecedor 02",
    code: "IMG-CLUB-06",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubSupplier3: slot({
    src: "",
    alt: "Espaço para imagem de fornecedor",
    label: "Fornecedor 03",
    code: "IMG-CLUB-07",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
  clubSupplier4: slot({
    src: "",
    alt: "Espaço para imagem de fornecedor",
    label: "Fornecedor 04",
    code: "IMG-CLUB-08",
    ratio: "4 / 3",
    fit: "cover",
    position: "center",
    suggestedSize: "800 × 600 px",
  }),
};
