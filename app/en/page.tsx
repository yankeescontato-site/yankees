import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/Card";
import FormLead from "@/components/FormLead";
import { Seta, Whats } from "@/components/Icones";
import { CELULAR, destaques, linkWhats } from "@/lib/imoveis";

// Versão em inglês para quem mora fora (Estados Unidos, Canadá, Europa). Uma página só:
// os anúncios dos imóveis continuam em português, e o atendimento é em inglês pelo WhatsApp.
export const metadata: Metadata = {
  title: { absolute: "Yankees Real Estate · Buy Property in Itapema, Brazil from Abroad" },
  description: "Beachfront apartments, new developments and pre-launches in Itapema, Porto Belo and Balneário Camboriú, Brazil. 13 years helping buyers from the US and 15+ countries buy remotely, with English-speaking brokers.",
  alternates: { canonical: "/en", languages: { "pt-BR": "/", en: "/en" } },
  openGraph: { locale: "en_US", title: "Buy property in Itapema, Brazil, from wherever you live" },
};

const MSG = "Hi! I found Yankees on your website and I'd like help buying a property in Itapema.";

const PASSOS = [
  { t: "Tell us your goal", p: "Live, spend the summers or invest for rental income. We shortlist only the properties that fit, not everything on the market." },
  { t: "Visit by video", p: "Live video tours of the apartment, the building and the neighborhood, at a time that works in your time zone." },
  { t: "Legal due diligence", p: "We check the developer, the contract and the paperwork before you sign anything. Documents can be signed digitally or by power of attorney." },
  { t: "From contract to keys", p: "We follow construction, handover and, if you want, find tenants and manage the rental for you." },
];

const FAQ = [
  { q: "Can foreigners or Brazilians living abroad buy property in Brazil?", a: "Yes. You need a Brazilian taxpayer number (CPF), which can be issued at a Brazilian consulate. Most of the purchase can be done remotely, with a power of attorney and digital signatures." },
  { q: "How do I pay from the US?", a: "Through an international wire or an authorized exchange platform. Many new developments accept a down payment plus monthly installments in reais directly with the developer, which spreads your exchange-rate risk." },
  { q: "Why Itapema?", a: "Itapema is one of the most sought-after beach towns in Santa Catarina, in southern Brazil, with one of the highest price per square meter in the country, a growing waterfront and strong summer rental demand." },
];

export default function English() {
  return (
    <div lang="en">
      <section className="topo-pagina">
        <div className="wrap">
          <span className="eyebrow sobe">Itapema · Porto Belo · Balneário Camboriú · Brazil</span>
          <h1 className="display sobe d1">Your beach home in Brazil, <b>bought from wherever you live.</b></h1>
          <p className="lead sobe d2">For 13 years, Yankees has helped buyers from the US and 15+ countries find and buy property on the Santa Catarina coast. English, Spanish and Portuguese spoken.</p>
          <div className="cta-acoes sobe d3" style={{ marginTop: 28, justifyContent: "center" }}>
            <a className="btn btn-whats" href={linkWhats(MSG)} target="_blank" rel="noopener"><Whats /> WhatsApp {CELULAR.replace(/^\(47\) /, "+55 47 ")}</a>
          </div>
        </div>
      </section>

      <section className="secao secao-papel">
        <div className="wrap">
          <div className="secao-cab"><div><span className="eyebrow">How it works</span><h2 className="h2">Buying from abroad, <b>safely.</b></h2></div></div>
          <div className="pilares">
            {PASSOS.map((p, n) => <div key={p.t}><em>0{n + 1}</em><h3>{p.t}</h3><p>{p.p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="wrap">
          <div className="secao-cab">
            <div><span className="eyebrow">Featured · listings in Portuguese</span><h2 className="h2">New developments <b>in Itapema</b></h2></div>
            <Link className="link-seta" href="/imoveis-lancamento"><span>See all</span><Seta /></Link>
          </div>
          <div className="grade">{destaques("lancamento", 6).map((i) => <Card key={i.id} i={i} />)}</div>
        </div>
      </section>

      <section className="secao secao-papel">
        <div className="wrap temporada">
          <div>
            <span className="eyebrow">Questions</span>
            <h2 className="h2" style={{ marginBottom: 24 }}>Before <b>you buy</b></h2>
            {FAQ.map((f) => (
              <div key={f.q} className="faq-en"><h3>{f.q}</h3><p>{f.a}</p></div>
            ))}
          </div>
          <FormLead
            ingles
            tipo="ingles"
            titulo={<>Talk to a broker <b>in English</b></>}
            botao="Contact me"
            campoExtra={{ rotulo: "What are you looking for?", placeholder: "E.g. 2-bedroom ocean view, up to US$ 400k" }}
            msgWhats={MSG}
          />
        </div>
      </section>
    </div>
  );
}
