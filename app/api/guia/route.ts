// Recebe o cadastro da página /guia (flyer) e repassa ao Lapel.
// O endereço do Lapel tem o token da integração "Flyer · Guia de investimento"
// e fica só no servidor (LAPEL_GUIA_WEBHOOK), nunca no navegador.

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const limpa = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

/** Celular do Brasil com DDD (10 ou 11 dígitos) ou número já com código do país. */
function telefone(v: string): string | null {
  const d = v.replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) return "+55" + d;
  if ((d.length === 12 || d.length === 13) && d.startsWith("55")) return "+" + d;
  if (v.trim().startsWith("+") && d.length >= 8 && d.length <= 15) return "+" + d;
  return null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ erro: "Não deu para ler o formulário." }, { status: 400 });
  }

  // Campo escondido: só robô preenche.
  if (limpa(body.site, 200)) return NextResponse.json({ ok: true });

  const nome = limpa(body.nome, 120);
  const cidade = limpa(body.cidade, 120);
  const fone = telefone(limpa(body.whatsapp, 40));
  if (nome.length < 2) return NextResponse.json({ erro: "Digite seu nome." }, { status: 422 });
  if (!fone) return NextResponse.json({ erro: "Confira o WhatsApp com DDD." }, { status: 422 });
  if (cidade.length < 2) return NextResponse.json({ erro: "Digite a cidade onde você mora." }, { status: 422 });
  if (body.aceite !== true) return NextResponse.json({ erro: "Marque a autorização de contato." }, { status: 422 });

  const destino = process.env.LAPEL_GUIA_WEBHOOK;
  if (!destino) {
    console.error("[guia] LAPEL_GUIA_WEBHOOK não configurado");
    return NextResponse.json({ erro: "Cadastro indisponível agora. Tente pelo WhatsApp." }, { status: 503 });
  }

  const utm = ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => [k, limpa(body[k], 80)])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`);

  const mensagem = [
    "Pediu o guia de como investir (flyer).",
    `Cidade onde mora: ${cidade}`,
    "Autorizou contato da Yankees (LGPD).",
    ...utm,
  ].join("\n");

  try {
    const r = await fetch(destino, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome,
        telefone: fone,
        mensagem,
        origem: "Flyer · Guia de investimento",
        pagina: "https://www.yankeesitapema.com.br/guia",
        negocio: "venda",
      }),
      cache: "no-store",
    });
    if (!r.ok) throw new Error(`Lapel respondeu ${r.status}`);
  } catch (e) {
    console.error("[guia]", e instanceof Error ? e.message : e);
    return NextResponse.json({ erro: "Não conseguimos registrar agora. Tente de novo em instantes." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
