import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import Card from "@/components/Card";
import FormLead from "@/components/FormLead";
import { ehFichaAntiga, itensDaFicha, metaDescricao, resumoDoImovel } from "@/lib/descricao";
import Galeria, { BotaoGaleria } from "@/components/Galeria";
import { Seta, Whats } from "@/components/Icones";
import { STATUS, buscarImovel, ehAluguel, foto, imoveis, linkWhats, preco, similares, tituloBonito, urlImovel } from "@/lib/imoveis";

type Props = { params: Promise<{ id: string; slug: string }> };

// JSON dentro de <script>: escapa "<" para que um "</script>" vindo dos dados não feche o bloco.
const jsonSeguro = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

// dynamicParams ligado: o slug antigo (ex.: /imovel/187890/windsor-towers-residence) chega até a
// página e vira 301 para o endereço atual, em vez de 404. Imóvel que saiu do site vai para a home.
export const dynamicParams = true;
export function generateStaticParams() {
  return imoveis.map((i) => ({ id: i.id, slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = buscarImovel((await params).id);
  if (!i) return {};
  const titulo = [tituloBonito(i.titulo), i.bairro, i.cidade].filter(Boolean).join(", ");
  return {
    title: titulo,
    description: metaDescricao(i),
    alternates: { canonical: urlImovel(i) },
    openGraph: { title: titulo, description: metaDescricao(i), images: [foto(i.fotosOrigem[0], 1200)] },
  };
}

export default async function PaginaImovel({ params }: Props) {
  const { id, slug } = await params;
  const i = buscarImovel(id);
  if (!i) permanentRedirect("/");
  if (i.slug !== slug) permanentRedirect(urlImovel(i));

  const nome = tituloBonito(i.titulo);
  const st = STATUS[i.status];
  const msg = `Olá! Tenho interesse no ${nome}${i.referencia ? ` (ref. ${i.referencia})` : ""}. Pode me passar mais informações?`;
  // descrição antiga do painel (lista "+ Suítes: [1]"): vira resumo + ficha de características
  const fichaAntiga = ehFichaAntiga(i.descricao);
  const paragrafos = fichaAntiga ? [resumoDoImovel(i)] : i.descricao.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const caracteristicas = fichaAntiga ? itensDaFicha(i.descricao) : [];
  const fatos = [
    i.areaPrivativa && { v: i.areaPrivativa.toLocaleString("pt-BR"), r: "m² privativos" },
    i.suites && { v: i.suites, r: i.suites > 1 ? "suítes" : "suíte" },
    i.dormitorios && { v: i.dormitorios, r: i.dormitorios > 1 ? "dormitórios" : "dormitório" },
    i.banheiros && { v: i.banheiros, r: "banheiros" },
    i.vagas && { v: i.vagas, r: i.vagas > 1 ? "vagas" : "vaga" },
  ].filter(Boolean) as { v: string | number; r: string }[];

  const ld = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: nome,
    url: `https://www.yankeesitapema.com.br${urlImovel(i)}`,
    image: i.fotosOrigem.slice(0, 5),
    description: fichaAntiga ? resumoDoImovel(i) : i.descricao.slice(0, 500),
    ...(i.referencia && { identifier: i.referencia }),
    ...(i.preco && {
      offers: {
        "@type": "Offer",
        price: i.preco,
        priceCurrency: "BRL",
        businessFunction: ehAluguel(i.status) ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
        availability: "https://schema.org/InStock",
        seller: { "@id": "https://www.yankeesitapema.com.br/#yankees" },
      },
    }),
    about: {
      "@type": i.titulo.toLowerCase().includes("casa") ? "House" : "Apartment",
      name: nome,
      ...(i.areaPrivativa && { floorSize: { "@type": "QuantitativeValue", value: i.areaPrivativa, unitCode: "MTK" } }),
      ...((i.suites || i.dormitorios) && { numberOfBedrooms: (i.suites ?? 0) + (i.dormitorios ?? 0) }),
      ...(i.banheiros && { numberOfBathroomsTotal: i.banheiros }),
      ...(i.lazer.length && { amenityFeature: i.lazer.slice(0, 12).map((l) => ({ "@type": "LocationFeatureSpecification", name: l, value: true })) }),
      address: { "@type": "PostalAddress", ...(i.bairro && { streetAddress: i.bairro }), addressLocality: i.cidade, addressRegion: i.uf, addressCountry: "BR" },
      ...(i.lat && { geo: { "@type": "GeoCoordinates", latitude: i.lat, longitude: i.lng } }),
    },
  };

  return (
    <div className="com-barra">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonSeguro(ld) }} />
      <section className="im-hero">
        <img src={foto(i.fotosOrigem[0])} alt={nome} fetchPriority="high" />
        <div className="wrap im-hero-in">
          <Link href={st.rota} className="eyebrow sobe">{st.nome}</Link>
          <h1 className="sobe d1">{nome}</h1>
          <p className="local sobe d2">{[i.bairro, i.cidade, i.uf].filter(Boolean).join(" · ")}</p>
        </div>
        <BotaoGaleria total={i.fotosOrigem.length} />
      </section>

      <div className="wrap im-corpo">
        <div>
          {fatos.length > 0 && (
            <div className="im-fatos num">
              {fatos.map((f) => <div key={f.r}><strong>{f.v}</strong><span>{f.r}</span></div>)}
            </div>
          )}

          <section className="im-bloco im-desc">
            <h2>Sobre o imóvel</h2>
            {paragrafos.map((p, n) => <p key={n}>{p}</p>)}
          </section>

          {caracteristicas.length > 0 && (
            <section className="im-bloco">
              <h2>Características</h2>
              <ul className="lazer ficha">{caracteristicas.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
          )}

          <section className="im-bloco">
            <h2>Fotos</h2>
            <Galeria fotos={i.fotosOrigem} titulo={nome} />
          </section>

          {i.lazer.length > 0 && (
            <section className="im-bloco">
              <h2>Lazer e condomínio</h2>
              <ul className="lazer">{i.lazer.map((l) => <li key={l}>{l}</li>)}</ul>
            </section>
          )}

          {i.lat && i.lng && (
            <section className="im-bloco">
              <h2>Localização</h2>
              <iframe className="mapa" loading="lazy" title={`Mapa de ${nome}`} src={`https://maps.google.com/maps?q=${i.lat},${i.lng}&hl=pt&z=15&output=embed`} />
            </section>
          )}
        </div>

        <aside className="im-lado">
          <span className="tag">{st.nome}</span>
          <p className="valor num">{preco(i)}</p>
          {i.observacao && <p className="obs">{i.observacao}</p>}
          <a className="btn btn-whats" href={linkWhats(msg)} target="_blank" rel="noopener"><Whats /> Quero saber mais</a>
          <a className="btn btn-linha" href={linkWhats(`Olá! Gostaria de agendar uma visita (presencial ou por vídeo) ao ${nome}.`)} target="_blank" rel="noopener">Agendar visita <Seta /></a>
          {!ehAluguel(i.status) && <><hr />
          <FormLead
            tipo="tabela"
            imovel={i.id}
            titulo={<>Receba a <b>tabela e a planta</b></>}
            botao="Quero receber"
            msgWhats={`Olá! Pedi a tabela e a planta do ${nome}${i.referencia ? ` (ref. ${i.referencia})` : ""} pelo site.`}
          /></>}
          <hr />
          <div className="ref"><span>Referência</span><b>{i.referencia}</b></div>
        </aside>
      </div>

      {similares(i).length > 0 && (
        <section className="secao secao-papel">
          <div className="wrap">
            <div className="secao-cab rv">
              <div>
                <span className="eyebrow">Na mesma faixa</span>
                <h2 className="h2">Você também <b>pode gostar</b></h2>
              </div>
              <Link className="link-seta" href={st.rota}><span>Ver {st.plural.toLowerCase()}</span><Seta /></Link>
            </div>
            <div className="grade rv">{similares(i).map((s) => <Card key={s.id} i={s} />)}</div>
          </div>
        </section>
      )}

      <div className="barra-whats">
        <div><strong className="num">{preco(i)}</strong><small>{i.referencia}</small></div>
        <a className="btn btn-whats" href={linkWhats(msg)} target="_blank" rel="noopener"><Whats /> WhatsApp</a>
      </div>
    </div>
  );
}
