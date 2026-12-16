"use client";
// Medição: Pixel da Meta "Pixel Yankees site Lapel" (portfólio Yankees Imóveis, visível nas contas
// Yankees Ads New, PROFOR, Klein da Palma e N1) e Vercel Analytics.
// Antes (até 16/12/2026) era o "Yankees Site Novo" 759542762926603, do portfólio Yankees Negócios Imobiliarios.
// Todo clique em link do WhatsApp vira o evento "Contact"; formulário enviado vira "Lead"
// (ver components/FormLead.tsx). Sem o ID do Pixel nada da Meta é carregado.
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Analytics } from "@vercel/analytics/next";

const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID || "4197072667257504";

type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window { fbq?: Fbq }
}

/** Dispara um evento padrão da Meta, se o Pixel estiver carregado. */
export function evento(nome: "Contact" | "Lead" | "ViewContent", dados?: Record<string, unknown>) {
  window.fbq?.("track", nome, dados);
}

export default function Rastreio() {
  const pathname = usePathname();
  const primeira = useRef(true);

  // PageView a cada troca de página (o primeiro sai junto com o script).
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    window.fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.href.startsWith("https://wa.me/")) evento("Contact", { content_name: "WhatsApp", content_category: location.pathname });
      else if (a.href.startsWith("tel:")) evento("Contact", { content_name: "Telefone", content_category: location.pathname });
    };
    document.addEventListener("click", aoClicar, { capture: true });
    return () => document.removeEventListener("click", aoClicar, { capture: true });
  }, []);

  return (
    <>
      <Analytics />
      {PIXEL && (
        <Script id="pixel-meta" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL.replace(/\D/g, "")}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
