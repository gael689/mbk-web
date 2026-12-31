/* Las fotos y el gancho de cada página de rubro. Fotos de Pexels (licencia: uso comercial gratis, sin crédito
 * obligatorio; no se puede sugerir que las personas usan o recomiendan MBK). Archivos: public/rubros/<slug>-<n>.webp.
 * `id` es el número de la foto: https://www.pexels.com/photo/<id>/. Verificadas el 31/12/2026.
 * 1: encabezado · 2 y 3: los problemas · 3: también la franja ancha. */
type Foto = { id: number; alt: string; foco?: string };
export type VisualRubro = { fotos: [Foto, Foto, Foto]; gancho: string; remate: string };

export const VISUAL: Record<string, VisualRubro> = {
  "indumentaria-y-lenceria": {
    gancho: "Que cada prenda te deje lo que tiene que dejar.",
    remate: "Vos elegís la próxima temporada. El sistema te dice con cuánta plata.",
    fotos: [
      { id: 8387832, alt: "Una mujer recorre un perchero con ropa de colores en una tienda", foco: "92% 50%" },
      { id: 7679877, alt: "Alguien acomoda prendas en un perchero, visto desde arriba", foco: "50% 40%" },
      { id: 5418897, alt: "Un local de ropa con percheros y una mesa en el centro" },
    ],
  },
  pastelerias: {
    gancho: "Cada torta con su costo, su seña y su ganancia.",
    remate: "Endulzar es lo tuyo. Hacer cuentas, no tanto.",
    fotos: [
      { id: 8902224, alt: "Una persona decora cupcakes con una manga pastelera", foco: "55% 60%" },
      { id: 14996841, alt: "Decoración de un milhojas de crema con manga pastelera", foco: "50% 55%" },
      { id: 28743902, alt: "Vitrina de una pastelería con tortas y cupcakes", foco: "50% 60%" },
    ],
  },
  gastronomia: {
    gancho: "Llenar el local está bueno. Que quede plata, más.",
    remate: "Que el número del mes salga tan bien como el plato.",
    fotos: [
      { id: 2544829, alt: "Un cocinero trabaja en la cocina de un restaurante", foco: "52% 50%" },
      { id: 12181749, alt: "Un plato de carne con verduras servido sobre una tabla", foco: "60% 55%" },
      { id: 8093877, alt: "Un cocinero prepara comida al vapor en la barra", foco: "68% 40%" },
    ],
  },
  "estetica-y-belleza": {
    gancho: "La agenda llena, los cobros claros y tus insumos bajo control.",
    remate: "Tu clientela sale renovada. Vos, con las cuentas al día.",
    fotos: [
      { id: 4207234, alt: "Una profesional trabaja en las cejas de una clienta en un gabinete", foco: "55% 50%" },
      { id: 14267567, alt: "Limado de uñas durante una manicura", foco: "50% 55%" },
      { id: 5069494, alt: "Aplicación de una mascarilla facial en un gabinete de estética", foco: "50% 42%" },
    ],
  },
  "peluquerias-y-barberias": {
    gancho: "Del primer turno al cierre de caja, sin papelitos.",
    remate: "Vos hacés el corte. El sistema te lleva la caja.",
    fotos: [
      { id: 1836983, alt: "Un barbero corta el pelo a un cliente", foco: "50% 32%" },
      { id: 3993453, alt: "Tijeras y peine durante un corte de pelo", foco: "50% 50%" },
      { id: 2061820, alt: "Una barbería con un barbero atendiendo a un cliente", foco: "50% 48%" },
    ],
  },
  comercios: {
    gancho: "Atendé el mostrador. El stock y la caja se ordenan solos.",
    remate: "Cerrás la persiana y ya sabés cómo te fue.",
    fotos: [
      { id: 8422734, alt: "Un comerciante cobra a una persona en el mostrador", foco: "10% 50%" },
      { id: 8475161, alt: "Pago con tarjeta en la caja de un comercio", foco: "50% 55%" },
      { id: 3738387, alt: "Un local luminoso con una persona detrás del mostrador" },
    ],
  },
  "servicios-y-oficios": {
    gancho: "Cada trabajo con su seña, su gasto y lo que te quedó.",
    remate: "Tu trabajo vale. Que se note en lo que te queda.",
    fotos: [
      { id: 7480727, alt: "Un carpintero en su taller, con las herramientas en la pared", foco: "8% 50%" },
      { id: 27928761, alt: "Un electricista trabaja en un tablero", foco: "40% 45%" },
      { id: 6790977, alt: "Un carpintero trabaja la madera en su taller", foco: "50% 55%" },
    ],
  },
  veterinarias: {
    gancho: "Turnos, productos y cobros de cada familia, en un solo lugar.",
    remate: "Vos cuidás a las mascotas. Nosotros, tus números.",
    fotos: [
      { id: 7470754, alt: "Dos personas atienden a un perro en una veterinaria", foco: "25% 45%" },
      { id: 6235019, alt: "Revisión de un perro sobre la camilla", foco: "50% 50%" },
      { id: 6234618, alt: "Un veterinario con un perro en el consultorio", foco: "55% 45%" },
    ],
  },
  "emprendimientos-artesanales": {
    gancho: "Lo que hacés a mano también lleva horas. Ponelas en el precio.",
    remate: "Hecho a mano. Calculado en serio.",
    fotos: [
      { id: 7233941, alt: "Armado de cajas de regalo con velas hechas a mano", foco: "50% 50%" },
      { id: 9304426, alt: "Una ceramista da forma a una pieza de barro", foco: "50% 30%" },
      { id: 6692607, alt: "Una ceramista en su taller, junto a sus piezas", foco: "30% 50%" },
    ],
  },
  "gimnasios-y-estudios": {
    gancho: "Que cada cuota se cobre y que a fin de mes quede algo.",
    remate: "Vos entrenás a tu gente. El sistema pone en forma tus números.",
    fotos: [
      { id: 1954524, alt: "Una persona corre en la cinta de un gimnasio luminoso", foco: "75% 50%" },
      { id: 34669284, alt: "Un entrenador acompaña un ejercicio con mancuernas", foco: "50% 40%" },
      { id: 1552242, alt: "Dos personas entrenan con sogas en un gimnasio", foco: "50% 40%" },
    ],
  },
  "talleres-mecanicos": {
    gancho: "Cada auto con su orden. Cada trabajo, cobrado entero.",
    remate: "Vos ponés a punto los autos. El sistema, tus cuentas.",
    fotos: [
      { id: 8986029, alt: "Un mecánico trabaja con un motor en un taller amplio", foco: "92% 50%" },
      { id: 8986069, alt: "Un mecánico revisa una rueda desde abajo del auto", foco: "50% 60%" },
      { id: 4116231, alt: "Dos personas trabajan en autos dentro de un taller", foco: "50% 45%" },
    ],
  },
  "kioscos-y-almacenes": {
    gancho: "Vendé rápido, fiá anotado y cerrá la caja sin sorpresas.",
    remate: "El barrio te conoce de memoria. Tus números, mejor anotados.",
    fotos: [
      { id: 8475205, alt: "Dos personas conversan en un almacén con las estanterías llenas", foco: "30% 50%" },
      { id: 18123381, alt: "Estantes con mercadería en un almacén de barrio", foco: "50% 45%" },
      { id: 8475175, alt: "Una persona con delantal sonríe en la puerta de su local", foco: "35% 30%" },
    ],
  },
  ferreterias: {
    gancho: "Miles de artículos. Un solo lugar para el precio y el stock.",
    remate: "Tenés la pieza justa para todos. Esta es la tuya.",
    fotos: [
      { id: 19756443, alt: "Un comerciante ordena herramientas en su ferretería", foco: "70% 50%" },
      { id: 11373354, alt: "Estantes de un taller con pinturas y herramientas", foco: "50% 40%" },
      { id: 29151932, alt: "Entrada de una ferretería antigua con materiales a la vista", foco: "45% 45%" },
    ],
  },
  "regalerias-y-librerias": {
    gancho: "Cada regalo con su precio justo y su lugar en el estante.",
    remate: "Vos envolvés el regalo. El sistema te muestra lo que deja.",
    fotos: [
      { id: 7223502, alt: "Una persona arma una caja para un cliente en el mostrador", foco: "65% 50%" },
      { id: 4464823, alt: "Cuadernos envueltos en papel dentro de una caja", foco: "50% 50%" },
      { id: 6309756, alt: "Interior de una regalería con estantes llenos", foco: "50% 50%" },
    ],
  },
};
export const fotoRubro = (slug: string, n: 1 | 2 | 3) => `/rubros/${slug}-${n}.webp`;
