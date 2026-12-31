"use client";

import { useEffect } from "react";

/* Los botones que llevan a un ancla (por ejemplo «Solicitar demo» → /?demo=1#probar) caían mal:
 * las secciones fuera de pantalla usan content-visibility con una altura estimada (globals.css),
 * así que el navegador calculaba la posición con alturas falsas y la página terminaba pasada o corta.
 * Al ir a un ancla, acá se dibujan todas las secciones (clase .ancla) y recién ahí se desplaza;
 * después se corrige una vez más por si algo terminó de cargar, salvo que la persona ya haya scrolleado. */
export function IrAlAncla() {
  useEffect(() => {
    const html = document.documentElement;
    let tocada = false;
    const alTocar = () => { tocada = true; };
    const timers: number[] = [];
    const limpiar = () => { timers.splice(0).forEach((t) => window.clearTimeout(t)); };

    const destino = (el: HTMLElement) => {
      const margen = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
      return Math.max(0, el.getBoundingClientRect().top + window.scrollY - margen);
    };

    const ir = (id: string, suave: boolean) => {
      const el = document.getElementById(id);
      if (!el) return false;
      limpiar();
      tocada = false;
      html.classList.add("ancla");
      requestAnimationFrame(() => requestAnimationFrame(() => {
        // Si está en una fila que se desliza de costado (las pantallitas, en el celular), también la acomoda.
        const fila = el.closest<HTMLElement>("[data-fila]");
        if (fila) fila.scrollLeft = el.offsetLeft - parseFloat(getComputedStyle(fila).scrollPaddingLeft || "0");
        window.scrollTo({ top: destino(el), behavior: suave ? "smooth" : "auto" });
        for (const ms of [900, 1800]) {
          timers.push(window.setTimeout(() => {
            if (tocada) return;
            const y = destino(el);
            if (Math.abs(window.scrollY - y) > 24) window.scrollTo({ top: y, behavior: "auto" });
          }, ms));
        }
      }));
      return true;
    };

    // Entrada directa con #ancla en la dirección.
    if (location.hash.length > 1) ir(decodeURIComponent(location.hash.slice(1)), false);

    // Clic en un enlace con #ancla: se espera a que la navegación (de Next) llegue a esa página.
    const alClic = (e: MouseEvent) => {
      // Sin mirar defaultPrevented: el <Link> de Next cancela el clic para navegar él mismo.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.hash.length < 2) return;
      const id = decodeURIComponent(url.hash.slice(1));
      if (id === "contenido") return;
      // Ya al hacer clic, para que el propio desplazamiento de Next calcule con las alturas reales.
      html.classList.add("ancla");
      const inicio = Date.now();
      const esperar = () => {
        if (location.pathname === url.pathname && ir(id, true)) return;
        if (Date.now() - inicio < 4000) timers.push(window.setTimeout(esperar, 60));
      };
      limpiar();
      timers.push(window.setTimeout(esperar, 0));
    };

    document.addEventListener("click", alClic, true);
    window.addEventListener("wheel", alTocar, { passive: true });
    window.addEventListener("touchmove", alTocar, { passive: true });
    window.addEventListener("keydown", alTocar);
    return () => {
      limpiar();
      document.removeEventListener("click", alClic, true);
      window.removeEventListener("wheel", alTocar);
      window.removeEventListener("touchmove", alTocar);
      window.removeEventListener("keydown", alTocar);
    };
  }, []);

  return null;
}
