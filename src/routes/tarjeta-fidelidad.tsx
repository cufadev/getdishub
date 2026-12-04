import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SimpleNav, BrutalBtn, AccordionItem, useReveal, Preloader, ClosingCTA } from "@/components/site";
import { track } from "@/lib/analytics";
import { whatsappHref } from "@/lib/whatsapp";

const WA = whatsappHref("Hola! Vi la Tarjeta de fidelización en la web de DISHub y quiero saber más.");

const FAQ_ITEMS: Array<[string, string]> = [
  ["¿El cliente tiene que instalar una app?", "No. Escanea el QR y la tarjeta se guarda en la billetera que ya trae el celular: Apple Wallet en iPhone, Google Wallet en Android."],
  ["¿Se puede hacer trampa sumándose sellos?", "Escanear la tarjeta identifica al cliente, pero el sello lo suma el cajero con un toque. Así no se carga solo ni por error."],
  ["¿Qué pasa con los datos de mis clientes?", "Son tuyos. Cada cliente acepta explícitamente recibir novedades al sumarse y puede darse de baja desde cualquier mensaje. Sin consentimiento no se le escribe."],
  ["¿Necesito hardware?", "No. Un celular con cámara en el mostrador alcanza. Sin lectores ni terminales."],
  ["¿Está disponible ya?", "Está en desarrollo: lo estamos armando con los primeros locales. Escribinos y te sumamos a la lista de arranque."],
];

const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export const Route = createFileRoute("/tarjeta-fidelidad")({
  head: () => ({
    meta: [
      { title: "Tarjeta de fidelización en Apple y Google Wallet para locales | DISHub" },
      { name: "description", content: "Una tarjeta de sellos que vive en el Wallet del celular, sin app. Sumás el sello desde el mostrador, avisás a quienes dejaron de venir y ves cuánto te devuelve." },
      { property: "og:title", content: "Tarjeta de fidelización en el Wallet | DISHub" },
      { property: "og:description", content: "Sellos en el Wallet del cliente, sin app. Vuelven solos y ves cuánto te devuelve." },
      { name: "robots", content: "noindex, follow" },
      { property: "og:url", content: "https://getdishub.app/tarjeta-fidelidad" },
      { property: "og:image", content: "https://getdishub.app/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://getdishub.app/tarjeta-fidelidad" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schemaFAQ) }],
  }),
  component: TarjetaFidelidadPage,
});

const card = { background: "var(--color-surface)", borderLeft: "4px solid var(--color-accent)" } as const;

function TFHero() {
  return (
    <section className="border-b border-(--color-border)">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div
            className="reveal inline-block font-mono-tech text-[11px] uppercase tracking-widest text-(--color-accent) px-3 py-1 mb-8"
            style={{ border: "2px solid var(--color-accent)" }}
          >
            // Fidelización · Wallet · Sin app
          </div>
          <h1 className="reveal font-display font-extrabold text-(--color-text) leading-[0.95] text-[38px] sm:text-6xl mb-8">
            LA TARJETA QUE VIVE EN EL CELU Y HACE QUE VUELVAN.
          </h1>
          <p className="reveal font-sans text-lg text-(--color-muted) mb-10 leading-relaxed">
            El cliente escanea un QR y su tarjeta de sellos queda en Apple Wallet o Google Wallet.
            Vos sumás el sello desde el mostrador y, si deja de venir, la tarjeta se encarga de avisarle.
          </p>
          <div className="reveal flex flex-wrap gap-4">
            <BrutalBtn
              href={WA}
              variant="primary"
              target="_blank"
              rel="noopener"
              onClick={() => track("whatsapp_click", { origen: "tarjeta_fidelidad" })}
            >
              Quiero la mía <ArrowRight size={16} />
            </BrutalBtn>
            <BrutalBtn href="/#hub" variant="secondary">Ver todo DISHub</BrutalBtn>
          </div>
        </div>
        <div className="reveal">
          <img
            src="/img/fidelidad/sellos-6.png"
            alt="Tarjeta de sellos con seis cafés completados y tres por completar"
            width={750}
            height={246}
            className="w-full h-auto"
            style={{ border: "2px solid var(--color-border)" }}
          />
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-(--color-muted) mt-3">
            Así se dibuja la tarjeta de verdad · 6 de 9 sellos
          </p>
        </div>
      </div>
    </section>
  );
}

