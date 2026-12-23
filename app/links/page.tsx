import type { Metadata, Viewport } from "next";
import { Whats, Seta } from "@/components/Icones";
import { linkWhats } from "@/lib/base";
import "./links.css";

// Link da bio do Instagram (substitui o Linktree). Quem chega aqui já está quente:
// cada botão é uma intenção e abre o WhatsApp com a mensagem escrita, para o corretor
// saber de onde veio e o que a pessoa quer (e o Lapel separar os leads por mensagem).
// O site fica por último. Cabeçalho, rodapé e botão flutuante somem nesta página (links.css).

export const metadata: Metadata = {
  title: "Fale com a Yankees",
  description: "Escolha como quer falar com a Yankees: comprar em Itapema, aluguel de temporada ou anunciar seu imóvel.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/links" },
};

export const viewport: Viewport = { themeColor: "#e4e6eb" };

const ORIGEM = "Vim pelo Instagram";

const Play = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13a.8.8 0 0 0 1.200.7l10.400-6.500a.8.8 0 0 0 0-1.400L9.200 4.800A.8.8 0 0 0 8 5.500Z" /></svg>;

const OPCOES = [
  {
    titulo: "Falar com um corretor agora",
    sub: "Quero comprar em Itapema e região",
    msg: `Olá! ${ORIGEM} e quero comprar um imóvel em Itapema. Pode me ajudar?`,
    principal: true,
  },
  {
    titulo: "Aluguel de temporada",
    sub: "Veja os disponíveis para o verão",
    msg: `Olá! ${ORIGEM} e procuro aluguel de temporada para o verão. Quais opções vocês têm disponíveis?`,
  },
  {
    titulo: "Tenho um imóvel para alugar ou vender",
    sub: "Anuncie com a Yankees",
    msg: `Olá! ${ORIGEM}. Tenho um imóvel e quero alugar ou vender com a Yankees.`,
  },
];

export default function Links() {
  return (
    <div className="lk">
      <picture>
        <source media="(min-width: 800px)" srcSet="/links-pier-2000.webp" />
        <img className="lk-fundo" src="/links-pier-1200.webp" alt="" fetchPriority="high" />
      </picture>
      <section className="lk-corpo" aria-labelledby="lk-titulo">
        <div className="lk-logo" role="img" aria-label="Yankees Negócios Imobiliários" />
        <h1 id="lk-titulo" className="lk-titulo">Como você quer falar com a Yankees?</h1>
        <p className="lk-texto">Toque em uma opção e a conversa abre no WhatsApp com a mensagem pronta.</p>

        <ul className="lk-lista">
          {OPCOES.map(({ titulo, sub, msg, principal }) => (
            <li key={titulo}>
              <a className={principal ? "lk-botao lk-principal" : "lk-botao"} href={linkWhats(msg)} target="_blank" rel="noopener">
                <span className="lk-disco lk-whats"><Whats /></span>
                <span className="lk-rotulo">
                  <strong>{titulo}</strong>
                  <span>{sub}</span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <a className="lk-botao lk-site" href="/?utm_source=instagram&utm_medium=bio">
              <span className="lk-rotulo">
                <strong>Ver imóveis no site</strong>
                <span>Lançamentos, prontos e na planta</span>
              </span>
              <span className="lk-disco"><Seta /></span>
            </a>
          </li>
          <li>
            <a className="lk-botao lk-youtube" href="https://www.youtube.com/@YankeesImoveis" target="_blank" rel="noopener">
              <span className="lk-disco"><Play /></span>
              <span className="lk-rotulo">
                <strong>Assista no YouTube</strong>
                <span>Tours de imóveis e novidades de Itapema</span>
              </span>
            </a>
          </li>
        </ul>

        <p className="lk-rodape">Yankees Negócios Imobiliários · CRECI 4977-J · Itapema/SC</p>
      </section>
    </div>
  );
}
