import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { URL_DO_SITE } from "./lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_DO_SITE),
  alternates: { canonical: "/" },
  title: "NARA · Núcleo de Análise e Recursos Analíticos",
  description:
    "Grupo de pesquisa aplicada em ciência de dados e engenharia de software do LEA · UEMA. Projetos, pesquisas e materiais abertos sobre o Maranhão.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
