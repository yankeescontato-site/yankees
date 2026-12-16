"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Seta } from "./Icones";
import { FAIXAS, STATUS, ehAluguel, type Status } from "@/lib/base";

// "CDG 006", "cdg6" e "6" levam todos ao mesmo imóvel
const numero = (t: string) => t.replace(/\D/g, "").replace(/^0+/, "");

export default function Busca({ cidades, codigos = {} }: { cidades: string[]; codigos?: Record<string, string> }) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("lancamento");
  const [cidade, setCidade] = useState("");
  const [quartos, setQuartos] = useState("");
  const [faixa, setFaixa] = useState("");
  const [codigo, setCodigo] = useState("");
  const [semCodigo, setSemCodigo] = useState(false);

  function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (codigo.trim()) {
      const n = numero(codigo);
      const achado = Object.keys(codigos).find((ref) => numero(ref) === n && n !== "");
      if (achado) return router.push(codigos[achado]);
      return setSemCodigo(true);
    }
    const q = new URLSearchParams();
    if (cidade) q.set("cidade", cidade);
    if (quartos) q.set("quartos", quartos);
    if (faixa && !ehAluguel(status)) q.set("valor", faixa);
    router.push(`${STATUS[status].rota}${q.size ? `?${q}` : ""}`);
  }

  return (
    <form className="busca" onSubmit={buscar}>
      <label><span>Momento</span>
        <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
          {(Object.keys(STATUS) as Status[]).map((s) => <option key={s} value={s}>{STATUS[s].plural}</option>)}
        </select>
      </label>
      <label><span>Cidade</span>
        <select value={cidade} onChange={(e) => setCidade(e.target.value)}>
          <option value="">Todo o litoral</option>
          {cidades.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label><span>Quartos</span>
        <select value={quartos} onChange={(e) => setQuartos(e.target.value)}>
          <option value="">Qualquer</option>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} ou mais</option>)}
        </select>
      </label>
      <label><span>Valor</span>
        <select value={faixa} onChange={(e) => setFaixa(e.target.value)} disabled={ehAluguel(status)}>
          <option value="">Qualquer</option>
          {FAIXAS.map(([nome], n) => <option key={nome} value={n}>{nome}</option>)}
        </select>
      </label>
      <label className="busca-codigo"><span>{semCodigo ? "Código não encontrado" : "Já tem o código?"}</span>
        <input value={codigo} onChange={(e) => { setCodigo(e.target.value); setSemCodigo(false); }} placeholder="Ex.: CDG039" inputMode="text" autoCapitalize="characters" aria-invalid={semCodigo} aria-label="Código do imóvel" />
      </label>
      <button className="btn btn-azul" type="submit">Buscar <Seta /></button>
    </form>
  );
}
