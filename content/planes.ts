/* Planes de MBK (web). Precio visible desde el 14/12/2026, pedido de Gael: el plan Sistema arranca
 * "desde $26.000 por mes" (`PRECIO_DESDE`). El plan con Belén no muestra número mientras `PRECIO_CON_BELEN_ARS`
 * sea null: dice "Te lo cotizamos". Un tercer camino, "A medida", es siempre una cotización.
 * Solo se afirma lo que el sistema ya hace y lo que la web ya dice del acompañamiento (sin frecuencias ni
 * reuniones, sin descuentos, sin usuarios de empleado). La prueba gratis de 14 días existe desde la v1.16
 * del sistema (mbksistema.com.ar/registro) y es el botón principal de toda la web. */
import { SIGNUP_URL, TRIAL_DAYS, whatsappUrl } from "./site";

/** Precio de entrada del plan Sistema, en pesos por mes (también va a los datos para buscadores). */
export const PRECIO_DESDE_ARS = 26000;
/** El mismo precio, tal como se muestra. */
const pesos = (n: number) => `$${new Intl.NumberFormat("es-AR").format(n)}`;
export const PRECIO_DESDE = pesos(PRECIO_DESDE_ARS);

/** Precio del plan Sistema + Belén, en pesos por mes. NULL = todavía sin confirmar: la web dice "Te lo
 * cotizamos". El día que Belén lo confirme se escribe acá (solo el número) y cambia en todos lados: la tarjeta,
 * la guía, "¿Cómo empiezo?", las preguntas de esta página y las de /preguntas, y llms.txt. */
export const PRECIO_CON_BELEN_ARS = null as number | null;
/** La misma frase para todos los que hablan del precio con acompañamiento. */
export const PRECIO_ACOMPANAMIENTO =
  PRECIO_CON_BELEN_ARS === null ? "el precio se arma según tu negocio" : `${pesos(PRECIO_CON_BELEN_ARS)} por mes`;

export type Plan = {
  id: string;
  nombre: string;
  frase: string;
  /** Línea de precio de la tarjeta: el número grande y lo que va al lado. */
  precio: { valor: string; detalle: string };
  incluye: string[];
  destacado?: string;
  cta: { texto: string; href: string };
  /** Segunda opción, como enlace (no compite con el botón). */
  secundario?: { texto: string; href: string };
};

export const PLANES: Plan[] = [
  {
    id: "sistema",
    nombre: "Sistema",
    frase: "Todo el sistema, para vos.",
    precio: { valor: `Desde ${PRECIO_DESDE}`, detalle: "por mes" },
    incluye: [
      "Ventas, cobros y cuenta corriente",
      "Costos, gastos y resultado del mes",
      "Stock, códigos de barras y etiquetas",
      "Caja por medio de pago",
      "Turnos con recordatorio por WhatsApp",
      "Órdenes de trabajo y modo mostrador",
      "Tutoriales en video y ayuda por WhatsApp",
    ],
    cta: { texto: `Probá gratis ${TRIAL_DAYS} días`, href: SIGNUP_URL },
  },
  {
    id: "acompanamiento",
    nombre: "Sistema + Belén",
    frase: "Belén y su equipo, a tu lado.",
    precio: PRECIO_CON_BELEN_ARS === null ? { valor: "Te lo cotizamos", detalle: "según tu negocio" } : { valor: pesos(PRECIO_CON_BELEN_ARS), detalle: "por mes" },
    incluye: [
      "Todo lo del plan Sistema",
      "Nuestro equipo ve tu negocio desde el panel de asesoría",
      "Te acompaña a entender tus números y a decidir",
      "La forma se arma con vos, según tu negocio",
    ],
    destacado: "Recomendado",
    cta: { texto: `Probá gratis ${TRIAL_DAYS} días`, href: SIGNUP_URL },
    secundario: { texto: "O pedí una demo con acompañamiento", href: "/?acomp=1&demo=1#probar" },
  },
];

/** El tercer camino: no es un paquete, es una charla. Nada de lo que nombra se promete: se evalúa. */
export const A_MEDIDA = {
  nombre: "A medida",
  frase: "Varios locales, algo para conectar o algo propio de tu negocio.",
  detalle: "Lo evaluamos y te lo cotizamos.",
};

/* ── La guía de /planes: tres preguntas y un plan ─────────────────────────── */
export type RespuestasGuia = { belen: boolean; varios: boolean; propio: boolean };
export const GUIA: { id: keyof RespuestasGuia; pregunta: string; si: string; no: string; resumenSi: string; resumenNo: string }[] = [
  { id: "belen", pregunta: "¿Querés que Belén mire tus números con vos?", si: "Sí, con Belén", no: "No, me manejo por mi cuenta", resumenSi: "Con Belén", resumenNo: "Por mi cuenta" },
  { id: "varios", pregunta: "¿Cuántos locales tenés?", si: "Más de uno", no: "Uno, o vendo online", resumenSi: "Más de un local", resumenNo: "Un local u online" },
  { id: "propio", pregunta: "¿Necesitás conectar el sistema con otra herramienta?", si: "Sí", no: "No por ahora", resumenSi: "Conectar otra herramienta", resumenNo: "Sin conexiones" },
];

/** Qué plan corresponde. Lo que hay que evaluar (varios locales o una conexión) va siempre a medida. */
export function planPara(r: RespuestasGuia): "sistema" | "acompanamiento" | "medida" {
  if (r.varios || r.propio) return "medida";
  return r.belen ? "acompanamiento" : "sistema";
}

/** WhatsApp con las respuestas ya escritas, para no volver a contarlas. */
export const whatsappGuia = (r: RespuestasGuia) =>
  whatsappUrl(`Hola, quiero cotizar el Sistema MBK a medida. ${GUIA.map((g) => (r[g.id] ? g.resumenSi : g.resumenNo)).join(" · ")}.`);

/** Cómo empezar. */
export const COMO_EMPEZAR: string[] = [
  `Lo probás ${TRIAL_DAYS} días gratis, sin tarjeta: creás tu cuenta y te guiamos paso a paso.`,
  "O pedís una demo y te mostramos el sistema con tu rubro.",
  `Solo el sistema, desde ${PRECIO_DESDE} por mes. Con acompañamiento, ${PRECIO_ACOMPANAMIENTO}.`,
  "Lo usás desde el celular o la computadora, sin instalar nada.",
];

export const PREGUNTAS_PLANES: { q: string; a: string }[] = [
  {
    q: "¿Cuánto sale?",
    a: `Solo el sistema, desde ${PRECIO_DESDE} por mes. Con el acompañamiento de nuestro equipo, ${PRECIO_ACOMPANAMIENTO}: escribinos por WhatsApp o pedí una demo. Antes de pagar, lo probás ${TRIAL_DAYS} días gratis, sin tarjeta.`,
  },
  {
    q: "¿Lo puedo probar antes?",
    a: `Sí: creás tu cuenta y lo usás ${TRIAL_DAYS} días gratis, sin tarjeta. Arranca vacío y te guiamos paso a paso. Al terminar, tus datos quedan guardados; si querés seguir, nos escribís.`,
  },
  { q: "¿Necesito instalar algo?", a: "No. El sistema funciona desde el navegador, en el celular o en la computadora." },
];
