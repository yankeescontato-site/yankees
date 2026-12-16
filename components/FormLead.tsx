"use client";
// Formulário curto (nome + WhatsApp) que cria o lead no Lapel pelo /api/lead.
import Link from "next/link";
import { useState } from "react";
import { Seta, Whats } from "./Icones";
import { evento } from "./Rastreio";
import { linkWhats } from "@/lib/base";

/** (47) 99773-8377 enquanto a pessoa digita. */
function mascara(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Props = {
  tipo: "tabela" | "temporada" | "proprietario" | "ingles";
  titulo: React.ReactNode;
  botao: string;
  /** Texto do WhatsApp depois do envio. */
  msgWhats: string;
  imovel?: string;
  /** Pergunta extra opcional (ex.: datas da temporada). */
  campoExtra?: { rotulo: string; placeholder: string };
  ingles?: boolean;
};

const T = {
  pt: { nome: "Nome", seuNome: "Seu nome", whats: "WhatsApp", aceite: "Autorizo a Yankees a falar comigo pelo WhatsApp.", politica: "Política de privacidade", enviando: "Enviando…", pronto: "Recebemos seu pedido", prontoTxt: "Um corretor da Yankees vai falar com você no WhatsApp em breve. Se preferir, chame agora:", falar: "Falar agora", erro: "Não conseguimos registrar agora." },
  en: { nome: "Name", seuNome: "Your name", whats: "WhatsApp (with country code)", aceite: "I agree to be contacted by Yankees on WhatsApp.", politica: "Privacy policy", enviando: "Sending…", pronto: "Thank you", prontoTxt: "A Yankees broker will reach you on WhatsApp shortly. You can also message us now:", falar: "Message us", erro: "We could not send it right now." },
};

export default function FormLead({ tipo, titulo, botao, msgWhats, imovel, campoExtra, ingles = false }: Props) {
  const t = ingles ? T.en : T.pt;
  const [estado, setEstado] = useState<"livre" | "enviando" | "pronto">("livre");
  const [erro, setErro] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    const f = new FormData(e.currentTarget);
    const utm = Object.fromEntries(new URLSearchParams(window.location.search));
    setEstado("enviando");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo,
          imovel,
          pagina: location.pathname,
          nome: f.get("nome"),
          whatsapp: f.get("whatsapp"),
          detalhe: f.get("detalhe"),
          aceite: f.get("aceite") === "on",
          site: f.get("site"),
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro || t.erro);
      evento("Lead", { content_name: tipo, content_ids: imovel ? [imovel] : undefined });
      setEstado("pronto");
    } catch (err) {
      setErro(err instanceof Error ? err.message : t.erro);
      setEstado("livre");
    }
  }

  if (estado === "pronto") {
    return (
      <div className="form-lead form-lead-pronto" role="status">
        <p className="form-lead-titulo">{t.pronto} <b>✓</b></p>
        <p className="form-lead-nota">{t.prontoTxt}</p>
        <a className="btn btn-whats" href={linkWhats(msgWhats)} target="_blank" rel="noopener"><Whats /> {t.falar}</a>
      </div>
    );
  }

  return (
    <form className="form-lead" onSubmit={enviar}>
      <p className="form-lead-titulo">{titulo}</p>
      <label className="guia-campo"><span>{t.nome}</span>
        <input name="nome" autoComplete="name" required minLength={2} maxLength={120} placeholder={t.seuNome} />
      </label>
      <label className="guia-campo"><span>{t.whats}</span>
        <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" required placeholder={ingles ? "+1 617 555 0100" : "(47) 99999-9999"}
          onChange={ingles ? undefined : (e) => (e.currentTarget.value = mascara(e.currentTarget.value))} />
      </label>
      {campoExtra && (
        <label className="guia-campo"><span>{campoExtra.rotulo}</span>
          <input name="detalhe" maxLength={600} placeholder={campoExtra.placeholder} />
        </label>
      )}
      <input className="guia-isca" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="guia-aceite">
        <input type="checkbox" name="aceite" required />
        <span>{t.aceite} <Link href="/privacidade">{t.politica}</Link>.</span>
      </label>
      {erro && <p className="guia-erro" role="alert">{erro}</p>}
      <button className="btn btn-azul" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? t.enviando : <>{botao} <Seta /></>}
      </button>
    </form>
  );
}
