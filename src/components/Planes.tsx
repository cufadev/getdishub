import { useState } from "react";
import { Check, X } from "lucide-react";
import { track } from "@/lib/analytics";
import { whatsappHref } from "@/lib/whatsapp";

/* ---------- planes ---------- */
function PlanCard({
  name, deploy, monthly, features, cta, selected, onSelect, borderColor, shadowColor, badge, pitch, audience,
}: {
  name: string; deploy: string; monthly: string;
  features: Array<[boolean, string]>; cta: string; selected: boolean; onSelect: () => void;
  borderColor: string; shadowColor?: string; badge?: string; pitch?: string; audience?: string[];
}) {
  return (
    <div
      className="reveal p-8 relative flex flex-col"
      style={{
        background: "var(--color-surface)",
        border: `2px solid ${borderColor}`,
        boxShadow: shadowColor ? `6px 6px 0 ${shadowColor}` : "none",
      }}
    >
      {badge && (
        <div
          className="absolute -top-3 left-6 font-mono-tech text-[10px] uppercase tracking-widest px-2 py-1"
          style={{ background: "var(--color-accent)", color: "var(--color-bg)" }}
        >
          {badge}
        </div>
      )}
      <div className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--color-text)] mb-4">{name}</div>
      <div className="mb-6">
        <div className="font-display text-3xl font-extrabold text-[var(--color-text)]">{deploy}</div>
        <div className="font-mono-tech text-sm text-[var(--color-muted)] mt-1">{monthly}</div>
        {pitch && (
          <p className="font-sans text-xs text-(--color-muted) mt-3 leading-relaxed italic border-l-2 pl-3" style={{ borderColor }}>
            "{pitch}"
          </p>
        )}
      </div>
      <div className="h-px bg-[var(--color-border)] mb-5" />
      {audience && (
        <div className="mb-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-(--color-muted) mb-2">Ideal para:</div>
          <ul className="space-y-1">
            {audience.map((a) => (
              <li key={a} className="font-sans text-xs text-(--color-text) flex items-start gap-2">
                <span style={{ color: "#E8743B" }} className="shrink-0 mt-0.5">·</span>
                {a}
              </li>
            ))}
          </ul>
          <div className="h-px bg-(--color-border) mt-5" />
        </div>
      )}
      <ul className="space-y-3 mb-6 flex-1">
        {features.map(([ok, t]) => {
          const isMesaConectada = ok && t.startsWith("Mesa Conectada (NFC + QR)");
          return (
            <li key={t} className="flex items-start gap-3 text-sm">
              {ok ? <Check size={16} className="mt-0.5 shrink-0" color="#E8743B" strokeWidth={2.5} /> :
                    <X size={16} className="mt-0.5 shrink-0" color="#3a3a3a" strokeWidth={2} />}
              {isMesaConectada ? (
                <a href="/mesa-conectada" className="text-[var(--color-text)] hover:underline">{t}</a>
              ) : (
                <span className={ok ? "text-[var(--color-text)]" : "text-[#3a3a3a] line-through"}>{t}</span>
              )}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        aria-pressed={selected}
        onClick={onSelect}
        className="mt-auto block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 transition-all hover:-translate-y-0.5"
        style={{
          background: selected ? borderColor : "transparent",
          color: selected ? "#0d0d0d" : borderColor,
          border: `2px solid ${borderColor}`,
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = borderColor;
          el.style.color = "#0d0d0d";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = selected ? borderColor : "transparent";
          el.style.color = selected ? "#0d0d0d" : borderColor;
        }}
      >
        {selected ? "✓ Elegido" : `${cta} →`}
      </button>
    </div>
  );
}

const PLANES = {
  carta: { nombre: "Carta Digital", precio: 175000 },
  carta_pedido: { nombre: "Carta + Pedido", precio: 225000 },
} as const;
const HOSTING_MES = 20000;
const pesos = (n: number) => `AR$ ${n.toLocaleString("es-AR")}`;

/* nosotros: tucarta.getdishub.app · nuevo: dominio nuevo que gestionamos · propio: el cliente ya tiene */
type Donde = "nosotros" | "nuevo" | "propio";

function Resumen({ plan, donde }: { plan: keyof typeof PLANES; donde: Donde }) {
  const { nombre, precio } = PLANES[plan];
  const mitad = pesos(precio / 2);
  const hosting = donde !== "propio";
  const direccion = donde === "nuevo" ? "un dominio nuevo, a mi nombre (a cotizar)" : "tucarta.getdishub.app (incluida)";
  const regalo = plan === "carta_pedido";
  /* Los *asteriscos* son negrita en WhatsApp. */
  const mensaje = [
    "Hola! Vengo de la web de DISHub.",
    "Quiero *probar 15 días gratis*.",
    "",
    "*MI PEDIDO*",
    `• Plan: ${nombre}`,
    `• Desarrollo: ${pesos(precio)} (pago único)`,
    hosting ? `• Hosting: con ustedes, ${pesos(HOSTING_MES)} por mes` : "• Hosting: ya tengo el mío (sin mensual)",
    hosting ? `• Dirección: ${direccion}` : "• Dominio: ya tengo el mío",
    ...(regalo ? ["• Link en bio (Hub): de regalo"] : []),
    "",
    "*PAGOS*",
    "• Prueba de 15 días: gratis",
    `• Al aprobar: ${mitad}`,
    `• A los 30 días: ${mitad}`,
    "",
    "Mi local se llama: ",
  ].join("\n");
  const filas: Array<[string, string]> = [
    [nombre, `${pesos(precio)} · pago único`],
    ["Hosting", hosting ? `${pesos(HOSTING_MES)} / mes` : "Tuyo · sin mensual"],
    ...(donde === "nuevo" ? [["Dominio nuevo", "A cotizar"] as [string, string]] : []),
    ...(regalo ? [["Link en bio (Hub)", "🎁 De regalo"] as [string, string]] : []),
    ["Prueba de 15 días", "Gratis"],
    ["Al aprobar (50 %)", mitad],
    ["A los 30 días (50 %)", mitad],
  ];
  return (
    <div id="resumen" aria-live="polite" className="scroll-mt-24 mt-12 max-w-2xl mx-auto p-8" style={{ background: "var(--color-surface)", border: "2px solid #E8743B" }}>
      <div className="font-display text-xl font-extrabold uppercase text-(--color-text) mb-5">Tu pedido</div>
      <dl className="mb-6">
        {filas.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2 border-b border-(--color-border) font-sans text-sm">
            <dt className="text-(--color-muted)">{k}</dt>
            <dd className="text-(--color-text) text-right">{v}</dd>
          </div>
        ))}
      </dl>
      <a
        href={whatsappHref(mensaje)}
        target="_blank"
        rel="noopener"
        onClick={() => {
          track("plan_click", { plan, donde });
          track("whatsapp_click", { origen: "resumen" });
        }}
        className="block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 bg-(--color-accent) text-(--color-bg)"
      >
        Enviar por WhatsApp →
      </a>
    </div>
  );
}

