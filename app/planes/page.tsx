import { CtaCierre, SubHero } from "@/components/SubPagina";
import { JsonLdMigas, JsonLdPreguntas } from "@/components/JsonLd";
import { GuiaPlanes } from "@/components/GuiaPlanes";
import { PreguntasPlanes, TarjetasPlanes } from "@/components/Planes";
import { PREGUNTAS_PLANES } from "@/content/planes";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Planes del sistema",
  descripcion:
    "Dos formas de usar el Sistema MBK: solo el sistema (ventas, stock, caja, turnos y clientes) o con el acompañamiento de Belén Klundt y su equipo. Desde $26.000 por mes, con 14 días de prueba gratis.",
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
        bajada="Solo el sistema, o el sistema con nuestro equipo. Probalo 14 días gratis, sin tarjeta."
      />
      <GuiaPlanes />
      <TarjetasPlanes />
      <PreguntasPlanes />
      <CtaCierre titulo="¿Querés probarlo antes de elegir?" texto="Usalo 14 días gratis, sin tarjeta. Si preferís, escribinos y te lo mostramos con tu rubro." />
      <JsonLdMigas nombre="Planes" ruta="/planes" />
      <JsonLdPreguntas ruta="/planes" preguntas={PREGUNTAS_PLANES} />
    </>
  );
}
