/* Planes de MBK (web). Precio visible desde el 14/12/2026, pedido de Gael: el plan Sistema arranca
 * "desde $26.000 por mes" (`PRECIO_DESDE`). El acompañamiento no muestra número: se arma según el negocio.
 * Solo se afirma lo que el sistema ya hace y lo que la web ya dice del acompañamiento (sin frecuencias ni
 * reuniones, sin descuentos, sin usuarios de empleado). La prueba gratis de 14 días existe desde la v1.16
 * del sistema (mbksistema.com.ar/registro) y es el botón principal de toda la web. */
import { SIGNUP_URL, TRIAL_DAYS } from "./site";

/** Precio de entrada del plan Sistema, en pesos por mes (también va a los datos para buscadores). */
export const PRECIO_DESDE_ARS = 26000;
/** El mismo precio, tal como se muestra. */
export const PRECIO_DESDE = `$${new Intl.NumberFormat("es-AR").format(PRECIO_DESDE_ARS)}`;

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
    nombre: "Sistema + acompañamiento",
    frase: "Belén y su equipo, a tu lado.",
    precio: { valor: "A medida", detalle: "según tu negocio" },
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

/** Cómo empezar. */
export const COMO_EMPEZAR: string[] = [
  `Lo probás ${TRIAL_DAYS} días gratis, sin tarjeta: creás tu cuenta y te guiamos paso a paso.`,
  "O pedís una demo y te mostramos el sistema con tu rubro.",
  `Solo el sistema, desde ${PRECIO_DESDE} por mes. Con acompañamiento, el precio se arma según tu negocio.`,
  "Lo usás desde el celular o la computadora, sin instalar nada.",
];

export const PREGUNTAS_PLANES: { q: string; a: string }[] = [
  {
    q: "¿Cuánto sale?",
    a: `Solo el sistema, desde ${PRECIO_DESDE} por mes. Con el acompañamiento de nuestro equipo, el precio se arma según tu negocio: escribinos por WhatsApp o pedí una demo. Antes de pagar, lo probás ${TRIAL_DAYS} días gratis, sin tarjeta.`,
  },
  {
    q: "¿Lo puedo probar antes?",
    a: `Sí: creás tu cuenta y lo usás ${TRIAL_DAYS} días gratis, sin tarjeta. Arranca vacío y te guiamos paso a paso. Al terminar, tus datos quedan guardados; si querés seguir, nos escribís.`,
  },
  { q: "¿Necesito instalar algo?", a: "No. El sistema funciona desde el navegador, en el celular o en la computadora." },
];
