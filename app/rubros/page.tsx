import Link from "next/link";
import { Actualizado } from "@/components/Actualizado";
import { JsonLdMigasN } from "@/components/JsonLd";
import { FichaRubro } from "@/components/FichaRubro";
import { EncabezadoSeccion } from "@/components/Piezas";
import { CtaCierre, SubHero } from "@/components/SubPagina";
import { ULTIMA_MODIFICACION } from "@/content/fechas";
import { RUBROS } from "@/content/rubros";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Sistema de gestión para cada rubro de negocio",
  descripcion:
    "El Sistema MBK para indumentaria, pastelerías, gastronomía, estética, peluquerías, comercios, servicios, veterinarias y emprendimientos artesanales. Elegí tu rubro.",
  ruta: "/rubros",
});

export default function Rubros() {
  return (
    <>
      <SubHero
        etiqueta="Para tu rubro"
        tono="orange"
        titulo={
          <>
            El sistema, <span className="hl">pensado para tu negocio</span>
          </>
        }
        bajada="Cada rubro tiene sus propios problemas de todos los días. Elegí el tuyo y mirá cómo los resuelve el Sistema MBK."
      />
      <section className="section pt-4 md:pt-4" aria-labelledby="t-rubros">
        <div className="wrap">
          <EncabezadoSeccion id="t-rubros" etiqueta="Rubros" titulo={<>¿Qué <span className="hl">vendés</span> o qué servicio das?</>} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RUBROS.map((r) => (
              <li key={r.slug} data-reveal>
                <FichaRubro r={r} />
              </li>
            ))}
          </ul>
          <p className="mt-10 text-muted">
            ¿No ves tu rubro? El sistema muestra las secciones que corresponden a cómo trabajás: productos, servicios o ambas cosas.{" "}
            <Link href="/sistema" className="font-bold underline underline-offset-2">
              Mirá todo lo que hace
            </Link>{" "}
            o{" "}
            <Link href="/?demo=1#probar" className="font-bold underline underline-offset-2">
              pedí una demo
            </Link>
            .
          </p>
        </div>
      </section>
      <Actualizado fecha={ULTIMA_MODIFICACION.rubros} />
      <CtaCierre titulo="¿No sabés por dónde empezar?" texto="Probalo 14 días gratis, sin tarjeta, o escribinos y te lo mostramos con un ejemplo de tu rubro." />
      <JsonLdMigasN migas={[{ nombre: "Rubros", ruta: "/rubros" }]} />
    </>
  );
}
