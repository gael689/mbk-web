import type { ReactNode } from "react";

/* Encabezado flotante: una píldora de vidrio que queda siempre visible, también arriba de todo
 * (decisión de Gael, 06/12/2026). Sin escuchar el scroll: no hace falta JavaScript. */
export function CabeceraFlotante({ children }: { children: ReactNode }) {
  return (
    <header className="cabecera sticky top-0 z-40">
      <div className="cabecera-pildora">{children}</div>
    </header>
  );
}
