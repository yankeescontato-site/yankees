// Envio de leads dos formulários do site ao Lapel (só no servidor).
// O endereço do webhook do Lapel tem o token da integração e nunca vai ao navegador:
// LAPEL_SITE_WEBHOOK (ou, se não existir, o LAPEL_GUIA_WEBHOOK do flyer). O campo "origem"
// diz ao Lapel de qual formulário o lead veio.

export const limpa = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

/** Celular do Brasil com DDD (10 ou 11 dígitos) ou número já com código do país. */
export function telefone(v: string): string | null {
  const d = v.replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) return "+55" + d;
  if ((d.length === 12 || d.length === 13) && d.startsWith("55")) return "+" + d;
  if (v.trim().startsWith("+") && d.length >= 8 && d.length <= 15) return "+" + d;
  return null;
}

export const utms = (body: Record<string, unknown>) =>
  ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => [k, limpa(body[k], 80)])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`);

export type Lead = {
  nome: string;
  telefone: string;
  mensagem: string;
  origem: string;
  pagina: string;
  negocio: "venda" | "locacao";
  codigo?: string;
  email?: string;
};

/** Repassa o lead ao Lapel. Devolve uma mensagem de erro para a pessoa, ou null se deu certo. */
export async function enviarAoLapel(lead: Lead): Promise<string | null> {
  const destino = process.env.LAPEL_SITE_WEBHOOK || process.env.LAPEL_GUIA_WEBHOOK;
  if (!destino) {
    console.error("[lead] LAPEL_SITE_WEBHOOK/LAPEL_GUIA_WEBHOOK não configurado");
    return "Cadastro indisponível agora. Fale com a gente pelo WhatsApp.";
  }
  try {
    const r = await fetch(destino, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      cache: "no-store",
    });
    if (!r.ok) throw new Error(`Lapel respondeu ${r.status}`);
    return null;
  } catch (e) {
    console.error("[lead]", e instanceof Error ? e.message : e);
    return "Não conseguimos registrar agora. Tente de novo em instantes.";
  }
}
