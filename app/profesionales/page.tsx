import { JsonLdMigas, JsonLdPreguntas } from "@/components/JsonLd";
import { EncabezadoSeccion, ListaTildes, OrbIcono } from "@/components/Piezas";
import { PreguntasLista } from "@/components/PreguntasLista";
import { IconWhatsApp } from "@/components/Marcas";
import { CtaCierre, SubHero } from "@/components/SubPagina";
import { TONO } from "@/content/modulos";
import { ACCESO_LISTO, ACCESO_PROFESIONAL, PREGUNTAS_PROFESIONALES, QUE_PONE_CADA_UNO, WHATSAPP_PROFESIONALES } from "@/content/profesionales";
import { whatsappUrl } from "@/content/site";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Alianza para contadores y administradores",
  descripcion:
    "Sumate a la alianza de MBK para profesionales: tus clientes llevan sus ventas, cobros y gastos al día, y vos trabajás con la información ya cargada.",
  ruta: "/profesionales",
});

export default function Profesionales() {
  return (
    <>
      <SubHero
        etiqueta="Alianza para profesionales"
        tono="pink"
        titulo={
          <>
            Los números de tus clientes, ordenados <span className="hl">antes de fin de mes</span>
          </>
        }
        bajada="Para contadores y administradores: tu cliente lleva su negocio al día y vos trabajás con la información ya cargada."
      />

      <section className="pb-16 md:pb-24" aria-labelledby="t-pro-alianza">
        <div className="wrap">
          <h2 id="t-pro-alianza" className="h3">
            Qué pone cada uno
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {QUE_PONE_CADA_UNO.map((x, i) => (
              <li key={x.t} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className={`tono-card rounded-[2rem] border-2 p-7 ${TONO[x.tono].border} ${TONO[x.tono].soft}`}>
                <div className="flex items-center gap-3">
                  <OrbIcono Icon={x.Icon} tono={x.tono} />
                  <h3 className="text-[1.4rem] font-extrabold tracking-tight">{x.t}</h3>
                </div>
                <p className="mt-4">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="t-pro-acceso">
        <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <EncabezadoSeccion
              id="t-pro-acceso"
              etiqueta={ACCESO_LISTO ? "Tu acceso" : "En preparación"}
              titulo={
                <>
                  Tu <span className="hl">acceso profesional</span>
                </>
              }
              bajada={ACCESO_LISTO ? "Entrás con tu usuario y ves a los clientes que te autorizaron." : "Se habilita primero para los estudios que se sumen a la alianza."}
            />
            <a href={whatsappUrl(WHATSAPP_PROFESIONALES)} data-track="clic_whatsapp" target="_blank" rel="noopener noreferrer" className="btn btn-pink -mt-4">
              <IconWhatsApp className="h-5 w-5" />
              Quiero sumarme
            </a>
          </div>
          <div className="card self-center p-7" data-reveal>
            <ListaTildes items={ACCESO_PROFESIONAL} grande className="space-y-3.5" />
          </div>
        </div>
      </section>

      <PreguntasLista
        id="t-faq-pro"
        titulo={
          <>
            Preguntas de <span className="hl">profesionales</span>
          </>
        }
        preguntas={PREGUNTAS_PROFESIONALES}
      />
      <CtaCierre titulo="¿Lo vemos juntos?" texto="Te mostramos el sistema y cómo sería trabajar con tus clientes. Sin compromiso." />
      <JsonLdPreguntas ruta="/profesionales" preguntas={PREGUNTAS_PROFESIONALES} />
      <JsonLdMigas nombre="Profesionales" ruta="/profesionales" />
    </>
  );
}
