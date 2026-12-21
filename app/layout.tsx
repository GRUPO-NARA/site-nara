import type { Metadata } from "next";
import { Geist_Mono, Krona_One, Poppins } from "next/font/google";
import "./globals.css";
import { URL_DO_SITE } from "./lib/site";

/** Fonte auxiliar da marca: todo o texto corrido, botões e menus. */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

/**
 * Fonte larga dos títulos. O manual da marca usa Mortend Bold (paga).
 * Quando o grupo tiver a licença, coloque o arquivo em app/fontes/ e troque por:
 *   import localFont from "next/font/local"
 *   const titulo = localFont({ src: "./fontes/Mortend-Bold.woff2", variable: "--font-titulo" })
 */
const titulo = Krona_One({
  variable: "--font-titulo",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const descricao =
  "Tecnologia e análise de dados: sistemas sob encomenda, painéis de dados e sites. Núcleo de pesquisa aplicada em São Luís (MA).";

export const metadata: Metadata = {
  metadataBase: new URL(URL_DO_SITE),
  alternates: { canonical: "/" },
  title: "NARA · Tecnologia e análise de dados",
  description: descricao,
  openGraph: {
    title: "NARA · Tecnologia e análise de dados",
    description: descricao,
    url: "/",
    siteName: "NARA",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${poppins.variable} ${titulo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
