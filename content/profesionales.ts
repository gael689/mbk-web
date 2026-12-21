/* Alianza con contadores y administradores (/profesionales). Sin precios ni comisiones: lo económico se
 * conversa por fuera (Gael, 21/12/2026). El acceso profesional todavía NO existe en el sistema: mientras
 * ACCESO_LISTO sea false, la página lo dice. Pasarlo a true recién cuando la versión 1.21 esté en línea. */
import { BarChart3, Briefcase, Store, type LucideIcon } from "./iconos";
import type { Tono } from "./modulos";

export const ACCESO_LISTO = false;

export const WHATSAPP_PROFESIONALES = "Hola, soy profesional y quiero saber más de la alianza con MBK";

export const QUE_PONE_CADA_UNO: { t: string; d: string; Icon: LucideIcon; tono: Tono }[] = [
  { t: "Vos", d: "Recomendás MBK a los clientes que hoy llevan todo en un cuaderno o en Excel, y los seguís asesorando como siempre.", Icon: Briefcase, tono: "pink" },
  { t: "Tu cliente", d: "Carga ventas, cobros y gastos desde el celular. Los datos son suyos y decide quién los puede ver.", Icon: Store, tono: "orange" },
  { t: "MBK", d: "Pone el sistema, los acompaña para empezar, te capacita y responde las consultas de uso.", Icon: BarChart3, tono: "blue" },
];

export const ACCESO_PROFESIONAL = [
  "Todos tus clientes en un panel",
  "Ventas, gastos y cobros del mes",
  "Retenciones sufridas, por tipo",
  "Caja y resultado de cada negocio",
  "Cierre del mes en Excel",
  "Solo con permiso de tu cliente",
] as const;

export const PREGUNTAS_PROFESIONALES = [
  {
    q: "¿Quiénes se pueden sumar?",
    a: "Contadores y administradores que trabajan con emprendimientos o pequeñas pymes. Si tenés otra profesión y te interesa, escribinos y lo vemos.",
  },
  {
    q: "¿Puedo ver los números de un cliente sin que lo sepa?",
    a: "No. Los datos son de tu cliente: te da el permiso y lo puede quitar cuando quiera.",
  },
  {
    q: "¿Cómo es la parte económica?",
    a: "La conversamos con cada profesional. Escribinos por WhatsApp y te contamos cómo trabajamos.",
  },
];
