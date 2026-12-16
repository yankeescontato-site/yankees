import type { MetadataRoute } from "next";
import { artigos, urlArtigo } from "@/lib/artigos";
import { STATUS, imoveis, urlImovel } from "@/lib/imoveis";
import { BAIRROS } from "@/lib/bairros";

// /sitemap.xml no mesmo endereço do site antigo, para o Google trocar as páginas velhas pelas novas.
const SITE = "https://www.yankeesitapema.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixas = ["/", "/blog", "/contato", "/quemsomos", ...Object.values(STATUS).map((s) => s.rota),
    "/imoveis-itapema-sc", "/imoveis-porto-belo-sc", "/imoveis-balneario-camboriu-sc",
    ...Object.keys(BAIRROS).map((b) => `/${b}`), "/aluguel-temporada", "/privacidade", "/en"];
  return [
    ...fixas.map((p) => ({ url: `${SITE}${p}` })),
    ...imoveis.map((i) => ({ url: `${SITE}${urlImovel(i)}` })),
    ...artigos.map((a) => ({ url: `${SITE}${urlArtigo(a)}`, lastModified: a.data ?? undefined })),
  ];
}
