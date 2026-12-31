"use client";

import { leerConsentimiento } from "./consentimiento";

/* Eventos que dicen si la web vende. Van a /api/medir, que los guarda en el Supabase del
 * sistema y la asesora los ve en su panel. Solo si la persona aceptó la medición (el
 * servidor lo vuelve a comprobar). Envueltos en try/catch: medir nunca rompe la web. */
export type EventoWeb =
  | "page_view"
  | "clic_whatsapp"
  | "clic_prueba_gratis"
  | "clic_demo"
  | "envio_formulario"
  | "clic_iniciar_sesion"
  | "clic_tienda"
  | "reproduce_video";

function origenDeLaVisita(): { referrer?: string; utm_source?: string; utm_medium?: string; utm_campaign?: string } {
  const out: { referrer?: string; utm_source?: string; utm_medium?: string; utm_campaign?: string } = {};
  try {
    const q = new URLSearchParams(window.location.search);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"] as const) {
      const v = q.get(k)?.trim().slice(0, 60);
      if (v) out[k] = v;
    }
    if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host && host !== window.location.hostname.replace(/^www\./, "")) out.referrer = host.slice(0, 100);
    }
  } catch {
    /* sin origen no pasa nada */
  }
  return out;
}

/* Las visitas del equipo no se cuentan. Cada uno abre la web UNA vez con ?equipo=1 en cada navegador
 * que usa (?equipo=0 lo deshace) y queda una marca local en ese navegador: no viaja a ningún lado. */
const EQUIPO = "mbk_equipo";

export function anotarEquipo() {
  try {
    const v = new URLSearchParams(window.location.search).get("equipo");
    if (v !== "1" && v !== "0") return;
    if (v === "1") window.localStorage.setItem(EQUIPO, "1");
    else window.localStorage.removeItem(EQUIPO);
    console.info(v === "1" ? "MBK: las visitas de este navegador ya no se cuentan." : "MBK: las visitas de este navegador se vuelven a contar.");
  } catch {
    /* sin almacenamiento local no se puede marcar */
  }
}

function esEquipo(): boolean {
  try {
    return window.localStorage.getItem(EQUIPO) === "1";
  } catch {
    return false;
  }
}

export function registrar(evento: EventoWeb, _datos?: Record<string, string>) {
  try {
    if (!leerConsentimiento()?.medicion || esEquipo()) return;
    void fetch("/api/medir", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ evento, ruta: window.location.pathname, ...origenDeLaVisita() }),
    }).catch(() => {});
  } catch {
    /* sin medición no pasa nada */
  }
}
