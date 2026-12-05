import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SimpleNav, useReveal, Preloader, ClosingCTA } from "@/components/site";
import { Marco } from "@/components/CartasEjemplo";
import { Planes } from "@/components/Planes";
import { PlanillaViva } from "@/components/PlanillaViva";
import { FaqHome, FAQ_HOME_ITEMS } from "@/components/FaqHome";
import { EJEMPLOS, type EjemploKey } from "@/lib/rubros";

const SITE = "https://getdishub.app";
const TITULO = "Carta digital con WhatsApp: precios y ejemplos | DISHub";
const DESCRIPCION =
  "Carta digital con QR y pedidos por WhatsApp, editable desde Google Sheets. Desde AR$ 175.000 y 15 días de prueba gratis. Mirá ejemplos y armá tu pedido.";

const FAQ_CARTAS: Array<[string, string]> = [
  ["¿Cuánto cuesta una carta digital?", "La Carta Digital cuesta AR$ 175.000 y la Carta + Pedido por WhatsApp AR$ 225.000, en pago único. El hosting con nosotros es opcional: AR$ 20.000 por mes. Valores de diciembre 2026/enero 2027."],
  ["¿Puedo usar mi carta de Canva o en PDF?", "Sí, nos sirve como punto de partida. La convertimos en una carta pensada para el celular, que actualizás desde una planilla de Google sin volver a exportar el archivo."],
  ["¿Cómo llegan los pedidos por WhatsApp?", "El cliente arma el pedido en la carta y te llega ordenado a tu WhatsApp, con lo que pidió y el total. No hay comisiones por venta."],
  ...FAQ_HOME_ITEMS.filter(([q]) => /probarla|tarda|paga\?|cambio precios|por mi cuenta/.test(q)),
];

const schemaServicio = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Carta digital con pedidos por WhatsApp",
  "provider": { "@type": "Organization", "@id": `${SITE}/#organization`, "name": "DISHub", "url": SITE },
  "areaServed": "Argentina",
  "url": `${SITE}/cartas`,
  "offers": [
    { "@type": "Offer", "name": "Carta Digital", "price": "175000", "priceCurrency": "ARS" },
    { "@type": "Offer", "name": "Carta + Pedido por WhatsApp", "price": "225000", "priceCurrency": "ARS" },
  ],
};

const schemaFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQ_CARTAS.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })),
};

const schemaCartas = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "DISHub", "item": `${SITE}/` },
        { "@type": "ListItem", "position": 2, "name": "Cartas digitales", "item": `${SITE}/cartas` },
      ],
    },
    {
      "@type": "ItemList",
      "name": "Cartas digitales hechas con DISHub",
      "itemListElement": Object.values(EJEMPLOS).map((e, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": `${e.nombre} — ${e.tipo}`,
        "url": new URL(e.url, SITE).href,
      })),
    },
  ],
};

/* Problema típico del rubro y cómo lo resuelve la carta. Solo lo que se ve en cada carta. */
const CASOS: Array<{ k: EjemploKey; estado: string; problema: string; solucion: string }> = [
  {
    k: "olazabal",
    estado: "Carta real",
    problema: "La carta del café es un PDF o una foto que se lee mal en el celular, y no se parece a la marca del local.",
    solucion:
      "Una carta pensada para el celular, con la paleta, la tipografía y las ilustraciones propias del café. Se llega con un QR en la mesa y la barra.",
  },
  {
    k: "pesto",
    estado: "Carta real",
    problema: "Variedades y precios que cambian, y una carta impresa que se queda vieja cada vez que sube un ingrediente.",
    solucion:
      "Pizzas y empanadas por sección, cada una con su descripción y precio, y el pedido armado con un contador. Los cambios se hacen desde una planilla de Google.",
  },
  {
    k: "lugo",
    estado: "Carta real",
    problema: "Los productos son congelados para hornear en casa, y el cliente necesita saber cómo prepararlos. En una lista de precios no hay dónde decirlo.",
    solucion:
      "Cada producto muestra peso, temperatura y tiempo de horneado junto al precio, para que el cliente lo vea antes de pedir.",
  },
  {
    k: "bastards",
    estado: "Carta de ejemplo",
    problema: "El menú de delivery es una foto o un PDF largo donde las promos se pierden, los precios cuestan encontrarlos y armar el pedido es escribir un mensaje a mano.",
    solucion:
      "Promos a la vista arriba, el menú por categorías con foto y precio, y una comanda que suma cantidades y total mientras el cliente elige. En esta demo el pedido es simulado.",
  },
  {
    k: "ronnin",
    estado: "Carta de ejemplo",
    problema: "Los pedidos llegan por WhatsApp desordenados: mensajes sueltos, sin cantidades claras y con precios que hay que reconfirmar.",
    solucion:
      "El cliente arma el pedido en la carta y te llega ordenado por WhatsApp, con lo que pidió y el total. Sin comisiones.",
  },
  {
    k: "burgermust",
    estado: "Carta de ejemplo",
    problema: "En una hamburguesería la foto vende, pero en una lista de precios o un PDF casi no se ve.",
    solucion:
      "La carta se recorre como un feed de fotos a pantalla completa, con vista en grilla y carrito para pedir por WhatsApp.",
  },
  {
    k: "malajunta",
    estado: "Demo",
    problema: "En delivery cada burga tiene tamaños y extras, y tomar eso por mensaje lleva idas y vueltas.",
    solucion: "Burgas en tres tamaños, extras y el pedido listo para mandar por WhatsApp.",
  },
  {
    k: "estiloburger",
    estado: "Carta de ejemplo",
    problema: "Muchas hamburgueserías tienen una identidad fuerte y una carta que se ve igual a cualquier otra.",
    solucion: "Carta con estética de fanzine fotocopiado y carrito: el pedido sale armado por WhatsApp, para delivery o retiro.",
  },
];

