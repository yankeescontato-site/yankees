import Link from "next/link";
import { Seta } from "./Icones";
import { type Artigo, dataArtigo, urlArtigo } from "@/lib/artigos";

export default function ArtigoCard({ a }: { a: Artigo }) {
  const meta = [a.categoria, dataArtigo(a.data)].filter(Boolean).join(" · ");
  return (
    <Link href={urlArtigo(a)} className="artigo-card">
      {/* capa tipográfica gerada no build (app/capas/blog/[id]) */}
      <img className="artigo-capa" src={`/capas/blog/${a.id}`} alt="" loading="lazy" width={1200} height={630} />
      {meta && <span className="artigo-meta">{meta}</span>}
      <h3>{a.titulo}</h3>
      <p>{a.resumo}</p>
      <span className="link-texto">Ler artigo <Seta /></span>
    </Link>
  );
}
