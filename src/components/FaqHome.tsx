import { AccordionItem } from "@/components/site";

export const FAQ_HOME_ITEMS: Array<[string, string]> = [
  ["¿Cómo es el proceso hasta estar online?", "Nos pasás tu carta y tu logo, la armamos con tu marca, la aprobás y sale al aire con su QR."],
  ["¿Puedo probarla antes de pagar?", "Sí. Armamos la demo con tu marca y tus platos y la probás 15 días gratis antes de decidir."],
  ["¿Cuánto tarda?", "Alrededor de una semana desde que nos pasás logo, platos y precios."],
  ["¿Cómo se paga?", "Primero la probás 15 días gratis. Si la aprobás, pagás el 50 % del desarrollo y te entregamos el QR y la planilla; el otro 50 % a los 30 días, cuando cierran los ajustes. El hosting, si lo elegís, se paga por mes adelantado desde la publicación."],
  ["¿Cómo cambio precios o platos?", "Desde una planilla de Google, como editar un Excel. Sin paneles ni contraseñas."],
  ["¿Necesito saber de tecnología?", "No. Te entregamos todo funcionando y la planilla lista para que cargues tu carta."],
  ["¿Hay comisiones por venta?", "Cero. Lo que vendés es todo tuyo."],
  ["¿Qué incluye el hosting de AR$ 20.000 por mes?", "Hosting, subdominio, mantenimiento, soporte por WhatsApp, arreglo de fallas sin costo y los cambios chicos que no puedas hacer desde la planilla (un texto, una foto tuya, el logo o un horario). Los rediseños, las secciones nuevas o rehacer una existente se cotizan aparte."],
  ["¿Puedo alojar la carta por mi cuenta?", "Sí. Te la entregamos lista para publicar y no pagás mensual con nosotros."],
  ["¿Las fotos están incluidas?", "No, la sesión de fotografía gastronómica profesional se contrata por separado."],
];

export function FaqHome({ items = FAQ_HOME_ITEMS }: { items?: Array<[string, string]> }) {
  return (
    <section className="border-b border-(--color-border)">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="reveal font-display text-3xl sm:text-5xl font-extrabold text-center text-(--color-text) mb-16">
          PREGUNTAS FRECUENTES
        </h2>
        <div className="space-y-3">
          {items.map(([q, a]) => (
            <AccordionItem key={q} q={q} a={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
