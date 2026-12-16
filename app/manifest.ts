import type { MetadataRoute } from "next";

// Ícone e nome quando alguém salva o site na tela inicial do celular.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yankees Negócios Imobiliários",
    short_name: "Yankees",
    description: "Imóveis em Itapema, Porto Belo e Balneário Camboriú.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#001E7F",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