export function Planes() {
  const [plan, setPlan] = useState<keyof typeof PLANES | null>(null);
  const [donde, setDonde] = useState<Donde | null>(null);
  const irA = (id: string) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  const elegir = (p: keyof typeof PLANES) => {
    setPlan(p);
    irA("hosting");
  };
  const elegirDonde = (v: Donde) => {
    setDonde(v);
    irA(plan ? "resumen" : "planes");
  };
  const mantenimiento = [
    "Hosting con HTTPS, siempre online",
    "Dirección incluida: tucarta.getdishub.app",
    "Cambios chicos que no puedas hacer desde la planilla: un texto, una foto tuya, el logo o un horario",
    "Soporte por WhatsApp en horario hábil",
    "Si algo de la carta falla, lo arreglamos sin costo",
    "Respaldo de la carta y la planilla",
    "Si algo cambia, te mandamos el QR nuevo (archivo para imprimir)",
  ];
  return (
    <section id="planes" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center text-[var(--color-text)] mb-3">
          PLANES <span className="text-(--color-text)">DIS</span><span className="text-(--color-accent)">Hub</span>
        </h2>
        <div className="reveal text-center mb-16">
          <p className="inline-block font-display font-extrabold uppercase tracking-wide text-lg sm:text-2xl bg-(--color-accent) text-(--color-bg) px-5 py-3" style={{ boxShadow: "5px 5px 0 var(--color-accent-shadow)" }}>★ 15 días de prueba gratis, antes de pagar</p>
          <p className="mt-5 font-display font-bold uppercase text-base sm:text-lg text-(--color-text)">🎁 Link en bio (Hub) <span className="text-(--color-accent)">de regalo</span> con Carta + Pedido</p>
          <p className="font-sans text-xs text-(--color-muted) mt-1">El Hub es una sola página para tu Instagram con carta, pedido, ubicación y horarios. Va con el plan, uses nuestro hosting o el tuyo. Hasta enero 2027.</p>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--color-muted)] mt-5">// desarrollo en un solo pago · hosting opcional</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PlanCard
            name="Carta Digital" deploy="AR$ 175.000" monthly="pago único · sin hosting"
            audience={["Cafés y bares", "Restaurantes", "Locales que ya reciben pedidos por otro lado"]}
            features={[
              [true,  "Carta digital con tu marca"],
              [true,  "Mobile-first, rápida y liviana"],
              [true,  "Planilla de Google para editar precios y platos"],
              [true,  "QR de la carta (archivo listo para imprimir)"],
              [true,  "Datos del local: Instagram, WiFi, horarios y cómo llegar"],
              [true,  "Link directo a tus reseñas de Google"],
              [false, "Pedido por WhatsApp"],
              [false, "Especiales con vigencia automática"],
            ]}
            cta="Quiero la Carta Digital" selected={plan === "carta"} onSelect={() => elegir("carta")} borderColor="#f5f0e8" shadowColor="#6b6b6b"
          />
          <PlanCard
            name="Carta + Pedido" deploy="AR$ 225.000" monthly="pago único · sin hosting"
            audience={["Pizzerías y empanaderías", "Delivery y take away", "Locales con pedidos por WhatsApp"]}
            features={[
              [true, "Todo lo de Carta Digital"],
              [true, "Carrito: el cliente arma el pedido en la carta"],
              [true, "El pedido te llega ordenado por WhatsApp"],
              [true, "Especiales del día con vigencia automática"],
              [true, "Sin comisiones por venta"],
              [true, "🎁 Link en bio (Hub) de regalo"],
            ]}
            cta="Quiero Carta + Pedido" selected={plan === "carta_pedido"} onSelect={() => elegir("carta_pedido")} borderColor="#E8743B" shadowColor="#b85a2b" badge="Recomendado"
          />
        </div>

        <p className="reveal mt-8 text-center font-sans text-sm text-(--color-muted) max-w-3xl mx-auto">
          Valores de diciembre 2026/enero 2027, en pesos argentinos. Incluyen el armado, la configuración y 30 días de ajustes después de publicar. Pago: nada durante los 15 días de prueba; 50 % al aprobar y 50 % a los 30 días.
        </p>

        <div id="hosting" className="mt-24 scroll-mt-24">
          <h3 className="reveal font-display text-2xl sm:text-4xl font-extrabold text-center text-[var(--color-text)] mb-3">
            ¿DÓNDE VIVE TU CARTA?
          </h3>
          <p className="reveal font-sans text-[var(--color-muted)] text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            Los precios de arriba son solo el desarrollo. Elegí la opción que te calce.
          </p>
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="reveal p-8 flex flex-col" style={{ background: "var(--color-surface)", border: "2px solid #2a2a2a" }}>
              <div className="font-display text-xl font-extrabold uppercase text-[var(--color-text)] mb-2">Ya tengo hosting y dominio</div>
              <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed mb-4">
                Nos sumamos al tuyo: publicamos la carta ahí. Sin cargo mensual con nosotros.
              </p>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--color-muted)] mt-auto mb-4">Bienvenido, sin vueltas</div>
              <button
                type="button"
                aria-pressed={donde === "propio"}
                onClick={() => elegirDonde("propio")}
                className="block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 transition-all hover:-translate-y-0.5"
                style={{ border: "2px solid #f5f0e8", background: donde === "propio" ? "#f5f0e8" : "transparent", color: donde === "propio" ? "#0d0d0d" : "#f5f0e8" }}
              >
                {donde === "propio" ? "✓ Elegido" : "Ya tengo el mío →"}
              </button>
            </div>
            <div
              className="reveal p-8 flex flex-col"
              style={{ background: "var(--color-surface)", border: "2px solid #E8743B", boxShadow: "6px 6px 0 #b85a2b" }}
            >
              <div className="font-display text-xl font-extrabold uppercase text-[var(--color-text)] mb-1">Con nosotros</div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--color-accent)] mb-1">Promo</div>
              <div className="font-display text-3xl font-extrabold text-[var(--color-accent)] mb-1">
                <s className="mr-3 text-xl font-bold text-[var(--color-muted)]">
                  <span className="sr-only">Precio anterior </span>AR$ 35.000
                </s>
                <span className="inline-block whitespace-nowrap">AR$ 20.000 / mes</span>
              </div>
              <div className="font-mono-tech text-xs text-[var(--color-muted)] mb-5">hosting + subdominio + mantenimiento</div>
              <ul className="space-y-3 mb-6">
                {mantenimiento.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0" color="#E8743B" strokeWidth={2.5} />
                    <span className="text-[var(--color-text)]">{t}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                aria-pressed={donde === "nosotros"}
                onClick={() => elegirDonde("nosotros")}
                className="mt-auto block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 transition-all hover:-translate-y-0.5"
                style={{ border: "2px solid #E8743B", background: donde === "nosotros" ? "#E8743B" : "transparent", color: donde === "nosotros" ? "#0d0d0d" : "#E8743B" }}
              >
                {donde === "nosotros" ? "✓ Elegido" : "Quiero el hosting →"}
              </button>
            </div>
            <div className="reveal p-8 flex flex-col" style={{ background: "var(--color-surface)", border: "2px solid #2a2a2a" }}>
              <div className="font-display text-xl font-extrabold uppercase text-(--color-text) mb-2">Quiero un dominio nuevo</div>
              <p className="font-sans text-sm text-(--color-muted) leading-relaxed mb-4">
                ¿Estás abriendo y querés una dirección tuya, como tulocal.com.ar, sin ocuparte? La registramos a tu nombre y la gestionamos.
              </p>
              <div className="font-mono-tech text-xs text-(--color-muted) mt-auto mb-4">{pesos(HOSTING_MES)} / mes con todo lo de “Con nosotros” + dominio a cotizar</div>
              <button
                type="button"
                aria-pressed={donde === "nuevo"}
                onClick={() => elegirDonde("nuevo")}
                className="block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 transition-all hover:-translate-y-0.5"
                style={{ border: "2px solid #f5f0e8", background: donde === "nuevo" ? "#f5f0e8" : "transparent", color: donde === "nuevo" ? "#0d0d0d" : "#f5f0e8" }}
              >
                {donde === "nuevo" ? "✓ Elegido" : "Quiero el mío →"}
              </button>
            </div>
          </div>
        </div>

        {plan && donde !== null && (
          <div className="scroll-mt-24">
            <Resumen plan={plan} donde={donde} />
          </div>
        )}

        <div className="reveal mt-10 font-mono-tech text-xs text-[var(--color-muted)] space-y-1 max-w-4xl mx-auto">
          <p>* El mantenimiento no incluye rediseños, secciones nuevas ni rehacer una sección existente, fotografía gastronómica o la impresión del QR; se cotizan aparte. El QR se entrega como archivo digital: la impresión y la colocación corren por tu cuenta.</p>
          <p>* Con nosotros, tu carta queda en tucarta.getdishub.app sin costo extra. Con un dominio nuevo (.com.ar o .com), la compra y renovación se cotizan aparte. Si ya tenés hosting y dominio, siguen por tu cuenta.</p>
        </div>
      </div>
    </section>
  );
}

