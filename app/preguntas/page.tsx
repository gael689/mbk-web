import { Actualizado } from "@/components/Actualizado";
import { Faq } from "@/components/Faq";
import { JsonLdFaq, JsonLdMigas } from "@/components/JsonLd";
import { CtaCierre, SubHero } from "@/components/SubPagina";
import { ULTIMA_MODIFICACION } from "@/content/fechas";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Preguntas frecuentes sobre el sistema de gestión",
  descripcion:
    "¿Cómo sé cuánto gano? ¿Sirve si no sé de computación? ¿Funciona en el celular? ¿Mis datos son míos? Respuestas claras sobre el Sistema MBK.",
  ruta: "/preguntas",
});

export default function Preguntas() {
  return (
    <>
      <SubHero
        etiqueta="Preguntas frecuentes"
        tono="green"
        titulo={
          <>
            Todo lo que querés saber <span className="hl">antes de probar</span>
          </>
        }
        bajada="Respuestas cortas y claras sobre cómo funciona el Sistema MBK."
      />
      <Faq />
      <Actualizado fecha={ULTIMA_MODIFICACION.preguntas} />
      <CtaCierre titulo="¿Te quedó alguna duda?" texto="Escribinos por WhatsApp y te respondemos. O probalo 14 días gratis, sin tarjeta." />
      <JsonLdFaq />
      <JsonLdMigas nombre="Preguntas frecuentes" ruta="/preguntas" />
    </>
  );
}
