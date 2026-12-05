import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SimpleNav, useReveal, Preloader, ClosingCTA } from "@/components/site";
import { HubPropio } from "@/components/HubPropio";

const TITULO = "Link en bio para restaurantes, bares y cafés | DISHub";
const DESCRIPCION =
  "Link en bio para gastronomía: carta, pedido por WhatsApp, ubicación y horarios con tu marca, en un solo link para Instagram. De regalo con el plan Carta + Pedido.";
const miga = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "DISHub", "item": "https://getdishub.app/" },
    { "@type": "ListItem", "position": 2, "name": "Link en bio", "item": "https://getdishub.app/hub" },
  ],
};

export const Route = createFileRoute("/hub")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRIPCION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRIPCION },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRIPCION },
      { property: "og:url", content: "https://getdishub.app/hub" },
      { property: "og:image", content: "https://getdishub.app/og-image.png" },
    ],
    links: [
      { rel: "canonical", href: "https://getdishub.app/hub" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Anton&family=Playfair+Display:wght@900&family=Special+Elite&display=swap" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(miga) }],
  }),
  component: HubPage,
});

function HubPage() {
  useReveal();
  const [ready, setReady] = useState(false);
  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text)">
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <SimpleNav badge="// Link en bio" />
      <HubPropio />
      <ClosingCTA />
    </div>
  );
}
