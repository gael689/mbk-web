/* Asistente de la web (MVP sin IA): cada respuesta es una versión corta de lo que ya dicen content/faq.ts y
 * content/planes.ts. Reglas de siempre: sin precios, sin promesas y sin nada que el sistema no haga hoy.
 * Si cambia una respuesta de Preguntas, revisar la de acá. */
import { LOGIN_URL, SIGNUP_URL, TRIAL_DAYS, whatsappUrl } from "./site";

export type Gesto = "normal" | "saluda" | "senala" | "piensa" | "rie" | "sorpresa";
export type AccionAsistente = { texto: string; href: string };
export type Respuesta = { id: string; texto: string; gesto: Gesto; acciones?: AccionAsistente[]; sugerencias?: string[] };
type Tema = Respuesta & { claves: RegExp };

const PRUEBA: AccionAsistente = { texto: `Probá gratis ${TRIAL_DAYS} días`, href: SIGNUP_URL };
const WHATSAPP: AccionAsistente = { texto: "Escribir por WhatsApp", href: whatsappUrl("Hola, estaba en la web de MBK y tengo una consulta.") };
const DEMO: AccionAsistente = { texto: "Pedir una demo", href: "/?demo=1#probar" };

export const SUGERENCIAS = ["¿Qué hace el sistema?", "¿Sirve para mi negocio?", "¿Lo puedo probar?", "¿Cuánto sale?"];

