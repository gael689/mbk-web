import { CalendarDays, Heart, Lightbulb, Package, ShoppingCart, Sparkles, Store, Tag, Users, type LucideIcon } from "./iconos";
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
    slug: "comercios", corto: "Comercio", enlace: "Cómo se usa en un comercio", Icon: ShoppingCart, tono: "blue",
    ventas: [
      { que: "Termo de acero", medio: "Tarjeta", vendido: 52000, costo: 33400 },
      { que: "Mate de madera", medio: "Efectivo", vendido: 18500, costo: 10900 },
      { que: "Bombilla", medio: "Mercado Pago", vendido: 9800, costo: 5100 },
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