/* Orden en la grilla: la grande primero y la ancha cierra la última fila. */
const ORDEN: EjemploKey[] = ["pesto", "lugo", "bastards", "ronnin", "burgermust", "olazabal", "malajunta", "estiloburger"];

export const Route = createFileRoute("/cartas")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRIPCION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRIPCION },
      { name: "twitter:image", content: "https://getdishub.app/og-image.png" },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRIPCION },
      { property: "og:url", content: "https://getdishub.app/cartas" },
      { property: "og:image", content: "https://getdishub.app/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://getdishub.app/cartas" }],
    scripts: [schemaCartas, schemaServicio, schemaFaq].map((s) => ({ type: "application/ld+json", children: JSON.stringify(s) })),
  }),
  component: CartasPage,
});

function CartasPage() {
  useReveal();
  const [ready, setReady] = useState(false);
  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text)">
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <SimpleNav badge="// Cartas" />

      <section className="border-b border-(--color-border)">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-12 text-center">
          <h1 className="reveal font-display text-3xl sm:text-5xl font-extrabold uppercase">Carta digital con pedidos por <span className="text-(--color-accent)">WhatsApp</span></h1>
          <p className="reveal font-sans text-lg text-(--color-muted) leading-relaxed mt-5">
            Tu carta con tu marca y su QR: el cliente elige y el pedido te llega ordenado, sin comisiones. Y la manejás vos desde una planilla de Google. Mirá las cartas en vivo, es lo que ve un cliente al escanear.
          </p>
          <a href="#planes" className="reveal inline-block mt-6 font-mono-tech text-xs uppercase tracking-widest text-(--color-accent) hover:underline">
            Ver precios y armar mi pedido ↓
          </a>
        </div>
      </section>

      <section className="border-b border-(--color-border)">
        <h2 className="reveal font-display text-2xl sm:text-4xl font-extrabold text-center pt-16 px-6">OCHO CARTAS. OCHO ESTILOS.</h2>
        <div className="mx-auto max-w-6xl px-6 py-12 grid grid-flow-row-dense gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ORDEN.map((k) => {
            const c = CASOS.find((x) => x.k === k)!;
            const e = EJEMPLOS[k];
            const grande = k === "pesto";
            const ancha = k === "olazabal";
                        return (
              <article
                key={k}
                className={`reveal p-5 flex flex-col items-center gap-5 min-w-0 ${
                  grande ? "md:col-span-2 lg:row-span-2" : ancha ? "md:col-span-2 lg:flex-row lg:items-start" : ""
                }`}
                style={{
                  background: "var(--color-surface)",
                  border: grande ? "2px solid var(--color-accent)" : "2px solid var(--color-border)",
                }}
              >
                <div className={`shrink-0 ${grande ? "w-[302px] h-[566px] lg:w-[423px] lg:h-[793px]" : "w-[212px] h-[397px]"}`}>
                  <div className={`w-[300px] origin-top-left ${grande ? "lg:scale-[1.4]" : "scale-[0.7]"}`}>
                    <Marco k={k} />
                  </div>
                </div>
                <div className="min-w-0 self-stretch flex flex-col flex-1">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-(--color-muted)">
                    {c.estado} · {e.tipo}
                  </span>
                  <h3 className={`font-display font-extrabold uppercase mt-2 mb-3 ${grande ? "text-4xl" : "text-xl"}`}>{e.nombre}</h3>
                  {grande || ancha ? (
                    <>
                      <p className="font-sans text-sm text-(--color-muted) leading-relaxed mb-3">{c.problema}</p>
                      <p className="font-sans text-sm text-(--color-text) leading-relaxed mb-4">{c.solucion}</p>
                    </>
                  ) : (
                    <p className="font-sans text-sm text-(--color-muted) leading-relaxed mb-4">{e.nota}</p>
                  )}
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noopener"
                    className="mt-auto font-mono-tech text-xs uppercase tracking-widest text-(--color-accent) hover:underline"
                  >
                    Abrir en pantalla completa →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <PlanillaViva />

      <Planes />

      <FaqHome items={FAQ_CARTAS} />

      <ClosingCTA />
    </div>
  );
}