function TFComo() {
  const steps = [
    ["01", "EL CLIENTE ESCANEA UN QR", "Pone nombre y mail, acepta recibir novedades y su tarjeta queda guardada en el Wallet. Una sola vez."],
    ["02", "VOS SUMÁS EL SELLO", "En el mostrador escaneás su tarjeta con la cámara y tocás “+1”. Ese toque confirma que la venta fue real."],
    ["03", "SE ACTUALIZA SOLA", "El sello nuevo aparece en el celu del cliente al instante, con un aviso en la pantalla de bloqueo."],
  ];
  return (
    <section className="border-b border-(--color-border)">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center text-(--color-text) mb-16">
          CÓMO FUNCIONA
        </h2>
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {steps.map(([n, t, d]) => (
            <div key={n} className="reveal p-6 h-full" style={card}>
              <div className="font-display text-5xl font-extrabold text-(--color-accent) mb-3">{n}</div>
              <h3 className="font-display font-bold uppercase tracking-wide text-(--color-text) mb-2">{t}</h3>
              <p className="font-sans leading-relaxed" style={{ fontSize: "14px", color: "#9a9a9a" }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TFVuelven() {
  return (
    <section className="border-b border-(--color-border)">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-(--color-text) mb-6">
          SI DEJAN DE VENIR, SE LO RECUERDA.
        </h2>
        <p className="reveal font-sans text-lg text-(--color-muted) mb-8 leading-relaxed">
          Elegís cuántos días sin venir son “demasiados” y qué decirles. Desde ahí es automático, y a cada
          cliente se le escribe una sola vez por ausencia.
        </p>
        <p className="reveal font-sans text-(--color-text) p-6 text-left" style={card}>
          “Hace rato que no te vemos por acá. Pasá esta semana y tu próximo café va de nuestra cuenta.”
        </p>
        <p className="reveal font-sans text-sm text-(--color-muted) mt-6">
          Solo recibe el aviso quien aceptó recibir comunicaciones, y cada mensaje trae su link para darse de baja.
        </p>
      </div>
    </section>
  );
}

function TFIncluye() {
  const items = [
    ["Tu marca", "Logo y colores propios en la tarjeta y en la página de registro."],
    ["Apple y Google Wallet", "Funciona en iPhone y en Android, sin instalar nada."],
    ["Premio a tu medida", "“Comprá 9 y el 10º va por la casa”, o la cantidad que quieras."],
    ["Mostrador con la cámara", "Escaneás la tarjeta y sumás el sello. Alcanza con un celular."],
    ["Campañas y reconquista", "Mensajes a quienes aceptaron, con baja en un toque."],
    ["Panel de resultados", "Visitas, ingresos estimados, mejores clientes y quién está por irse."],
  ];
  return (
    <section className="border-b border-(--color-border)">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center text-(--color-text) mb-16">
          QUÉ INCLUYE
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(([t, d]) => (
            <div key={t} className="reveal p-6" style={card}>
              <h3 className="font-display font-bold uppercase tracking-wide text-(--color-text) mb-2">{t}</h3>
              <p className="font-sans text-sm leading-relaxed" style={{ color: "#9a9a9a" }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TFFaq() {
  return (
    <section className="border-b border-(--color-border)">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center text-(--color-text) mb-16">
          PREGUNTAS FRECUENTES
        </h2>
        <div className="space-y-3">
          {FAQ_ITEMS.map(([q, a]) => (
            <AccordionItem key={q} q={q} a={a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TarjetaFidelidadPage() {
  useReveal();
  const [ready, setReady] = useState(false);
  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text)">
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <SimpleNav badge="// Tarjeta de fidelización" />
      <TFHero />
      <TFComo />
      <TFVuelven />
      <TFIncluye />
      <TFFaq />
      <ClosingCTA />
    </div>
  );
}
