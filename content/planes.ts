/* Planes y precios de MBK (web). PROPUESTA: Gael pidió la página el 06/12/2026; los números salen de
 * ../mbk/propuesta-precios.md y de ../mbk/estrategia-precios-dic-2026.md y **no se publican hasta que
 * Belén los confirme**. Todo número de la web sale de acá. */

export const PRECIOS_CONFIRMADOS = false;

export type Plan = {
  id: string;
  nombre: string;
  /** Precio por mes en pesos. */
  mensual: number;
  frase: string;
  incluye: string[];
  destacado?: string;
  cta: { texto: string; href: string };
};

/** Pago anual: 12 meses al precio de 10. */
export const MESES_PAGO_ANUAL = 10;

export const PLANES: Plan[] = [
  {
    id: "sistema",
    nombre: "Sistema",
    mensual: 30000,
    frase: "Todo el sistema, para vos.",
    incluye: [
      "Ventas, cobros y cuenta corriente",
      "Costos, gastos y resultado del mes",
      "Stock, códigos de barras y etiquetas",
      "Caja por medio de pago",
      "Turnos con recordatorio por WhatsApp",
      "Órdenes de trabajo y modo mostrador",
      "Tutoriales y ayuda por WhatsApp",
    ],
    cta: { texto: "Probarlo", href: "/?demo=1#probar" },
  },
  {
    id: "acompanamiento",
    nombre: "Sistema + acompañamiento",
    mensual: 55000,
    frase: "El sistema y Belén mirando tus números.",
    incluye: [
      "Todo lo del plan Sistema",
      "Una reunión por mes con el equipo de MBK",
      "Revisión de costos y precios",
      "Lectura del resultado y metas del mes",
      "Respuesta prioritaria por WhatsApp",
    ],
    destacado: "Recomendado",
    cta: { texto: "Quiero acompañamiento", href: "/?acomp=1#probar" },
  },
];

/** Lo que se suma a cualquier plan, por mes. */
export const EXTRAS: { t: string; precio: number | null; nota?: string }[] = [
  { t: "Otro negocio o sucursal", precio: 15000 },
  { t: "Usuario para un empleado", precio: 5000 },
  { t: "Factura electrónica", precio: null, nota: "Próximamente" },
];

export const CONDICIONES: string[] = [
  "Probás 14 días sin tarjeta.",
  "Pagando el año, 12 meses al precio de 10.",
  "Recomendás a alguien: las dos tienen 50 % off un mes.",
  "Sin permanencia: das de baja cuando quieras y tus datos se descargan a Excel.",
];

export const PROFESIONALES = {
  titulo: "¿Sos contador o administrador?",
  bajada: "Sumá a tus clientes al sistema: ellos ordenan el día a día y vos recibís los números listos.",
  puntos: [
    "Panel propio para ver a todos tus clientes en un lugar",
    "Comisión mensual por cada cliente que sume",
    "Capacitación para vos y tu equipo",
    "Sin costo para el estudio",
  ],
  cta: "Quiero ser profesional MBK",
};

export const PREGUNTAS_PLANES: { q: string; a: string }[] = [
  { q: "¿Qué pasa cuando terminan los 14 días?", a: "Te escribimos para ver cómo te fue. Si no seguís, la cuenta queda en solo lectura: tus datos no se borran." },
  { q: "¿Puedo cambiar de plan?", a: "Sí, cuando quieras, de un mes para el otro." },
  { q: "¿Los precios aumentan?", a: "Se revisan cada tres meses y te avisamos con un mes de anticipación." },
];

export const pesos = (n: number) => `$${n.toLocaleString("es-AR")}`;