/* Versión corta para la home: precio y salto al pedido en /cartas. */
export function PlanesResumen() {
  const detalle = {
    carta: "Tu carta con tu marca, QR y planilla para editar precios.",
    carta_pedido: "Todo lo anterior, más carrito y pedido ordenado por WhatsApp.",
  };
  return (
    <section id="planes" className="border-b border-(--color-border)">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-(--color-text) mb-8">
          PLANES DIS<span className="text-(--color-accent)">Hub</span>
        </h2>
        <p className="reveal inline-block font-display font-extrabold uppercase tracking-wide text-lg sm:text-2xl bg-(--color-accent) text-(--color-bg) px-5 py-3 mb-12" style={{ boxShadow: "5px 5px 0 var(--color-accent-shadow)" }}>
          ★ 15 días de prueba gratis, antes de pagar
        </p>
        <div className="grid sm:grid-cols-2 gap-6 text-left">
          {(Object.keys(PLANES) as Array<keyof typeof PLANES>).map((k) => (
            <div key={k} className="reveal p-8" style={{ background: "var(--color-surface)", border: "2px solid var(--color-accent)" }}>
              <h3 className="font-display text-xl font-extrabold uppercase text-(--color-text) mb-2">{PLANES[k].nombre}</h3>
              <div className="font-display text-3xl font-extrabold text-(--color-text)">{pesos(PLANES[k].precio)}</div>
              <div className="font-mono-tech text-xs text-(--color-muted) mt-1 mb-4">pago único · sin hosting</div>
              <p className="font-sans text-sm text-(--color-muted) leading-relaxed">{detalle[k]}</p>
            </div>
          ))}
        </div>
        <p className="reveal font-sans text-sm text-(--color-muted) mt-8 mb-6">Hosting con nosotros, opcional: {pesos(HOSTING_MES)} por mes. 🎁 Con Carta + Pedido, link en bio (Hub) de regalo hasta enero 2027.</p>
        <a href="/cartas#planes" onClick={() => track("cta_armar_pedido")} className="reveal inline-block font-display font-extrabold uppercase tracking-wide text-sm px-8 py-4 bg-(--color-accent) text-(--color-bg)">
          Armar mi pedido →
        </a>
      </div>
    </section>
  );
}
