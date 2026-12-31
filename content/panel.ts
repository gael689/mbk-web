import { CalendarDays, Dumbbell, Gift, Hammer, Heart, Lightbulb, Package, ShoppingBasket, ShoppingCart, Sparkles, Store, Tag, Users, Wrench, type LucideIcon } from "./iconos";
import type { Tono } from "./modulos";

/* El panel vivo de la portada y de cada página de rubro: tres ventas de un día cualquiera. Datos de ejemplo,
 * inventados a propósito (la pantalla lo aclara). `slug` es el de content/rubros.ts. */
export type VentaEjemplo = { que: string; medio: string; vendido: number; costo: number };
export type RubroPanel = { slug: string; corto: string; enlace: string; Icon: LucideIcon; tono: Tono; ventas: [VentaEjemplo, VentaEjemplo, VentaEjemplo] };

export const PANEL: RubroPanel[] = [
  {
    slug: "indumentaria-y-lenceria", corto: "Indumentaria", enlace: "Cómo se usa en indumentaria", Icon: Tag, tono: "pink",
    ventas: [
      { que: "Camisa de lino", medio: "Transferencia", vendido: 44800, costo: 24600 },
      { que: "Bufanda tejida", medio: "Efectivo", vendido: 17900, costo: 9300 },
      { que: "Buzo canguro", medio: "Tarjeta", vendido: 48500, costo: 27100 },
    ],
  },
  {
    slug: "pastelerias", corto: "Pastelería", enlace: "Cómo se usa en una pastelería", Icon: Sparkles, tono: "orange",
    ventas: [
      { que: "Torta de chocolate", medio: "Mercado Pago", vendido: 38000, costo: 15400 },
      { que: "Alfajores x 12", medio: "Efectivo", vendido: 14500, costo: 6100 },
      { que: "Cheesecake", medio: "Transferencia", vendido: 32000, costo: 13900 },
    ],
  },
  {
    slug: "gastronomia", corto: "Gastronomía", enlace: "Cómo se usa en gastronomía", Icon: Store, tono: "orange",
    ventas: [
      { que: "Menú del día x 4", medio: "Efectivo", vendido: 46000, costo: 21800 },
      { que: "Pizza y bebida", medio: "Mercado Pago", vendido: 19500, costo: 8200 },
      { que: "Vianda semanal", medio: "Transferencia", vendido: 39000, costo: 18700 },
    ],
  },
  {
    slug: "estetica-y-belleza", corto: "Estética y belleza", enlace: "Cómo se usa en un centro de estética", Icon: Heart, tono: "green",
    ventas: [
      { que: "Limpieza facial", medio: "Transferencia", vendido: 32000, costo: 7400 },
      { que: "Manicura", medio: "Efectivo", vendido: 18000, costo: 3900 },
      { que: "Crema hidratante", medio: "Tarjeta", vendido: 24500, costo: 14200 },
    ],
  },
  {
    slug: "peluquerias-y-barberias", corto: "Peluquería y barbería", enlace: "Cómo se usa en una peluquería", Icon: CalendarDays, tono: "blue",
    ventas: [
      { que: "Corte y color", medio: "Transferencia", vendido: 42000, costo: 11500 },
      { que: "Corte", medio: "Efectivo", vendido: 14000, costo: 1800 },
      { que: "Peinado", medio: "Mercado Pago", vendido: 26000, costo: 4200 },
    ],
  },
  {
    slug: "gimnasios-y-estudios", corto: "Gimnasio", enlace: "Cómo se usa en un gimnasio", Icon: Dumbbell, tono: "violet",
    ventas: [
      { que: "Cuota mensual", medio: "Transferencia", vendido: 38000, costo: 14500 },
      { que: "Clase particular", medio: "Efectivo", vendido: 16000, costo: 6000 },
      { que: "Botella deportiva", medio: "Mercado Pago", vendido: 14500, costo: 8200 },
    ],
  },
  {
    slug: "comercios", corto: "Comercio", enlace: "Cómo se usa en un comercio", Icon: ShoppingCart, tono: "blue",
    ventas: [
      { que: "Termo de acero", medio: "Tarjeta", vendido: 52000, costo: 33400 },
      { que: "Mate de madera", medio: "Efectivo", vendido: 18500, costo: 10900 },
      { que: "Bombilla", medio: "Mercado Pago", vendido: 9800, costo: 5100 },
    ],
  },
  {
    slug: "kioscos-y-almacenes", corto: "Kiosco y almacén", enlace: "Cómo se usa en un kiosco o almacén", Icon: ShoppingBasket, tono: "orange",
    ventas: [
      { que: "Compra del día", medio: "Efectivo", vendido: 18700, costo: 12900 },
      { que: "Fiambre y pan", medio: "Mercado Pago", vendido: 14200, costo: 9100 },
      { que: "Bebidas x 6", medio: "Tarjeta", vendido: 16800, costo: 11700 },
    ],
  },
  {
    slug: "ferreterias", corto: "Ferretería", enlace: "Cómo se usa en una ferretería", Icon: Hammer, tono: "green",
    ventas: [
      { que: "Taladro percutor", medio: "Tarjeta", vendido: 96000, costo: 68500 },
      { que: "Pintura x 10 litros", medio: "Transferencia", vendido: 54000, costo: 37800 },
      { que: "Cable x 10 metros", medio: "Efectivo", vendido: 13500, costo: 8400 },
    ],
  },
  {
    slug: "regalerias-y-librerias", corto: "Regalería y librería", enlace: "Cómo se usa en una regalería o librería", Icon: Gift, tono: "pink",
    ventas: [
      { que: "Caja de regalo", medio: "Tarjeta", vendido: 42000, costo: 24300 },
      { que: "Agenda y lapicera", medio: "Mercado Pago", vendido: 23500, costo: 13200 },
      { que: "Taza ilustrada", medio: "Efectivo", vendido: 12800, costo: 6100 },
    ],
  },
  {
    slug: "servicios-y-oficios", corto: "Servicios y oficios", enlace: "Cómo se usa en servicios y oficios", Icon: Users, tono: "orange",
    ventas: [
      { que: "Instalación eléctrica", medio: "Transferencia", vendido: 85000, costo: 31000 },
      { que: "Visita técnica", medio: "Efectivo", vendido: 22000, costo: 5200 },
      { que: "Cambio de tablero", medio: "Mercado Pago", vendido: 64000, costo: 29500 },
    ],
  },
  {
    slug: "talleres-mecanicos", corto: "Taller mecánico", enlace: "Cómo se usa en un taller", Icon: Wrench, tono: "blue",
    ventas: [
      { que: "Cambio de aceite", medio: "Mercado Pago", vendido: 68000, costo: 39500 },
      { que: "Frenos delanteros", medio: "Transferencia", vendido: 142000, costo: 83000 },
      { que: "Alineación", medio: "Efectivo", vendido: 36000, costo: 9500 },
    ],
  },
  {
    slug: "veterinarias", corto: "Veterinaria", enlace: "Cómo se usa en una veterinaria", Icon: Package, tono: "green",
    ventas: [
      { que: "Consulta", medio: "Efectivo", vendido: 20000, costo: 3100 },
      { que: "Alimento x 15 kg", medio: "Tarjeta", vendido: 58000, costo: 42600 },
      { que: "Vacuna", medio: "Transferencia", vendido: 24000, costo: 11300 },
    ],
  },
  {
    slug: "emprendimientos-artesanales", corto: "Artesanías", enlace: "Cómo se usa en un emprendimiento artesanal", Icon: Lightbulb, tono: "violet",
    ventas: [
      { que: "Vela de soja", medio: "Mercado Pago", vendido: 12500, costo: 4800 },
      { que: "Set de tazas", medio: "Transferencia", vendido: 36000, costo: 15200 },
      { que: "Caja de regalo", medio: "Efectivo", vendido: 21000, costo: 9700 },
    ],
  },
];
export const panelDe = (slug: string) => PANEL.find((p) => p.slug === slug) ?? PANEL[0];
