import { CtaCierre, SubHero } from "@/components/SubPagina";
import { JsonLdMigas } from "@/components/JsonLd";
import { PreguntasPlanes, Profesionales, TarjetasPlanes } from "@/components/Planes";
import { PLANES, pesos } from "@/content/planes";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Planes y precios del sistema",
  descripcion: `El sistema MBK desde ${pesos(PLANES[0].mensual)} por mes: ventas, stock, caja, turnos y clientes. Probalo 14 días sin tarjeta. Con acompañamiento de Belén Klundt si querés.`,
  ruta: "/planes",
});

export default function PlanesPagina() {
  return (
    <>
      <SubHero
        etiqueta="Planes"
        tono="pink"
        titulo={
          <>
            Un precio <span className="hl">claro</span>, todo incluido
          </>
        }
        bajada="Elegí solo el sistema o el sistema con nuestro equipo. Probás 14 días sin tarjeta."
      />
      <TarjetasPlanes />
      <Profesionales />
      <PreguntasPlanes />
      <CtaCierre titulo="¿Querés verlo antes de elegir?" texto="Te mostramos el sistema con tu rubro, por WhatsApp o en persona. Sin compromiso." />
      <JsonLdMigas nombre="Planes" ruta="/planes" />
    </>
  );
}
