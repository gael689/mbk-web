/* Adornos suaves con los cuatro colores del logo. Todo decorativo (aria-hidden),
 * CSS puro: una trama de puntos y barras que crecen. */

/** Las cuatro barras del logo (verde, naranja, rosa, azul), animadas una vez al cargar. */
export function BarrasLogo({ className = "", animar = true }: { className?: string; animar?: boolean }) {
  const barras = [
    ["bg-green", 46],
    ["bg-orange", 74],
    ["bg-pink", 58],
    ["bg-blue", 96],
  ] as const;
  return (
    <span className={`flex items-end gap-[8%] ${className}`} aria-hidden="true">
      {barras.map(([c, h], i) => (
        <span
          key={c}
          className={`${c} ${animar ? "bar-grow" : ""} block w-full rounded-t-[35%]`}
          style={{ height: `${h}%`, ["--d" as string]: `${0.15 + i * 0.12}s` }}
        />
      ))}
    </span>
  );
}

/** Fondo de los encabezados: la misma trama de puntos de las bandas oscuras, que se pierde hacia abajo. */
export function Trama({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 ${className}`} aria-hidden="true">
      <div className="luces luces-pagina absolute inset-0" />
      <div className="trama absolute inset-0" />
    </div>
  );
}
