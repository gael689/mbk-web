/* Planes de MBK (web), SIN precios: Gael pidió el 07/12/2026 la página de planes pero sin precio.
 * Los números propuestos están en ../mbk/estrategia-precios-dic-2026.md y no se publican hasta que Gael y
 * Belén los confirmen. Solo se afirma lo que el sistema ya hace y lo que la web ya dice del acompañamiento
 * (sin frecuencias ni reuniones, sin descuentos, sin usuarios de empleado). La prueba gratis de 14 días existe
 * desde la v1.16 del sistema (mbksistema.com.ar/registro). */
import { SIGNUP_URL, TRIAL_DAYS } from "./site";

export type Plan = {
  id: string;
  nombre: string;
  frase: string;
  incluye: string[];
  destacado?: string;
  cta: { texto: string; href: string };
};

export const PLANES: Plan[] = [
  {
    id: "sistema",
    nombre: "Sistema",
    frase: "Todo el sistema, para vos.",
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
    incluye: [
      "Todo lo del plan Sistema",
      "Nuestro equipo ve tu negocio desde el panel de asesoría",
      "Te acompaña a entender tus números y a decidir",
      "La forma se arma con vos, según tu negocio",
    ],
    destacado: "Recomendado",
    cta: { texto: "Solicitar demo con acompañamiento", href: "/?acomp=1&demo=1#probar" },
  },
];

/** Cómo se llega al precio, en vez del precio. */
export const COMO_EMPEZAR: string[] = [
  `Lo probás ${TRIAL_DAYS} días gratis, sin tarjeta: creás tu cuenta y te guiamos paso a paso.`,
  "O pedís una demo y te mostramos el sistema con tu rubro.",
  "Te armamos una propuesta según tu negocio y cómo lo quieras usar.",
  "Lo usás desde el celular o la computadora, sin instalar nada.",
];

export const PREGUNTAS_PLANES: { q: string; a: string }[] = [
  {
    q: "¿Cuánto sale?",
    a: "Depende de cómo lo uses: solo el sistema o con el acompañamiento de nuestro equipo. Escribinos por WhatsApp o pedí una demo y te armamos una propuesta según tu negocio.",
  },
  {
    q: "¿Lo puedo probar antes?",
    a: `Sí: creás tu cuenta y lo usás ${TRIAL_DAYS} días gratis, sin tarjeta. Arranca vacío y te guiamos paso a paso. Al terminar, tus datos quedan guardados; si querés seguir, nos escribís.`,
  },
  { q: "¿Necesito instalar algo?", a: "No. El sistema funciona desde el navegador, en el celular o en la computadora." },
];
