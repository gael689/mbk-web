/* Respuestas completas y citables: se muestran en la página y alimentan el
 * JSON-LD FAQPage. Cada una se entiende sola, sin el resto de la web.
 * Reglas: el único precio es el del plan Sistema ("desde $26.000 por mes", pedido de Gael
 * el 14/12/2026), sin números ni casos inventados, y lo que todavía no
 * salió no se promete. Factura electrónica todavía no está disponible. */
import { PRECIO_ACOMPANAMIENTO, PRECIO_DESDE } from "./planes";
import { TRIAL_DAYS } from "./site";

export const FAQ = [
  {
    q: "¿Qué es el Sistema MBK?",
    a: "El Sistema MBK es un sistema de gestión online para emprendedores y pymes, creado por la economista Belén Klundt (MBK Consultoría, Bahía Blanca). Permite registrar ventas, cobros, costos, clientes, productos y turnos en un solo lugar, controlar el stock y la caja, ver el resultado del mes y ponerse metas. Se usa desde el celular o la computadora.",
  },
  {
    q: "¿Para qué tipo de negocios sirve?",
    a: "Para emprendimientos y pymes que venden productos, servicios o ambas cosas: tiendas de ropa o lencería, pastelerías y gastronomía, centros de estética y belleza, y otros negocios que atienden con turnos. El sistema muestra las secciones que corresponden a cómo trabajás: si vendés productos ves el catálogo, y si das servicios ves la agenda de turnos.",
  },
  {
    q: "¿Sirve si no sé de computación?",
    a: "Sí. Está pensado para quien no es de números ni de tecnología: cargás una venta casi como si la anotaras en un cuaderno y el sistema hace las cuentas. Además hay tutoriales en video en el canal de YouTube de MBK, y si querés, nuestro equipo te acompaña al empezar.",
  },
  {
    q: "¿Funciona en el celular?",
    a: "Sí. Se usa desde el navegador del celular, de la tablet o de la computadora, con la misma cuenta y los mismos datos en todos lados. No hace falta instalar nada.",
  },
  {
    q: "¿Cómo sé cuánto gano realmente en mi negocio?",
    a: "Cargando lo que vendés, lo que cobrás y lo que gastás, el Sistema MBK te muestra el resultado del mes: cuánto vendiste, cuánto ya cobraste, cuánto gastaste y cuánto te quedó. Podés comparar con el mes anterior y ponerte una meta mensual para ver si vas bien encaminado. Así dejás de adivinar si el negocio te deja plata.",
  },
  {
    q: "¿Cómo calculo el costo y el margen de ganancia de mis productos?",
    a: "Cargás el precio de venta y armás el costo de cada producto en cinco partes (insumos, mano de obra, packaging, inversión y otros); el sistema lo suma y calcula cuánto ganás en cada venta y qué productos te dejan más margen. Es la forma de saber si tus precios cubren lo que te cuesta producir o comprar, algo que muchos emprendedores nunca llegan a medir. Si querés revisar tus precios con una mirada profesional, Belén y su equipo también lo hacen en la consultoría.",
  },
  {
    q: "¿Puedo llevar turnos, señas y cobros pendientes?",
    a: "Sí. Podés agendar turnos de tus servicios, registrar la seña y el cobro de cada uno, y ver lo vendido que todavía no cobraste, para no perder de vista lo que te falta cobrar. Sirve tanto para negocios de turnos (estética, belleza) como para los que toman pedidos por encargo.",
  },
  {
    q: "¿Qué diferencia hay entre el Sistema MBK y las planillas de Excel?",
    a: "Las planillas de Excel de MBK son archivos listos para usar que te ayudan a ordenarte (ventas, precios, caja, stock) sin necesidad de un sistema. El Sistema MBK reúne todo en un solo lugar online, con tus clientes, productos, stock, caja y turnos, funciona desde el celular y te muestra el resultado del mes sin que tengas que armar fórmulas. Si recién empezás, las planillas son un buen primer paso; cuando el negocio crece, el sistema te ahorra el trabajo manual.",
  },
  {
    q: "¿Puedo pasar lo que tengo en Excel?",
    a: "Podés seguir trabajando con tus planillas mientras te acostumbrás: el sistema también exporta a Excel. Para pasar al sistema lo que ya tenés (productos, clientes), contanos en el formulario con qué llevás tus números hoy y te decimos cómo hacerlo.",
  },
  {
    q: "¿Puedo ver una demo antes de decidir? ¿Cómo empiezo?",
    a: "Sí: podés pedir una demo. Dejás tus datos en el formulario de “Solicitar demo” o escribís por WhatsApp, y te mostramos el sistema funcionando y te contamos cómo empezar. Para ir viéndolo antes, en el canal de YouTube de MBK hay tutoriales que muestran el sistema en uso, paso a paso.",
  },
  {
    q: "¿Cuánto sale?",
    a: `Solo el sistema, desde ${PRECIO_DESDE} por mes. Con el acompañamiento de nuestro equipo, ${PRECIO_ACOMPANAMIENTO}: escribinos por WhatsApp o dejá tus datos en el formulario. Antes de pagar, podés probarlo ${TRIAL_DAYS} días gratis, sin tarjeta, o pedir una demo.`,
  },
  {
    q: "¿Tengo que contratar la consultoría?",
    a: "No. Podés usar solo el sistema, a tu ritmo. La consultoría y el acompañamiento son opcionales: se suman si querés que nuestro equipo mire tu negocio con vos.",
  },
  {
    q: "¿Qué hace una consultoría económica para emprendedores y pymes?",
    a: "Una consultoría económica analiza tu negocio con números para ayudarte a decidir mejor. En MBK, Belén Klundt (Licenciada y Profesora en Economía) y su equipo acompañan tu negocio en el día a día y trabajan con evaluaciones económico-financieras, diagnósticos generales y por área, análisis de rentabilidad y costos, de precios, de mercados y productos, de competidores y proveedores, y mediciones de satisfacción del cliente. Se arma a medida según lo que necesite tu negocio.",
  },
  {
    q: "¿Lo puedo usar si no estoy en Bahía Blanca?",
    a: "Sí. El Sistema MBK es online: lo usás desde el navegador en cualquier lugar, con tu cuenta y tus datos. MBK Consultoría está en Bahía Blanca, desde donde trabaja el equipo; si querés consultoría o acompañamiento y estás en otra ciudad, escribinos y vemos cómo hacerlo.",
  },
  {
    q: "¿Quién puede ver la información de mi negocio?",
    a: "Vos, con tu usuario y contraseña: cada cuenta ve únicamente lo suyo. El equipo de MBK solo ve tu negocio desde el panel de asesoría si elegís el sistema con acompañamiento, para poder ayudarte; si lo usás por tu cuenta, nadie más lo ve.",
  },
  {
    q: "¿Mis datos son míos?",
    a: "Sí. La información de tu negocio y de tus clientes es tuya. MBK no vende ni cede tus datos a terceros, y cada cuenta ve únicamente lo suyo. Además podés descargar tus registros (ventas, turnos, costos y clientes) a Excel cuando quieras.",
  },
  {
    q: "¿Qué pasa si dejo de usarlo?",
    a: "Tus datos siguen siendo tuyos. Antes de irte podés descargar tus registros a Excel, y podés pedir por mail que se elimine tu cuenta y toda tu información, como explica la Política de Privacidad.",
  },
] as const;
