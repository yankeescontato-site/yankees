"use client";
import { useCallback, useEffect, useState } from "react";
import { Whats } from "./Icones";
import { linkWhats } from "@/lib/base";

export type Video = { id: string; titulo: string };

// Reels da Yankees em cards verticais; o clique abre o vídeo em tela cheia, com som, sem sair do site.
// A capa fica em /public/videos/<id>.webp; o vídeo (720p leve) fica no Supabase (bucket site-videos),
// fora do pacote do site, para cada publicação na Vercel não levar 39 MB de vídeo junto.
const VIDEOS_URL = "https://pfcvtaxeseeldyzknjex.supabase.co/storage/v1/object/public/site-videos";
export default function Videos({ lista }: { lista: Video[] }) {
  const [atual, setAtual] = useState<number | null>(null);
  const passo = useCallback((d: number) => setAtual((a) => (a == null ? a : (a + d + lista.length) % lista.length)), [lista.length]);

  useEffect(() => {
    if (atual == null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAtual(null);
      if (e.key === "ArrowRight") passo(1);
      if (e.key === "ArrowLeft") passo(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", tecla);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", tecla); };
  }, [atual, passo]);

  const v = atual == null ? null : lista[atual];

  return (
    <>
      <div className="videos">
        {lista.map((item, n) => (
          <button key={item.id} className="video-card" onClick={() => setAtual(n)} aria-label={`Assistir: ${item.titulo}`}>
            <img src={`/videos/${item.id}.webp`} alt="" loading="lazy" />
            <span className="video-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
            <span className="video-titulo">{item.titulo}</span>
          </button>
        ))}
      </div>

      {v && (
        <div className="video-modal" role="dialog" aria-label={v.titulo} onClick={(e) => e.target === e.currentTarget && setAtual(null)}>
          <button className="video-fechar" onClick={() => setAtual(null)} aria-label="Fechar">×</button>
          <div className="video-palco">
            <video key={v.id} src={`${VIDEOS_URL}/${v.id}.mp4`} poster={`/videos/${v.id}.webp`} controls autoPlay playsInline preload="auto" />
            <button className="video-nav ant" onClick={() => passo(-1)} aria-label="Vídeo anterior">‹</button>
            <button className="video-nav prox" onClick={() => passo(1)} aria-label="Próximo vídeo">›</button>
          </div>
          <a className="btn btn-whats video-cta" href={linkWhats(`Olá! Vi o vídeo "${v.titulo}" no site da Yankees e quero saber mais.`)} target="_blank" rel="noopener">
            <Whats /> Falar com um corretor
          </a>
        </div>
      )}
    </>
  );
}