/* El orden importa: gana el primero que coincide. Las claves se comparan sin tildes y en minúsculas. */
const TEMAS: Tema[] = [
  { id: "persona", claves: /\b(belen|persona|humano|asesor|asesora|whatsapp|numero de telefono|contacto|contactar|hablar|llamar)\b/, gesto: "saluda",
    texto: "Yo soy un asistente automático. Si querés hablar con Belén y su equipo, escribiles por acá.", acciones: [WHATSAPP] },
  { id: "entrar", claves: /\b(iniciar sesion|ingresar|entrar|loguear|login|contrasena|clave)\b/, gesto: "senala",
    texto: "Si ya tenés cuenta, entrás desde acá. Si no podés ingresar, escribinos.", acciones: [{ texto: "Iniciar sesión", href: LOGIN_URL }, WHATSAPP] },
  { id: "factura", claves: /\b(factura|facturas|facturar|facturacion|facturador|arca|afip|monotributo)\b/, gesto: "piensa",
    texto: "La factura electrónica de ARCA todavía no está disponible: es lo próximo que viene.", sugerencias: ["¿Qué hace el sistema?"] },
  { id: "precio", claves: /\b(precio|precios del sistema|sale|cuesta|costo del sistema|valor|cobran|pagar|tarjeta|mensual|abono|planes?|suscripcion)\b/, gesto: "senala",
    texto: `Depende de si usás solo el sistema o también el acompañamiento: te armamos una propuesta para tu negocio. Antes lo podés probar ${TRIAL_DAYS} días gratis, sin tarjeta.`, acciones: [PRUEBA, WHATSAPP] },
  { id: "demo", claves: /\b(demo|demostracion|mostrar|muestran|ver como funciona)\b/, gesto: "senala",
    texto: "Dejás tus datos y te mostramos el sistema funcionando.", acciones: [DEMO, PRUEBA] },
  { id: "prueba", claves: /\b(prueba|probar|probarlo|pruebo|gratis|empezar|empiezo|registrar|registrarme|crear (una )?cuenta)\b/, gesto: "rie",
    texto: `Sí: creás tu cuenta y lo usás ${TRIAL_DAYS} días gratis, sin tarjeta. Te guiamos paso a paso.`, acciones: [PRUEBA, DEMO] },
  { id: "datos", claves: /\b(datos|segur[oa]|seguridad|privacidad|privado|quien (puede )?ve|dejo de usar|baja)\b/, gesto: "normal",
    texto: "Tus datos son tuyos: no se venden ni se ceden, y los podés bajar a Excel cuando quieras. El equipo de MBK solo ve tu negocio si elegís el sistema con acompañamiento.", acciones: [{ texto: "Ver privacidad", href: "/privacidad" }] },
  { id: "excel", claves: /\b(excel|planilla|planillas|cuaderno)\b/, gesto: "senala",
    texto: "Las planillas son un buen primer paso para ordenarte. El sistema junta todo en un solo lugar y hace las cuentas por vos.", acciones: [{ texto: "Ver planillas", href: "/planillas" }, PRUEBA] },
  { id: "celular", claves: /\b(celular|telefono|app|aplicacion|instalar|descargar|tablet|computadora|compu|iphone|android)\b/, gesto: "rie",
    texto: "Funciona en el celular, la tablet y la computadora, con la misma cuenta. No hay que instalar nada.", acciones: [PRUEBA] },
  { id: "consultoria", claves: /\b(consultoria|acompanamiento|asesoramiento|asesoria|economista)\b/, gesto: "senala",
    texto: "Belén Klundt es economista y, con su equipo, mira tus números con vos: costos, precios y rentabilidad. Es opcional.", acciones: [{ texto: "Ver consultoría", href: "/consultoria" }, WHATSAPP] },
  { id: "lugar", claves: /\b(bahia blanca|donde estan|otra ciudad|provincia|ubicacion|direccion|lejos)\b/, gesto: "normal",
    texto: "Estamos en Bahía Blanca, y el sistema es online: lo usás desde donde estés.", acciones: [WHATSAPP] },
  { id: "turnos", claves: /\b(turno|turnos|agenda|sena|senas)\b/, gesto: "rie",
    texto: "Sí: agendás turnos, cargás la seña y el cobro, y mandás el recordatorio por WhatsApp.", acciones: [PRUEBA] },
  { id: "stock", claves: /\b(stock|inventario|codigos? de barras?|etiquetas?|talles?)\b/, gesto: "rie",
    texto: "Sí: el stock baja solo al vender, te avisa cuando queda poco y podés usar códigos de barras.", acciones: [PRUEBA] },
  { id: "ganancia", claves: /\b(cuanto (estoy )?gan\w+|si gano|ganancia|ganancias|margen|costos?|rentab\w*|cuanto me queda|precios?)\b/, gesto: "senala",
    texto: "Cargás lo que vendés, cobrás y gastás, y ves cuánto te quedó en el mes y cuánto te deja cada producto.", acciones: [PRUEBA] },
  { id: "dificil", claves: /\b(dificil|facil|complicado|computacion|tecnologia|no entiendo|no se nada|aprender|tutorial|tutoriales)\b/, gesto: "rie",
    texto: "Está pensado para quien no es de números ni de tecnología: cargás una venta casi como en un cuaderno. Y hay tutoriales en video.", acciones: [PRUEBA] },
  { id: "rubro", claves: /\b(sirve|mi negocio|rubro|tienda|ropa|local|peluqueria|estetica|unas|pasteleria|gastronomia|kiosco|emprendimiento|pyme|servicios|productos)\b/, gesto: "normal",
    texto: "Sirve si vendés productos, das servicios o las dos cosas: ves solo las secciones que usás.", acciones: [{ texto: "Ver rubros", href: "/rubros" }, PRUEBA] },
  { id: "sistema", claves: /\b(que hace|que es|para que|funciona|sistema|funciones|incluye|tiene|mbk)\b/, gesto: "senala",
    texto: "Llevás ventas, cobros, gastos, stock, caja, clientes y turnos en un solo lugar, y ves cuánto te quedó en el mes.", acciones: [{ texto: "Ver el sistema", href: "/sistema" }, PRUEBA], sugerencias: ["¿Funciona en el celular?", "¿Es difícil de usar?"] },
  { id: "hola", claves: /^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches)\b/, gesto: "saluda", texto: "¡Hola! ¿Qué te gustaría saber?", sugerencias: SUGERENCIAS },
  { id: "gracias", claves: /\b(gracias|genial|buenisimo|perfecto|dale)\b/, gesto: "rie", texto: "¡De nada! Si te queda otra duda, preguntame.", acciones: [PRUEBA] },
];

const NO_SE: Respuesta = { id: "no-se", gesto: "piensa", texto: "Eso no lo sé responder, pero el equipo de MBK sí.", acciones: [WHATSAPP], sugerencias: SUGERENCIAS.slice(0, 2) };

export const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

export function responder(pregunta: string): Respuesta {
  const q = normalizar(pregunta);
  return (q && TEMAS.find((t) => t.claves.test(q))) || NO_SE;
}
