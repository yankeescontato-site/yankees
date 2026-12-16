"use client";

import { useState } from "react";
import { Seta, Whats } from "@/components/Icones";
import Link from "next/link";
import { evento } from "@/components/Rastreio";
import { linkWhats } from "@/lib/base";

/** (47) 99773-8377 enquanto a pessoa digita. */
function mascara(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Props = { pdf: string | null };

export default function FormGuia({ pdf }: Props) {
  const [estado, setEstado] = useState<"livre" | "enviando" | "pronto">("livre");
  const [erro, setErro] = useState("");
  const [nome, setNome] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    const f = new FormData(e.currentTarget);
    const utm = Object.fromEntries(new URLSearchParams(window.location.search));
    setEstado("enviando");
    try {
      const r = await fetch("/api/guia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: f.get("nome"),
          whatsapp: f.get("whatsapp"),
          cidade: f.get("cidade"),
          aceite: f.get("aceite") === "on",
          site: f.get("site"),
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro || "Não conseguimos registrar agora.");
      evento("Lead", { content_name: "guia" });
      setNome(String(f.get("nome") || "").split(" ")[0]);
      setEstado("pronto");
      requestAnimationFrame(() => document.querySelector(".guia-form")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não conseguimos registrar agora.");
      setEstado("livre");
    }
  }

  if (estado === "pronto") {
    return (
      <div className="guia-caixa guia-pronto" role="status">
        <span className="eyebrow">Cadastro feito</span>
        <h2 className="guia-caixa-titulo">
          {nome ? `${nome}, seu guia` : "Seu guia"} <b>{pdf ? "está liberado." : "está a caminho."}</b>
        </h2>
        {pdf ? (
          <>
            <p className="guia-nota">Toque no botão para baixar. Guarde o arquivo no celular para ler com calma.</p>
            <a className="btn btn-azul guia-btn" href={pdf} download="Manual-do-Investidor-Yankees.pdf">
              Baixar o guia <Seta />
            </a>
          </>
        ) : (
          <p className="guia-nota">Um corretor da Yankees vai enviar o guia no seu WhatsApp assim que ele for liberado.</p>
        )}
        <a
          className="btn btn-whats guia-btn"
          href={linkWhats("Olá! Me cadastrei para receber o guia de como investir e quero conversar com um corretor.")}
          target="_blank"
          rel="noopener"
        >
          <Whats /> Falar com um corretor
        </a>
      </div>
    );
  }

  return (
    <form className="guia-caixa" onSubmit={enviar} noValidate={false}>
      <h2 className="guia-caixa-titulo">Receba o guia <b>grátis.</b></h2>
      <label className="guia-campo">
        <span>Nome</span>
        <input name="nome" autoComplete="name" required minLength={2} maxLength={120} placeholder="Seu nome" />
      </label>
      <label className="guia-campo">
        <span>WhatsApp</span>
        <input
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required
          placeholder="(47) 99999-9999"
          onChange={(e) => (e.currentTarget.value = mascara(e.currentTarget.value))}
        />
      </label>
      <label className="guia-campo">
        <span>Cidade onde mora</span>
        <input name="cidade" autoComplete="address-level2" required minLength={2} maxLength={120} placeholder="Ex.: Blumenau" />
      </label>
      <input className="guia-isca" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="guia-aceite">
        <input type="checkbox" name="aceite" required aria-label="Autorizo a Yankees a falar comigo pelo WhatsApp" />
        <span>Autorizo a Yankees a falar comigo pelo WhatsApp. Meus dados não serão passados a terceiros (<Link href="/privacidade">política de privacidade</Link>).</span>
      </label>
      {erro && <p className="guia-erro" role="alert">{erro}</p>}
      <button className="btn btn-azul guia-btn" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : <>Quero o guia <Seta /></>}
      </button>
    </form>
  );
}
