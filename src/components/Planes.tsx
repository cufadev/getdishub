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

function Resumen({ plan, hosting, dominio, onDominio }: { plan: keyof typeof PLANES; hosting: boolean; dominio: boolean; onDominio: (v: boolean) => void }) {
  const { nombre, precio } = PLANES[plan];
  const mitad = pesos(precio / 2);
  const donde = hosting
    ? `con ustedes (tucarta.getdishub.app), ${pesos(HOSTING_MES)} por mes`
    : "en mi hosting y dominio, sin mensual";
  const conDominio = hosting && dominio;
  const mensaje = `Hola! Vengo de la web de DISHub y quiero probar 15 días gratis.\nPlan: ${nombre} (${pesos(precio)}, pago único)\nDónde vive: ${donde}${hosting ? `\nDominio propio: ${dominio ? "sí, quiero cotizarlo" : "no"}` : ""}`;
  const filas: Array<[string, string]> = [
    [nombre, `${pesos(precio)} · pago único`],
    ["Hosting", hosting ? `${pesos(HOSTING_MES)} / mes` : "Tuyo · sin mensual"],
    ...(conDominio ? [["Dominio propio", "A cotizar"] as [string, string]] : []),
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
      {hosting && (
        <label className="flex items-start gap-3 mb-6 font-sans text-sm text-(--color-text) cursor-pointer">
          <input type="checkbox" checked={dominio} onChange={(e) => onDominio(e.target.checked)} className="mt-0.5 size-4 accent-(--color-accent)" />
          Además, quiero una dirección propia como tulocal.com.ar en lugar de tucarta.getdishub.app. El dominio se cotiza aparte.
        </label>
      )}
      <a
        href={whatsappHref(mensaje)}
        target="_blank"
        rel="noopener"
        onClick={() => {
          track("plan_click", { plan, hosting });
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
  const [hosting, setHosting] = useState<boolean | null>(null);
  const [dominio, setDominio] = useState(false);
  const irA = (id: string) => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  const elegir = (p: keyof typeof PLANES) => {
    setPlan(p);
    irA(hosting === null ? "hosting" : "resumen");
  };
  const elegirHosting = (v: boolean) => {
    setHosting(v);
    irA(plan ? "resumen" : "planes");
  };
  const mantenimiento = [
    "Hosting con HTTPS, siempre online",
    "Dirección incluida: tucarta.getdishub.app",
    "Cambios de contenido: todo lo que no puedas hacer vos desde la planilla",
    "Soporte por WhatsApp en horario hábil",
    "Corrección de errores sin costo",
    "Respaldo de la carta y la planilla",
    "Reposición del QR si algo cambia",
  ];
  return (
    <section id="planes" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center text-[var(--color-text)] mb-3">
          PLANES <span className="text-(--color-text)">DIS</span><span className="text-(--color-accent)">Hub</span>
        </h2>
        <div className="reveal text-center mb-16">
          <p className="inline-block font-display font-extrabold uppercase tracking-wide text-lg sm:text-2xl bg-(--color-accent) text-(--color-bg) px-5 py-3" style={{ boxShadow: "5px 5px 0 var(--color-accent-shadow)" }}>★ 15 días de prueba gratis, antes de pagar</p>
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
            Los precios de arriba son solo el desarrollo. El hosting lo elegís vos.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="reveal p-8 flex flex-col" style={{ background: "var(--color-surface)", border: "2px solid #2a2a2a" }}>
              <div className="font-display text-xl font-extrabold uppercase text-[var(--color-text)] mb-2">Ya tengo hosting y dominio</div>
              <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed mb-4">
                Si ya tenés dónde alojarla, te entregamos la carta lista para publicar. Sin cargo mensual con nosotros.
              </p>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--color-muted)] mt-auto mb-4">Bienvenido, sin vueltas</div>
              <button
                type="button"
                aria-pressed={hosting === false}
                onClick={() => elegirHosting(false)}
                className="block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 transition-all hover:-translate-y-0.5"
                style={{ border: "2px solid #f5f0e8", background: hosting === false ? "#f5f0e8" : "transparent", color: hosting === false ? "#0d0d0d" : "#f5f0e8" }}
              >
                {hosting === false ? "✓ Elegido" : "Ya tengo el mío →"}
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
                AR$ 20.000 / mes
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
                aria-pressed={hosting === true}
                onClick={() => elegirHosting(true)}
                className="mt-auto block w-full text-center font-display font-extrabold uppercase tracking-wide text-sm py-3 transition-all hover:-translate-y-0.5"
                style={{ border: "2px solid #E8743B", background: hosting === true ? "#E8743B" : "transparent", color: hosting === true ? "#0d0d0d" : "#E8743B" }}
              >
                {hosting === true ? "✓ Elegido" : "Quiero el hosting →"}
              </button>
            </div>
          </div>
        </div>

        {plan && hosting !== null && (
          <div className="scroll-mt-24">
            <Resumen plan={plan} hosting={hosting} dominio={dominio} onDominio={setDominio} />
          </div>
        )}

        <div className="reveal mt-10 font-mono-tech text-xs text-[var(--color-muted)] space-y-1 max-w-4xl mx-auto">
          <p>* El mantenimiento no incluye rediseños, secciones nuevas, fotografía gastronómica ni la impresión del QR; se cotizan aparte.</p>
          <p>* Con nosotros, tu carta queda en tucarta.getdishub.app sin costo extra. Si preferís una dirección propia (.com.ar o .com), la compra y renovación del dominio se cotizan aparte. Si ya tenés hosting y dominio, siguen por tu cuenta.</p>
        </div>
      </div>
    </section>
  );
}
