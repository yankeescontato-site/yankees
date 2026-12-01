import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import FormGuia from "@/components/FormGuia";

// Página do QR code do flyer de rua: cadastro (nome, WhatsApp, cidade) → lead no Lapel → download do guia.
// O guia entra em public/guia/como-investir.pdf. Sem o arquivo, a página promete o envio pelo WhatsApp.
const ARQUIVO = "/guia/como-investir.pdf";
const temPdf = existsSync(join(process.cwd(), "public", ARQUIVO));

export const metadata: Metadata = {
  title: "Guia grátis: como investir em imóveis no litoral",
  description: "Cadastre-se e receba grátis o guia da Yankees sobre como investir em imóveis em Itapema e região.",
  robots: { index: false, follow: false },
};

// Tópicos do Manual do Investidor de Imóveis (public/guia/como-investir.pdf).
const ITENS = [
  "Como escolher a estratégia antes de escolher o imóvel",
  "O que os dados de Itapema e Porto Belo dizem hoje",
  "Pronto ou na planta: as contas para comparar",
  "Ficha de decisão para usar antes da proposta",
];

export default function Guia() {
  return (
    <section className="aviso guia">
      <img className="aviso-mapa" src="/brand/mapa-pontilhado-azul.svg" alt="" aria-hidden="true" />
      <div className="wrap guia-grid">
        <div className="guia-intro">
          <span className="eyebrow sobe">Guia gratuito · Yankees</span>
          <h1 className="display guia-titulo sobe d1">
            Como <b>investir</b> em imóveis no litoral.
          </h1>
          <p className="lead sobe d2">
            O guia que o diretor da Yankees preparou a partir de 13 anos vendendo imóveis em Itapema, Porto Belo e Balneário Camboriú.
          </p>
        </div>
        <div className="guia-form sobe d2">
          <FormGuia pdf={temPdf ? ARQUIVO : null} />
        </div>
        <ul className="guia-itens sobe d2">
          {ITENS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
