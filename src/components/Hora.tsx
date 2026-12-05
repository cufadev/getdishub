import { useEffect, useState } from "react";

const ahora = () => new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

/** Hora real del dispositivo para los celulares simulados. Se completa en el cliente (en el servidor no se conoce). */
export function Hora() {
  const [hora, setHora] = useState("--:--");
  useEffect(() => {
    setHora(ahora());
    const t = setInterval(() => setHora(ahora()), 5000);
    return () => clearInterval(t);
  }, []);
  return <>{hora}</>;
}
