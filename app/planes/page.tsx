import { CtaCierre, SubHero } from "@/components/SubPagina";
import { JsonLdMigas } from "@/components/JsonLd";
import { PreguntasPlanes, TarjetasPlanes } from "@/components/Planes";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Planes del sistema",
  descripcion:
    "Dos formas de usar el Sistema MBK: solo el sistema (ventas, stock, caja, turnos y clientes) o con el acompañamiento de Belén Klundt y su equipo. Te armamos una propuesta según tu negocio.",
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
            Dos formas de usar el <span className="hl">Sistema MBK</span>
          </>
        }
        bajada="Solo el sistema, o el sistema con nuestro equipo. Te armamos la propuesta según tu negocio."
      />
      <TarjetasPlanes />
      <PreguntasPlanes />
      <CtaCierre titulo="¿Querés verlo antes de elegir?" texto="Te mostramos el sistema con tu rubro, por WhatsApp o en persona. Sin compromiso." />
      <JsonLdMigas nombre="Planes" ruta="/planes" />
    </>
  );
}
