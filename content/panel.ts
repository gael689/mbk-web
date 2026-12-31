/* El panel vivo de la portada: tres ventas de un día cualquiera, por rubro. Datos de ejemplo, inventados
 * a propósito (la pantalla lo aclara). `slug` es el de content/rubros.ts. */
export type VentaEjemplo = { que: string; medio: string; vendido: number; costo: number };
export type RubroPanel = { slug: string; corto: string; enlace: string; ventas: [VentaEjemplo, VentaEjemplo, VentaEjemplo] };

export const PANEL: RubroPanel[] = [
  {
    slug: "indumentaria-y-lenceria",
    corto: "Ropa",
    enlace: "Cómo se usa en indumentaria",
    ventas: [
      { que: "Camisa de lino", medio: "Transferencia", vendido: 44800, costo: 24600 },
      { que: "Bufanda tejida", medio: "Efectivo", vendido: 17900, costo: 9300 },
      { que: "Buzo canguro", medio: "Tarjeta", vendido: 48500, costo: 27100 },
    ],
  },
  {
    slug: "pastelerias",
    corto: "Tortas",
    enlace: "Cómo se usa en una pastelería",
    ventas: [
      { que: "Torta de chocolate", medio: "Mercado Pago", vendido: 38000, costo: 15400 },
      { que: "Alfajores x 12", medio: "Efectivo", vendido: 14500, costo: 6100 },
      { que: "Cheesecake", medio: "Transferencia", vendido: 32000, costo: 13900 },
    ],
  },
  {
    slug: "peluquerias-y-barberias",
    corto: "Peluquería",
    enlace: "Cómo se usa en una peluquería",
    ventas: [
      { que: "Corte y color", medio: "Transferencia", vendido: 42000, costo: 11500 },
      { que: "Corte", medio: "Efectivo", vendido: 14000, costo: 1800 },
      { que: "Peinado", medio: "Mercado Pago", vendido: 26000, costo: 4200 },
    ],
  },
  {
    slug: "comercios",
    corto: "Comercio",
    enlace: "Cómo se usa en un comercio",
    ventas: [
      { que: "Termo de acero", medio: "Tarjeta", vendido: 52000, costo: 33400 },
      { que: "Mate de madera", medio: "Efectivo", vendido: 18500, costo: 10900 },
      { que: "Bombilla", medio: "Mercado Pago", vendido: 9800, costo: 5100 },
    ],
  },
];
