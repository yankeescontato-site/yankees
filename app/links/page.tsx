import type { Metadata } from "next";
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

const ORIGEM = "Vim pelo Instagram";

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

const YouTube = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
  </svg>
);

export default function Links() {
  return (
    <div className="lk">
      <header className="lk-topo">
        <img className="lk-foto" src="/hero-1080.webp" alt="Vista aérea da orla de Itapema" fetchPriority="high" />
        <img className="lk-logo" src="/brand/logo-branca-sem-fundo.svg" alt="Yankees Negócios Imobiliários" />
      </header>

      <section className="lk-corpo" aria-labelledby="lk-titulo">
        <h1 id="lk-titulo" className="lk-titulo">Como você quer falar com a Yankees?</h1>
        <p className="lk-texto">Toque em uma opção e a conversa abre no WhatsApp com a mensagem pronta.</p>

        <ul className="lk-lista">
          {OPCOES.map((o) => (
            <li key={o.titulo}>
              <a className={o.principal ? "lk-botao lk-principal" : "lk-botao"} href={linkWhats(o.msg)} target="_blank" rel="noopener">
                <span className="lk-icone"><Whats /></span>
                <span className="lk-rotulo">
                  <strong>{o.titulo}</strong>
                  <span>{o.sub}</span>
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
              <span className="lk-seta"><Seta /></span>
            </a>
          </li>
          <li>
            <a className="lk-botao lk-youtube" href="https://www.youtube.com/@YankeesImoveis" target="_blank" rel="noopener">
              <span className="lk-icone"><YouTube /></span>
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
