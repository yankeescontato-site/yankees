import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import Listagem from "@/components/Listagem";
import { BAIRROS } from "@/lib/bairros";
import { STATUS, ehAluguel, imoveis, porStatus, resumo, type Imovel, type Status } from "@/lib/imoveis";

// Mesmas URLs do site antigo, para não perder posição no Google.
type Pagina = { titulo: string; destaque: string; eyebrow: string; frase: string; lista: () => Imovel[]; aluguel?: boolean; texto?: string };

const CIDADES: Record<string, string> = {
  "imoveis-itapema-sc": "Itapema",
  "imoveis-porto-belo-sc": "Porto Belo",
  "imoveis-balneario-camboriu-sc": "Camboriú",
};

function pagina(slug: string): Pagina | null {
  // Temporada tem página própria (app/aluguel-temporada).
  const status = (Object.keys(STATUS) as Status[]).find((s) => s !== "temporada" && STATUS[s].rota === `/${slug}`);
  if (status) {
    const [a, ...b] = STATUS[status].plural.split(" ");
    return { titulo: a, destaque: b.join(" "), eyebrow: "Imóveis", frase: STATUS[status].frase, lista: () => porStatus(status), aluguel: status === "aluguel" };
  }
  const cidade = CIDADES[slug];
  if (cidade) {
    const nome = cidade === "Camboriú" ? "Balneário Camboriú" : cidade;
    return { titulo: "Imóveis em", destaque: nome, eyebrow: "Santa Catarina", frase: `Lançamentos, pré-lançamentos e prontos para morar em ${nome}.`, lista: () => imoveis.filter((i) => i.cidade === cidade && !ehAluguel(i.status)) };
  }
  const b = BAIRROS[slug];
  if (b) {
    const cidade = b.cidade === "Balneário Camboriú" ? "Camboriú" : b.cidade;
    return {
      titulo: "Imóveis em", destaque: b.bairro, eyebrow: `${b.cidade} · SC`,
      frase: `Lançamentos, pré-lançamentos e prontos para morar no bairro ${b.bairro}, em ${b.cidade}.`,
      texto: b.texto,
      lista: () => imoveis.filter((i) => i.cidade === cidade && i.bairro === b.bairro && !ehAluguel(i.status)),
    };
  }
  return null;
}

// Endereços do site antigo que não existem mais aqui (sitemap da OAWEB):
// /imoveis-<cidade>-sc para ~450 cidades de SC e /apartamentos-<tipo>-<n>-dormitorios.
const ROTA_TIPO: Record<string, string> = {
  venda: STATUS.pronto.rota,
  lancamento: STATUS.lancamento.rota,
  "pre-lancamento": STATUS["pre-lancamento"].rota,
  aluguel: STATUS.aluguel.rota,
};

function redirecionamentoAntigo(slug: string): string | null {
  const dorm = slug.match(/^apartamentos-(venda|lancamento|pre-lancamento|aluguel)-(\d+)-dormitorios$/);
  if (dorm) return `${ROTA_TIPO[dorm[1]]}?quartos=${dorm[2]}`;
  if (/^imoveis-[a-z0-9-]+-sc$/.test(slug)) return "/";
  return null;
}

// dynamicParams ligado só para os endereços antigos acima virarem 301; o resto continua 404.
export const dynamicParams = true;
export function generateStaticParams() {
  return [...(Object.keys(STATUS) as Status[]).filter((s) => s !== "temporada").map((s) => STATUS[s].rota.slice(1)), ...Object.keys(CIDADES), ...Object.keys(BAIRROS)].map((categoria) => ({ categoria }));
}

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const p = pagina((await params).categoria);
  const { categoria } = await params;
  // canônico sem os filtros (?quartos=3 etc.): o Google trata a lista filtrada como a mesma página
  return p ? { title: `${p.titulo} ${p.destaque}`, description: p.frase, alternates: { canonical: `/${categoria}` } } : {};
}

export default async function Categoria({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const p = pagina(categoria);
  if (!p) {
    const destino = redirecionamentoAntigo(categoria);
    if (destino) permanentRedirect(destino);
    notFound();
  }

  return (
    <>
      <section className="topo-pagina">
        <div className="wrap">
          <span className="eyebrow sobe">{p.eyebrow}</span>
          <h1 className="display sobe d1">{p.titulo} <b>{p.destaque}</b></h1>
          <p className="lead sobe d2">{p.frase}</p>
          {p.texto && <p className="topo-texto sobe d2">{p.texto}</p>}
          <nav className="abas sobe d3" aria-label="Categorias">
            {Object.values(STATUS).map((s) => (
              <Link key={s.rota} href={s.rota} aria-current={s.rota === `/${categoria}` ? "page" : undefined}>{s.plural}</Link>
            ))}
          </nav>
        </div>
      </section>
      <Suspense>
        <Listagem lista={p.lista().map(resumo)} aluguel={p.aluguel} />
      </Suspense>
    </>
  );
}
