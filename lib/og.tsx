// Imagens de compartilhamento (WhatsApp, Facebook, Google) e capas do blog, geradas no build
// com a marca Yankees: Inter Light + ExtraBold, azul #001E7F, cinza #8D8D8D e branco.
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const TAMANHO = { width: 1200, height: 630 };

const raiz = process.cwd();
const arquivo = (...p: string[]) => readFileSync(join(raiz, ...p));
const dataUrl = (tipo: string, ...p: string[]) => `data:${tipo};base64,${arquivo(...p).toString("base64")}`;

const fontes = () => [
  { name: "Inter", data: arquivo("assets", "og", "Inter-Light.ttf"), weight: 300 as const, style: "normal" as const },
  { name: "Inter", data: arquivo("assets", "og", "Inter-ExtraBold.ttf"), weight: 800 as const, style: "normal" as const },
];

const AZUL = "#001E7F";
const CINZA = "#8D8D8D";

/** Foto de Itapema com o nome Yankees: capa padrão do site. */
export function imagemPadrao(titulo = "Imóveis em Itapema, Porto Belo e Balneário Camboriú", apoio = "Há 13 anos conectando clientes de mais de 15 países ao litoral catarinense") {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Inter" }}>
        <img src={dataUrl("image/jpeg", "assets", "og", "hero.jpg")} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(180deg, rgba(0,12,60,.10) 0%, rgba(0,12,60,.30) 30%, rgba(0,20,95,.90) 66%, rgba(0,20,95,.96) 100%)" }} />
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 64, display: "flex", flexDirection: "column" }}>
          <img src={dataUrl("image/svg+xml", "public", "brand", "nome-branca.svg")} height={44} style={{ marginBottom: 28, objectFit: "contain", objectPosition: "left" }} />
          <div style={{ fontSize: 54, fontWeight: 800, color: "#fff", lineHeight: 1.08, letterSpacing: -1, maxWidth: 960 }}>{titulo}</div>
          <div style={{ fontSize: 26, fontWeight: 300, color: "rgba(255,255,255,.86)", marginTop: 18 }}>{apoio}</div>
        </div>
      </div>
    ),
    { ...TAMANHO, fonts: fontes() },
  );
}

/** Capa tipográfica de artigo do blog (cartões do /blog e compartilhamento). */
export function capaArtigo(titulo: string, categoria?: string | null) {
  const tam = titulo.length > 90 ? 46 : titulo.length > 60 ? 54 : 62;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: AZUL, fontFamily: "Inter" }}>
        <img src={dataUrl("image/svg+xml", "public", "brand", "mapa-pontilhado-branco.svg")} width={900} height={560} style={{ position: "absolute", left: 460, top: 40, opacity: 0.18 }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, padding: "64px 72px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 300, color: "#c9cde0", letterSpacing: 4, textTransform: "uppercase" }}>{categoria || "Blog Yankees"}</div>
          <div style={{ display: "flex", fontSize: tam, fontWeight: 800, color: "#fff", lineHeight: 1.1, letterSpacing: -1, maxWidth: 1000 }}>{titulo}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src={dataUrl("image/svg+xml", "public", "brand", "nome-branca.svg")} height={34} style={{ objectFit: "contain" }} />
            <div style={{ display: "flex", fontSize: 22, fontWeight: 300, color: CINZA }}>yankeesitapema.com.br</div>
          </div>
        </div>
      </div>
    ),
    { ...TAMANHO, fonts: fontes() },
  );
}
