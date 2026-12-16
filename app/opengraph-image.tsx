import { TAMANHO, imagemPadrao } from "@/lib/og";

// Imagem que aparece ao compartilhar o site (WhatsApp, Facebook, LinkedIn).
// Vale para todas as páginas que não definem a própria (imóveis e artigos definem).
export const alt = "Yankees Negócios Imobiliários: imóveis em Itapema, Porto Belo e Balneário Camboriú";
export const size = TAMANHO;
export const contentType = "image/png";

export default function Imagem() {
  return imagemPadrao();
}
