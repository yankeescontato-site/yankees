import { artigos, buscarArtigo } from "@/lib/artigos";
import { capaArtigo } from "@/lib/og";

// Capa de cada artigo do blog em /capas/blog/<id>: gerada no build, uma por artigo.
export const dynamicParams = false;
export function generateStaticParams() {
  return artigos.map((a) => ({ id: a.id }));
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const a = buscarArtigo((await params).id);
  if (!a) return new Response("Não encontrado", { status: 404 });
  return capaArtigo(a.titulo, a.categoria);
}
