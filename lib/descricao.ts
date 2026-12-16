// Descrições que vieram do painel antigo (OAWEB) são listas cruas: "+ Suítes: [1]", "Living",
// "Área Útil (Privativa) (m²) *: [65,94]". Aqui elas viram uma ficha legível e o site monta
// um texto curto para o Google a partir dos dados do imóvel.
import { STATUS, preco, tituloBonito, type Imovel } from "./base";

/** A descrição é a lista antiga do painel, e não um texto escrito? */
export const ehFichaAntiga = (d: string) => (d.match(/:\s*\[[^\]]*\]/g)?.length ?? 0) >= 2;

// Itens que já aparecem nos números do topo da página: não repetir na ficha.
const REPETIDOS = /^(\+\s*)?(su[ií]tes?( master)?|dormit[oó]rios?|total de banheiros|total de garagens|garagem|[aá]rea [uú]til)/i;

/** "Sacada: [C/ Churrasqueira]" → "Sacada com churrasqueira"; "Living" → "Living". */
export function itensDaFicha(d: string): string[] {
  return d
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^\+\s*/, ""))
    .filter((l) => l && !REPETIDOS.test(l))
    .map((l) => {
      const m = l.match(/^(.*?)\s*\*?\s*:\s*\[(.*)\]$/);
      if (!m) return l;
      const [, rotulo, valor] = m;
      const r = rotulo.replace(/\s*\*$/, "").replace(/\s*\((m²|m2)\)/i, "").trim();
      const v = valor.replace(/^C\/\s*/i, "com ").trim();
      if (/^\d+([,.]\d+)?$/.test(v)) return /área/i.test(r) ? `${r}: ${v} m²` : `${r}: ${v}`;
      return v.startsWith("com ") ? `${r} ${v.toLowerCase()}` : `${r}: ${v}`;
    });
}

const plural = (n: number, um: string, varios: string) => `${n} ${n > 1 ? varios : um}`;

/** Resumo de 1–2 frases com os dados do imóvel: meta description quando não há texto bom. */
export function resumoDoImovel(i: Imovel): string {
  const local = [i.bairro, i.cidade].filter(Boolean).join(", ");
  const partes = [
    i.areaPrivativa && `${i.areaPrivativa.toLocaleString("pt-BR")} m² privativos`,
    i.suites && plural(i.suites, "suíte", "suítes"),
    i.dormitorios && plural(i.dormitorios, "dormitório", "dormitórios"),
    i.vagas && plural(i.vagas, "vaga", "vagas"),
  ].filter(Boolean);
  const lazer = i.lazer.slice(0, 3).map((l) => l.split(":")[0].toLowerCase());
  const frase1 = `${tituloBonito(i.titulo)}${local ? ` em ${local}` : ""}: ${STATUS[i.status].nome.toLowerCase()}${partes.length ? ` com ${partes.join(", ")}` : ""}.`;
  const frase2 = `${lazer.length ? `Condomínio com ${lazer.join(", ")}. ` : ""}${preco(i)}. Fale com a Yankees.`;
  return `${frase1} ${frase2}`.replace(/\s+/g, " ");
}

/** Corta no fim de palavra, sem passar de `max` caracteres. */
export const cortar = (t: string, max = 160) => (t.length <= max ? t : `${t.slice(0, max - 1).replace(/\s+\S*$/, "")}…`);

/** Texto para o Google: o começo da descrição escrita ou, se for a lista antiga, o resumo pelos dados. */
export const metaDescricao = (i: Imovel) =>
  cortar(ehFichaAntiga(i.descricao) || i.descricao.trim().length < 80 ? resumoDoImovel(i) : i.descricao.replace(/\s+/g, " ").trim());
