import { useEffect, useState } from "react";
import { Hora } from "@/components/Hora";

type Fila = { nombre: string; precio: string; disponible: string };

const RUBROS: Array<{ nombre: string; filas: Fila[] }> = ([
  ["Tu café", [["Cortado", "3800"], ["Flat white", "4600"], ["Tostado de jamón y queso", "7800"], ["Medialuna", "1800"], ["Licuado de frutilla", "5200"]]],
  ["Tu bar", [["Pinta rubia", "5500"], ["Pinta IPA", "6200"], ["Fernet con cola", "7000"], ["Papas con cheddar", "9500"], ["Picada para dos", "18000"]]],
  ["Tu restó", [["Milanesa napolitana", "14500"], ["Ravioles de ricota", "12800"], ["Bife de chorizo", "19500"], ["Ensalada César", "9800"], ["Flan casero", "5200"]]],
  ["Tu pizzería", [["Muzzarella", "11000"], ["Napolitana", "13000"], ["Fugazzeta", "13500"], ["Empanada de carne", "2200"], ["Faina", "1800"]]],
  ["Tu food truck", [["Burger simple", "8500"], ["Burger doble", "11000"], ["Papas fritas", "4500"], ["Pancho completo", "5000"], ["Limonada", "3500"]]],
] as Array<[string, Array<[string, string]>]>).map(([nombre, filas]) => ({
  nombre,
  filas: filas.map(([n, precio]) => ({ nombre: n, precio, disponible: "SI" })),
}));

const CAJA = { background: "var(--color-surface)", border: "2px solid var(--color-border)" };

