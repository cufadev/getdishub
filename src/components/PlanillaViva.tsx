import { useState } from "react";

type Fila = { nombre: string; precio: string; disponible: string };

const INICIAL: Fila[] = [
  { nombre: "Cortado", precio: "3800", disponible: "SI" },
  { nombre: "Flat white", precio: "4600", disponible: "SI" },
  { nombre: "Tostado de jamón y queso", precio: "7800", disponible: "SI" },
  { nombre: "Medialuna", precio: "1800", disponible: "SI" },
  { nombre: "Licuado de frutilla", precio: "5200", disponible: "SI" },
];

const CAJA = { background: "var(--color-surface)", border: "2px solid var(--color-border)" };

/** Demo en vivo: se edita la "planilla" y se ve cómo queda la carta. */
export function PlanillaViva() {
  const [filas, setFilas] = useState(INICIAL);
  const cambiar = (i: number, campo: "precio" | "disponible", valor: string) =>
    setFilas((f) => f.map((fila, j) => (j === i ? { ...fila, [campo]: valor } : fila)));
  const visibles = filas.filter((f) => f.disponible === "SI");

  return (
    <section id="planilla" className="border-b border-(--color-border)">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center mb-4">
          CAMBIÁ UN PRECIO. MIRÁ LA CARTA.
        </h2>
        <p className="reveal font-sans text-lg text-(--color-muted) text-center max-w-2xl mx-auto mb-12">
          Probalo: tocá un precio o poné NO en un producto y mirá cómo queda en el celular de tus clientes.
        </p>
        <div className="reveal grid md:grid-cols-5 gap-8 items-start">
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
              <tbody>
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
              onClick={() => setFilas(INICIAL)}
              className="mt-4 font-mono-tech text-xs uppercase tracking-widest text-(--color-accent) hover:underline"
            >
              Volver a empezar
            </button>
          </div>

          <div
            className="md:col-span-2 p-5"
            style={{ ...CAJA, borderColor: "var(--color-accent)", boxShadow: "6px 6px 0 var(--color-accent-shadow)" }}
            aria-live="polite"
          >
            <p className="font-display text-xl font-extrabold uppercase mb-4">Tu café</p>
            {visibles.map((f) => (
              <div key={f.nombre} className="flex justify-between gap-3 py-2 border-t border-(--color-border) text-sm">
                <span>{f.nombre}</span>
                <span className="font-bold text-(--color-accent)">${Number(f.precio).toLocaleString("es-AR")}</span>
              </div>
            ))}
            {!visibles.length && (
              <p className="text-sm text-(--color-muted)">No hay productos disponibles. Poné SI en alguno.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
