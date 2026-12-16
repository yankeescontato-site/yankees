import type { Metadata } from "next";
import FormLead from "@/components/FormLead";
import { Whats } from "@/components/Icones";
import { linkWhats } from "@/lib/imoveis";

// Temporada: a Yankees não publica os imóveis de temporada no site (mudam toda semana no verão),
// então a página capta o pedido (datas e pessoas) e o corretor responde com as opções livres.
export const metadata: Metadata = {
  title: "Aluguel de temporada em Itapema",
  description: "Apartamentos para alugar por temporada em Itapema e Meia Praia. Diga as datas e quantas pessoas e a Yankees envia as opções disponíveis no seu WhatsApp.",
  alternates: { canonical: "/aluguel-temporada" },
};

const PASSOS = [
  { t: "Conte as datas", p: "Entrada, saída e quantas pessoas vão. Se tiver preferência de bairro ou de vista para o mar, diga também." },
  { t: "Receba as opções", p: "Um corretor envia no seu WhatsApp só os apartamentos livres no seu período, com fotos e valor total." },
  { t: "Reserve com segurança", p: "Contrato de locação por temporada, imóvel conferido pela equipe e atendimento durante a estadia." },
];

const MSG = "Olá! Vim pelo site e procuro aluguel de temporada em Itapema. Datas: ";

export default function Temporada() {
  return (
    <>
      <section className="topo-pagina">
        <div className="wrap">
          <span className="eyebrow sobe">Verão em Itapema</span>
          <h1 className="display sobe d1">Aluguel de <b>temporada</b></h1>
          <p className="lead sobe d2">Apartamentos em Meia Praia e região para as suas férias. Diga as datas e a gente manda o que está livre.</p>
        </div>
      </section>
      <section className="secao" style={{ paddingTop: 56 }}>
        <div className="wrap temporada">
          <div>
            <div className="pilares pilares-3">
              {PASSOS.map((p, n) => (
                <div key={p.t}><em>0{n + 1}</em><h3>{p.t}</h3><p>{p.p}</p></div>
              ))}
            </div>
            <a className="btn btn-whats" style={{ marginTop: 32 }} href={linkWhats(MSG)} target="_blank" rel="noopener"><Whats /> Pedir pelo WhatsApp</a>
          </div>
          <FormLead
            tipo="temporada"
            titulo={<>Quais as <b>suas datas?</b></>}
            botao="Ver opções livres"
            campoExtra={{ rotulo: "Datas e número de pessoas", placeholder: "Ex.: 27/12 a 03/01, 4 pessoas" }}
            msgWhats={MSG}
          />
        </div>
      </section>
    </>
  );
}
