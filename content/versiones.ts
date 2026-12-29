/* Historial de versiones del Sistema MBK, muy resumido, para la página /versiones.
 * Sale de las notas de versión del propio sistema (system-mbk/frontend/src/lib/releaseNotes.ts):
 * solo lo que usa un emprendedor, sin lo interno ni lo del panel de asesoría.
 * Cuando sale una versión nueva del sistema: agregarla ARRIBA (la primera es "la actual"),
 * el mismo día que se sube el front, y actualizar ULTIMA_MODIFICACION.versiones. */
export type Version = {
  version: string;
  /** YYYY-MM-DD, o null si no hay fecha documentada. */
  fecha: string | null;
  titulo: string;
  cambios: string[];
};

export const VERSIONES: Version[] = [
  {
    version: "1.23.0",
    fecha: "2026-12-28",
    titulo: "Empezar, más fácil",
    cambios: [
      "Al crear tu cuenta cargás lo que más vendés, una venta y un gasto, y ves cuánto te queda.",
      "Ejemplos de tu rubro para practicar, que se borran con un botón.",
      "La caja carga más rápido y Ventas muestra las últimas al instante.",
    ],
  },
  {
    version: "1.21.1",
    fecha: "2026-12-23",
    titulo: "El Inicio, más rápido",
    cambios: [
      "El Inicio pide todos sus datos de una sola vez.",
      "Si hay una versión nueva, el sistema te avisa o se actualiza solo.",
    ],
  },
  {
    version: "1.21.0",
    fecha: "2026-12-21",
    titulo: "Acceso para tu contador",
    cambios: [
      "Autorizás a tu contador o administrador con su código, y le quitás el acceso cuando quieras.",
      "Entra con su propio usuario, ve tus números del mes y baja el cierre en Excel.",
    ],
  },
  {
    version: "1.20.0",
    fecha: "2026-12-21",
    titulo: "Saldo a favor y cheques",
    cambios: [
      "Si un cliente te paga de más, el sobrante queda a favor para su próxima compra.",
      "Cheques y eCheqs: la plata suma a la caja cuando se acredita, y te avisamos cuándo depositarlos.",
    ],
  },
  {
    version: "1.19.0",
    fecha: "2026-12-21",
    titulo: "La plata, en su fecha",
    cambios: [
      "El resultado del mes resta los gastos cuando los pagás, no cuando los cargás.",
      "Tarjetas: ponés a cuántos días se acredita cada medio y ves lo que falta entrar.",
    ],
  },
  {
    version: "1.18.0",
    fecha: "2026-12-21",
    titulo: "Atajos y turnos perdidos",
    cambios: [
      "Atajos en el Inicio: venta, gasto, turno, cliente, cobrar y stock, a un toque.",
      "Pagar solo una parte de un gasto pendiente.",
      "Turnos: «No vino» y «Cancelado», sin tener que borrarlos.",
      "Tus propios mensajes de WhatsApp para recordar cobros y turnos.",
    ],
  },
  {
    version: "1.15.1",
    fecha: "2026-12-06",
    titulo: "Guías de lo nuevo",
    cambios: [
      "Guías cortas en Ventas, Clientes, Productos y Mi negocio con todo lo nuevo de diciembre.",
      "El sistema registra qué pantallas se usan, cuánto tarda en cargar y los errores, para detectar dónde se complica y mejorarlo. Sin montos ni datos de tus clientes.",
    ],
  },
  {
    version: "1.14.0",
    fecha: "2026-12-06",
    titulo: "Puntos de venta, caja del mostrador y retenciones",
    cambios: [
      "Puntos de venta (feria, showroom, eventos): cada venta y gasto en su punto, y cuánto dejó cada uno en el mes.",
      "Para una feria anotás qué te llevás y al volver ves cuánto vendiste y cuánto queda, sin separar el stock.",
      "Caja del mostrador: se abre con el cambio inicial y al cerrar dice si está justa, si sobra o si falta.",
      "Desde el mostrador se busca o se crea un cliente y se le cobra lo que debe.",
      "Retenciones (Ingresos Brutos, Ganancias, IVA y otras): en la venta ves cuánto te van a entrar, y el detalle del mes sale en Excel para tu contador.",
    ],
  },
  {
    version: "1.13.0",
    fecha: "2026-12-06",
    titulo: "Cobros juntos, agenda de turnos y tu propio Excel",
    cambios: [
      "Cobrar varias ventas de una vez: todo lo que debe un cliente o el monto que te pagó.",
      "«Me deben»: quién te debe, cuánto y desde cuándo, con recordatorio por WhatsApp.",
      "Agenda de turnos por día y por semana, con recordatorio por WhatsApp.",
      "Importar tu propio Excel de stock, con precio y categoría, eligiendo las columnas.",
      "Categorías más fáciles: sugeridas al escribir y renombrables en todos los productos.",
      "Buscador de clientes en los turnos y precio unitario en la orden de trabajo.",
    ],
  },
  {
    version: "1.12.0",
    fecha: "2026-11-25",
    titulo: "Cobros en partes y modo mostrador",
    cambios: [
      "Cobros y pagos en partes, con lo que falta cobrar en la agenda de plata del Inicio.",
      "Modo mostrador para que tu equipo cargue ventas sin ver el resto del negocio.",
      "Repetir una venta, actualizar precios por porcentaje y recordar un cobro por WhatsApp.",
      "Cantidades con decimales, clientes con razón social y un resumen de tu semana los lunes.",
    ],
  },
  {
    version: "1.11.0",
    fecha: "2026-11-11",
    titulo: "Tu Caja en el Inicio",
    cambios: ["La plata de cada medio de pago, a la vista apenas entrás.", "El sistema carga más rápido."],
  },
  {
    version: "1.10.0",
    fecha: "2026-11-01",
    titulo: "Variantes, códigos de barras y órdenes de trabajo",
    cambios: [
      "Variantes de un producto (talle, color, sabor), cada una con su stock y, si hace falta, su precio.",
      "Combos con precio propio, que descuentan el stock de cada producto.",
      "Códigos de barras: se generan, se imprimen en etiquetas y se escanean con la cámara del celular o con un lector USB.",
      "Órdenes de trabajo con tu logo, para imprimir o mandar por WhatsApp.",
      "Gastos pendientes de pago, con aviso de vencimiento.",
      "Recomendaciones en Inicio con un dato útil del negocio por vez.",
      "Botón «+ Nuevo», buscador con Ctrl+K y barra fija en el celular.",
      "Mi negocio: tu logo y tus datos de contacto.",
    ],
  },
  {
    version: "1.8.0",
    fecha: "2026-10-12",
    titulo: "Stock y caja",
    cambios: [
      "Caja por medio de pago: cuánta plata hay en efectivo, transferencia, Mercado Pago y el resto, con arqueo.",
      "Control de stock por producto, con aviso cuando queda poco o se agota.",
      "Excel de stock y de caja.",
      "Una guía paso a paso la primera vez que entrás a Stock o a Caja.",
    ],
  },
  {
    version: "1.7.1",
    fecha: "2026-10-08",
    titulo: "Ventas más fáciles de corregir",
    cambios: [
      "Se puede corregir el precio de una venta ya cargada.",
      "El estado del pago siempre coincide con lo cobrado.",
      "Si se corrige el medio de pago de una venta cobrada, los totales por medio de pago quedan bien.",
    ],
  },
  {
    version: "1.7.0",
    fecha: "2026-10-06",
    titulo: "La web conectada al sistema",
    cambios: ["Las consultas que llegan desde www.mbk.com.ar entran directo al sistema, para responderlas más rápido."],
  },
  {
    version: "1.6.1",
    fecha: "2026-10-05",
    titulo: "Cobros con fecha y medio de pago",
    cambios: [
      "Cada cobro queda con su fecha y su medio de pago.",
      "La seña y el resto de un turno se pueden cobrar por medios distintos.",
    ],
  },
  {
    version: "1.6.0",
    fecha: "2026-10-04",
    titulo: "Costos en partes y medios de pago propios",
    cambios: [
      "El costo de un producto o servicio se puede dividir en insumos, mano de obra, packaging, inversión y otros.",
      "Cada negocio puede sumar sus propios medios de pago.",
      "Más cómodo desde el celular y Excel más completos.",
    ],
  },
  {
    version: "1.5.0",
    fecha: "2026-09-20",
    titulo: "Vendido y cobrado, por separado",
    cambios: [
      "Los cobros se registran en el mes en que se cobran.",
      "El tablero muestra por separado lo vendido y lo cobrado.",
      "Los productos y servicios dados de baja se pueden reactivar.",
    ],
  },
  {
    version: "1.4.0",
    fecha: "2026-08-24",
    titulo: "Turnos con pedido detallado",
    cambios: [
      "Los turnos se cargan con el pedido detallado.",
      "Cuenta DNI como medio de pago, y cuánto te acreditan.",
      "La fecha de la operación se elige al cargarla.",
    ],
  },
  {
    version: "1.3.1",
    fecha: "2026-08-04",
    titulo: "Más detalle en los informes",
    cambios: [
      "El período elegido alcanza a todo el detalle.",
      "El Excel de ventas incluye el detalle por producto.",
      "Aviso de clientes inactivos para volver a contactarlos.",
    ],
  },
  {
    version: "1.3",
    fecha: "2026-07-28",
    titulo: "Ventas más flexibles",
    cambios: ["Recargos en las ventas.", "Importes manuales dentro de una venta.", "Precio editable en cada ítem."],
  },
  {
    version: "1.2",
    fecha: "2026-07-14",
    titulo: "Metas, avisos y mensajes",
    cambios: ["Metas mensuales.", "Notificaciones y recordatorio de turnos.", "Seguimiento de cobros pendientes.", "Mensajes internos."],
  },
  {
    version: "1.1",
    fecha: "2026-06-05",
    titulo: "Cobros anticipados",
    cambios: ["Cobros anticipados en las ventas.", "Los gastos del período se comparan con el período anterior."],
  },
  {
    version: "1.0",
    fecha: null,
    titulo: "La primera versión",
    cambios: ["Ventas, clientes, productos, servicios, turnos con seña, gastos, el resultado del mes y descarga a Excel."],
  },
];

export const VERSION_ACTUAL = VERSIONES[0];

/* La franja de arriba de todo. Cambiarla junto con la versión nueva; vacía, la franja no se muestra. */
export const ANUNCIO_VERSION = "primeros pasos guiados, ejemplos de tu rubro y una caja más rápida";
/* La misma franja en el celular: tiene que entrar en un renglón. */
export const ANUNCIO_VERSION_CORTO = "primeros pasos guiados";
