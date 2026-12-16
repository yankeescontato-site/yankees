// Formulários do site (tabela e planta do imóvel, temporada, proprietário) → lead no Lapel.
import { NextResponse } from "next/server";
import { buscarImovel, tituloBonito, urlImovel } from "@/lib/imoveis";
import { enviarAoLapel, limpa, telefone, utms } from "@/lib/lead";

export const dynamic = "force-dynamic";

const SITE = "https://www.yankeesitapema.com.br";

const TIPOS = {
  tabela: { origem: "Site · Tabela e planta do imóvel", negocio: "venda", pedido: "Pediu tabela de preços e planta" },
  temporada: { origem: "Site · Aluguel de temporada", negocio: "locacao", pedido: "Procura aluguel de temporada" },
  proprietario: { origem: "Site · Proprietário", negocio: "venda", pedido: "Tem imóvel para vender ou alugar com a Yankees" },
  ingles: { origem: "Site · English", negocio: "venda", pedido: "Contato pela versão em inglês do site" },
} as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ erro: "Não deu para ler o formulário." }, { status: 400 });
  }
  if (limpa(body.site, 200)) return NextResponse.json({ ok: true }); // robô

  const tipo = TIPOS[limpa(body.tipo, 20) as keyof typeof TIPOS];
  if (!tipo) return NextResponse.json({ erro: "Formulário desconhecido." }, { status: 400 });

  const nome = limpa(body.nome, 120);
  const fone = telefone(limpa(body.whatsapp, 40));
  const detalhe = limpa(body.detalhe, 600);
  if (nome.length < 2) return NextResponse.json({ erro: "Digite seu nome." }, { status: 422 });
  if (!fone) return NextResponse.json({ erro: "Confira o WhatsApp com DDD." }, { status: 422 });
  if (body.aceite !== true) return NextResponse.json({ erro: "Marque a autorização de contato." }, { status: 422 });

  const imovel = typeof body.imovel === "string" ? buscarImovel(body.imovel) : undefined;
  const pagina = imovel ? `${SITE}${urlImovel(imovel)}` : `${SITE}${limpa(body.pagina, 200).startsWith("/") ? limpa(body.pagina, 200) : "/"}`;

  const mensagem = [
    `${tipo.pedido}${imovel ? `: ${tituloBonito(imovel.titulo)}${imovel.referencia ? ` (${imovel.referencia})` : ""}` : "."}`,
    detalhe && `Mensagem: ${detalhe}`,
    "Autorizou contato da Yankees (LGPD).",
    ...utms(body),
  ].filter(Boolean).join("\n");

  const erro = await enviarAoLapel({
    nome,
    telefone: fone,
    mensagem,
    origem: tipo.origem,
    pagina,
    negocio: tipo.negocio,
    ...(imovel?.referencia ? { codigo: imovel.referencia } : {}),
  });
  if (erro) return NextResponse.json({ erro }, { status: 502 });
  return NextResponse.json({ ok: true });
}
