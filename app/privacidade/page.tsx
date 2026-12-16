import type { Metadata } from "next";
import { CELULAR, EMAIL, ENDERECO, linkWhats } from "@/lib/imoveis";

// Política de privacidade (LGPD). Também é o endereço a informar nos formulários de lead da Meta.
export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a Yankees Negócios Imobiliários coleta, usa e protege seus dados pessoais, conforme a LGPD.",
  alternates: { canonical: "/privacidade" },
};

const ATUALIZADA = "16 de dezembro de 2026";

export default function Privacidade() {
  return (
    <>
      <section className="topo-pagina">
        <div className="wrap">
          <span className="eyebrow sobe">LGPD · Lei 13.709/2018</span>
          <h1 className="display sobe d1">Política de <b>privacidade</b></h1>
          <p className="lead sobe d2">Como tratamos os dados de quem fala com a Yankees. Atualizada em {ATUALIZADA}.</p>
        </div>
      </section>
      <section className="secao" style={{ paddingTop: 48 }}>
        <div className="wrap texto-longo politica">
          <div>
            <h2>Quem somos</h2>
            <p>Yankees Negócios Imobiliários, CRECI 4977-J, com escritório na {ENDERECO}. Somos a controladora dos dados pessoais tratados neste site, nos nossos formulários de anúncio e no atendimento.</p>

            <h2>Quais dados coletamos</h2>
            <ul>
              <li><b>O que você informa:</b> nome, WhatsApp ou telefone, e-mail, cidade onde mora e a mensagem que escrever, nos formulários do site, nos formulários de anúncio do Facebook e do Instagram e nas conversas pelo WhatsApp.</li>
              <li><b>Sobre o imóvel de interesse:</b> o código e a página do imóvel que você viu ou pediu informações.</li>
              <li><b>Dados de navegação:</b> páginas visitadas, origem do acesso (por exemplo, um anúncio) e informações técnicas do aparelho, coletados pelo Pixel da Meta e pela medição de audiência da Vercel.</li>
            </ul>

            <h2>Para que usamos</h2>
            <ul>
              <li>Responder ao seu pedido e enviar informações, tabelas, plantas e materiais que você solicitou.</li>
              <li>Fazer o atendimento imobiliário: indicar imóveis, agendar visitas, negociar e acompanhar a compra ou locação.</li>
              <li>Medir quais páginas e anúncios funcionam e mostrar anúncios mais relevantes.</li>
              <li>Cumprir obrigações legais e regulatórias da atividade imobiliária.</li>
            </ul>
            <p>As bases legais são o seu consentimento (art. 7º, I), os procedimentos preliminares a um contrato que você pediu (art. 7º, V), o legítimo interesse em atender e melhorar nossos serviços (art. 7º, IX) e o cumprimento de obrigação legal (art. 7º, II).</p>

            <h2>Com quem compartilhamos</h2>
            <p>Não vendemos seus dados. Eles são acessados pela equipe de corretores da Yankees e guardados nos serviços que usamos para trabalhar:</p>
            <ul>
              <li>Lapel, o nosso sistema de atendimento (CRM), hospedado na Supabase;</li>
              <li>Meta (Facebook, Instagram e WhatsApp), para anúncios, formulários e conversas;</li>
              <li>Vercel, que hospeda este site e mede a audiência sem cookies de publicidade;</li>
              <li>construtoras e proprietários, só quando necessário para a proposta ou o contrato de um imóvel que você escolheu.</li>
            </ul>
            <p>Alguns desses serviços guardam dados fora do Brasil, com as garantias previstas na LGPD.</p>

            <h2>Por quanto tempo guardamos</h2>
            <p>Enquanto houver atendimento ou relação comercial e, depois disso, pelo prazo exigido por lei ou necessário para defender direitos. Se você pedir a exclusão e não houver obrigação de guardar, apagamos.</p>

            <h2>Cookies e Pixel</h2>
            <p>Usamos o Pixel da Meta para saber quando uma visita vem de um anúncio e quando alguém entra em contato. Você pode bloquear cookies no seu navegador e ajustar suas preferências de anúncios nas configurações do Facebook e do Instagram.</p>

            <h2>Seus direitos</h2>
            <p>Você pode, a qualquer momento, pedir para confirmar se tratamos seus dados, acessá-los, corrigi-los, levá-los a outro fornecedor, saber com quem foram compartilhados, revogar o consentimento e pedir a exclusão ou o bloqueio (art. 18 da LGPD). Também pode parar de receber mensagens respondendo &quot;sair&quot; no WhatsApp.</p>

            <h2>Como falar com a gente</h2>
            <p>Encarregado pelos dados: equipe Yankees Negócios Imobiliários.<br />
              E-mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
              WhatsApp: <a href={linkWhats("Olá! Tenho uma solicitação sobre meus dados pessoais (LGPD).")} target="_blank" rel="noopener">{CELULAR}</a></p>
            <p>Respondemos em até 15 dias. Se não ficar satisfeito, você pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).</p>
          </div>
        </div>
      </section>
    </>
  );
}
