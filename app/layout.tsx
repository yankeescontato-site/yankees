import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Revelar from "@/components/Revelar";
import Rastreio from "@/components/Rastreio";
import { Whats } from "@/components/Icones";
import { EMAIL, linkWhats } from "@/lib/imoveis";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yankeesitapema.com.br"),
  title: { default: "Yankees Negócios Imobiliários · Imóveis em Itapema, Porto Belo e BC", template: "%s · Yankees Itapema" },
  description:
    "Curadoria de apartamentos de alto padrão, lançamentos e pré-lançamentos em Itapema, Porto Belo e Balneário Camboriú. Há 13 anos atendendo clientes do Brasil e de mais de 15 países.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Yankees Itapema" },
  twitter: { card: "summary_large_image" },
};

// Ficha da imobiliária para o Google (painel lateral e buscas locais).
const ORGANIZACAO = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://www.yankeesitapema.com.br/#yankees",
  name: "Yankees Negócios Imobiliários",
  alternateName: "Yankees Itapema",
  url: "https://www.yankeesitapema.com.br/",
  logo: "https://www.yankeesitapema.com.br/icone-512.png",
  image: "https://www.yankeesitapema.com.br/opengraph-image",
  description: "Imobiliária em Itapema/SC com curadoria de lançamentos, pré-lançamentos e imóveis prontos em Itapema, Porto Belo e Balneário Camboriú. CRECI 4977-J.",
  telephone: "+55-47-3430-0636",
  email: EMAIL,
  address: { "@type": "PostalAddress", streetAddress: "Rua 204, nº 35, sala 2001, Edf. Ciprianos", addressLocality: "Itapema", addressRegion: "SC", addressCountry: "BR" },
  areaServed: ["Itapema", "Porto Belo", "Balneário Camboriú"].map((name) => ({ "@type": "City", name })),
  contactPoint: { "@type": "ContactPoint", telephone: "+55-47-99773-8377", contactType: "sales", availableLanguage: ["Portuguese", "English", "Spanish"] },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
  sameAs: ["https://www.instagram.com/yankeesitapema/", "https://www.youtube.com/@YankeesImoveis"],
  identifier: { "@type": "PropertyValue", name: "CRECI", value: "4977-J" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} tema-claro`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZACAO) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="whats-flutuante" href={linkWhats("Olá! Vim pelo site da Yankees.")} target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
          <Whats />
        </a>
        <Revelar />
        <Rastreio />
      </body>
    </html>
  );
}
