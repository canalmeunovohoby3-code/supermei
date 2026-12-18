import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SuperMei — Gestão financeira e comercial para o seu negócio",
    template: "%s | SuperMei",
  },
  description: siteConfig.description,
  applicationName: "SuperMei",
  keywords: [
    "SuperMei",
    "gestão financeira",
    "gestão comercial",
    "controle de vendas",
    "fluxo de caixa",
    "controle de estoque",
    "gestão de equipe",
    "clube de fornecedores",
    "plataforma para MEI",
  ],
  authors: [{ name: "SuperMei" }],
  creator: "SuperMei",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "SuperMei",
    title: "SuperMei — Gestão financeira e comercial para o seu negócio",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "SuperMei — Gestão financeira e comercial para o seu negócio",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#01091C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-ink font-sans text-mist-300">
        <a
          href="#conteudo"
          className="sr-only z-[100] rounded-lg bg-lime px-4 py-3 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Ir para o conteúdo
        </a>
        <ScrollProgress />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