/** Demo en vivo: se edita la "planilla" y se ve cómo queda la carta. */
export function PlanillaViva() {
  const [rubro, setRubro] = useState(0);
  const [filas, setFilas] = useState(RUBROS[0].filas);
  const [quieto, setQuieto] = useState(false);
  const elegir = (i: number) => {
    setRubro(i);
    setFilas(RUBROS[i].filas);
  };
  const cambiar = (i: number, campo: "precio" | "disponible", valor: string) =>
    setFilas((f) => f.map((fila, j) => (j === i ? { ...fila, [campo]: valor } : fila)));
  /* Rota de rubro solo, hasta que la persona toca la demo. */
  useEffect(() => {
    if (quieto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => elegir((rubro + 1) % RUBROS.length), 3000);
    return () => clearTimeout(t);
  }, [rubro, quieto]);
  const visibles = filas.filter((f) => f.disponible === "SI");

  return (
    <section id="planilla" className="border-b border-(--color-border)">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center mb-4">
          SI SABÉS USAR UNA <span className="text-(--color-accent)">PLANILLA</span>, SABÉS USAR <span className="whitespace-nowrap">DIS<span className="text-(--color-accent)">Hub</span>.</span>
        </h2>
        <p className="reveal font-sans text-lg text-(--color-muted) text-center max-w-2xl mx-auto mb-12">
          Se maneja desde Google Sheets: sin apps, paneles ni contraseñas nuevas. Probalo: tocá un precio o poné NO en un producto y mirá cómo queda en el celular de tus clientes.
        </p>
        <div className="reveal flex flex-wrap justify-center gap-2 mb-8">
          {RUBROS.map((r, k) => (
            <button
              key={r.nombre}
              type="button"
              aria-pressed={k === rubro}
              onClick={() => { setQuieto(true); elegir(k); }}
              className="px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider border"
              style={k === rubro
                ? { background: "var(--color-accent)", color: "var(--color-bg)", borderColor: "var(--color-accent)" }
                : { borderColor: "var(--color-border)", color: "var(--color-text)" }}
            >
              {r.nombre}
            </button>
          ))}
        </div>
        <div
          className="reveal grid md:grid-cols-5 gap-8 items-center"
          onPointerDown={() => setQuieto(true)}
          onFocusCapture={() => setQuieto(true)}
        >
          <div className="md:col-span-3 p-4 min-w-0" style={CAJA}>
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-(--color-muted) mb-3">
              Tu planilla
            </p>
            <table className="w-full table-fixed font-mono-tech text-xs">
              <thead>
                <tr className="text-left text-(--color-muted)">
                  <th className="py-2 font-normal">nombre</th>
                  <th className="py-2 font-normal w-20">precio</th>
                  <th className="py-2 font-normal w-20">disponible</th>
                </tr>
              </thead>
              <tbody key={rubro} className="fade-rubro">
                {filas.map((f, i) => (
                  <tr key={f.nombre} className="border-t border-(--color-border)">
                    <td className="py-2 pr-2">{f.nombre}</td>
                    <td className="py-1 pr-2">
                      <input
                        inputMode="numeric"
                        aria-label={`Precio de ${f.nombre}`}
                        value={f.precio}
                        onChange={(e) => cambiar(i, "precio", e.target.value.replace(/\D/g, "").slice(0, 7))}
                        className="w-full bg-transparent border border-(--color-border) px-1 py-1 text-(--color-text) focus:border-(--color-accent) outline-none"
                      />
                    </td>
                    <td className="py-1">
                      <select
                        aria-label={`Disponible: ${f.nombre}`}
                        value={f.disponible}
                        onChange={(e) => cambiar(i, "disponible", e.target.value)}
                        className="w-full bg-(--color-surface) border border-(--color-border) px-1 py-1 text-(--color-text)"
                      >
                        <option>SI</option>
                        <option>NO</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              type="button"
              onClick={() => setFilas(RUBROS[rubro].filas)}
              className="mt-4 font-mono-tech text-xs uppercase tracking-widest text-(--color-accent) hover:underline"
            >
              Volver a empezar
            </button>
          </div>

          {/* celular simulado: alto fijo para que no salte al ocultar productos */}
          <div className="md:col-span-2 flex justify-center">
            <div
              className="w-full max-w-[290px] p-[10px]"
              style={{ background: "#111", border: "2px solid #333", borderRadius: 46, boxShadow: "0 0 0 1px #000, 10px 12px 0 var(--color-accent-shadow), 0 30px 60px rgba(0,0,0,0.6)" }}
            >
              <div className="relative flex h-[540px] flex-col overflow-hidden bg-(--color-surface)" style={{ borderRadius: 36 }}>
                <div aria-hidden="true" className="flex items-center justify-between px-6 pt-3 font-sans text-[11px] font-semibold">
                  <span><Hora /></span>
                  <span style={{ width: 14, height: 8, borderRadius: 2, border: "1px solid currentColor" }} />
                </div>
                <div aria-hidden="true" className="absolute left-1/2 top-2 h-[22px] w-[84px] -translate-x-1/2" style={{ background: "#000", borderRadius: 999 }} />
                <div className="mx-4 mt-6 px-4 py-4 bg-(--color-accent) text-(--color-bg)" style={{ borderRadius: 14 }}>
                  <p key={rubro} className="fade-rubro font-display text-2xl font-extrabold uppercase leading-none">{RUBROS[rubro].nombre}</p>
                  <p className="font-sans text-[11px] font-semibold mt-1">Carta · Abierto ahora</p>
                </div>
                <div className="flex-1 px-5 pt-3" aria-live={quieto ? "polite" : "off"}>
                  <div key={rubro} className="fade-rubro">
                  {visibles.map((f) => (
                    <div key={f.nombre} className="flex justify-between gap-3 py-3 border-b border-(--color-border) text-sm">
                      <span>{f.nombre}</span>
                      <span className="font-bold text-(--color-accent)">${Number(f.precio).toLocaleString("es-AR")}</span>
                    </div>
                  ))}
                  {!visibles.length && (
                    <p className="text-sm text-(--color-muted)">No hay productos disponibles. Poné SI en alguno.</p>
                  )}
                  </div>
                </div>
                <p className="text-center font-mono-tech text-[10px] tracking-widest text-(--color-muted)">tucarta.getdishub.app</p>
                <div aria-hidden="true" className="mx-auto mt-3 mb-3 h-[4px] w-24 bg-(--color-text) opacity-70" style={{ borderRadius: 999 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
