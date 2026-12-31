import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Actualizado } from "@/components/Actualizado";
import { JsonLdMigasN, JsonLdPreguntas, JsonLdRubro } from "@/components/JsonLd";
import { BotonPrueba } from "@/components/BotonPrueba";
import { CuantoQueda } from "@/components/CuantoQueda";
import { FichaRubro } from "@/components/FichaRubro";
import { Trama } from "@/components/Decoracion";
import { MockCaja, MockCobros, MockCostos, MockResultado, MockStock, MockTurnos } from "@/components/mockups/Pantallas";
import { PantallaEscaner, PantallaOrden, PantallaPorPagar } from "@/components/mockups/Pantallitas";
import { EncabezadoSeccion } from "@/components/Piezas";
import { PreguntasLista } from "@/components/PreguntasLista";
import { CtaCierre } from "@/components/SubPagina";
import { TarjetaVentas } from "@/components/TarjetaVentas";
import { ULTIMA_MODIFICACION } from "@/content/fechas";
import { ArrowRight, Check } from "@/content/iconos";
import { GUIAS } from "@/content/guias";
import { TONO } from "@/content/modulos";
import { panelDe } from "@/content/panel";
import { RUBROS, rubroPorSlug } from "@/content/rubros";
import { VISUAL, fotoRubro } from "@/content/rubros-fotos";
import { metaPagina } from "@/lib/meta";

/* La pantallita que ilustra cada problema: la de su módulo, o la que pide el problema en `vista`. */
const PANTALLAS: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  "Cobros y clientes": MockCobros,
  Clientes: MockResultado,
  Ventas: MockCobros,
  Stock: MockStock,
  Productos: MockCostos,
  Caja: MockCaja,
  "Servicios y turnos": MockTurnos,
  "Costos y gastos": PantallaPorPagar,
  Metas: MockResultado,
  Escáner: PantallaEscaner,
  Órdenes: PantallaOrden,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return RUBROS.map((r) => ({ rubro: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/rubros/[rubro]">) {
  const r = rubroPorSlug((await params).rubro);
  if (!r) return {};
  return metaPagina({ titulo: r.titulo, descripcion: r.descripcion, ruta: `/rubros/${r.slug}` });
}

export default async function RubroPagina({ params }: PageProps<"/rubros/[rubro]">) {
  const r = rubroPorSlug((await params).rubro);
  if (!r) notFound();
  const ruta = `/rubros/${r.slug}`;
  const t = TONO[r.tono];
  const v = VISUAL[r.slug];
  const ejemplo = panelDe(r.slug).ventas[0];
  const guias = GUIAS.filter((g) => r.guias.includes(g.slug));
  const parecidos = RUBROS.filter((x) => r.parecidos.includes(x.slug));

  return (
    <>
      <section className="relative isolate overflow-clip pb-12 pt-4 md:pb-16 md:pt-8" aria-labelledby="t-pagina">
        <Trama />
        <div className="wrap">
          <Link href="/rubros" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted hover:text-ink">
            <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
            Todos los rubros
          </Link>
          <div className="mt-2 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="rise">
              <span className="tag">{r.nombre}</span>
              <h1 id="t-pagina" className="display mt-4 text-[clamp(2.4rem,7.4vw,4.3rem)]">
                {r.h1[0]} <span className="hl">{r.h1[1]}</span>
              </h1>
              <p className="mt-5 max-w-xl text-[clamp(1.3rem,3vw,1.6rem)] font-bold leading-snug tracking-tight">{v.gancho}</p>
              <p className="lead mt-3 max-w-xl">{r.bajada}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <BotonPrueba />
                <Link href="/?demo=1#probar" className="btn btn-line">
                  Solicitar demo
                </Link>
              </div>
              <p className="mt-3 font-semibold text-ink/80">Sin tarjeta. Desde el celular, sin instalar nada.</p>
            </div>
            <div className="rise relative" style={{ ["--d" as string]: "0.12s" }}>
              <div className="relative aspect-[4/3] overflow-clip rounded-[2rem] shadow-[var(--shadow-lift)] sm:aspect-[16/11] lg:aspect-square">
                <Image src={fotoRubro(r.slug, 1)} alt={v.fotos[0].alt} fill priority sizes="(min-width: 1024px) 34rem, 100vw" className="asoma object-cover" style={{ objectPosition: v.fotos[0].foco }} />
              </div>
              <TarjetaVentas r={panelDe(r.slug)} corta className="relative mx-auto -mt-24 w-[92%] max-w-[21rem] shadow-[var(--shadow-lift)] sm:absolute sm:-bottom-6 sm:left-4 sm:mt-0 lg:-bottom-10 lg:-left-12 lg:w-[19rem]" />
            </div>
          </div>
        </div>
      </section>

      {/* Definición que se entiende sola: lo primero que lee una persona y lo que cita un buscador. */}
      <section className="py-6 md:py-10" aria-label="Resumen">
        <div className="wrap">
          <p className="max-w-4xl text-[clamp(1.15rem,2.4vw,1.4rem)] leading-relaxed" data-reveal>{r.citable}</p>
        </div>
      </section>

      <section className="section sin-recorte" aria-labelledby="t-problemas">
        <div className="wrap">
          <EncabezadoSeccion
            id="t-problemas"
            etiqueta="Lo que te pasa y lo que cambia"
            titulo={
              <>
                Algunos problemas de {r.tuNegocio}, <span className="hl">uno por uno</span>
              </>
            }
          />
          <div className="space-y-6 lg:space-y-10">
            {r.problemas.map((p, i) => {
              const n = (i % 2 === 0 ? 2 : 3) as 2 | 3;
              const Pantalla = PANTALLAS[p.vista ?? p.modulo] ?? MockResultado;
              return (
                <article key={p.problema} className="ficha card grid overflow-clip lg:min-h-[31rem] lg:grid-cols-2" style={{ ["--i" as string]: i }}>
                  <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
                    <span className={`chip self-start ${t.soft}`}>{p.modulo}</span>
                    <h3 className="mt-5 text-[clamp(1.35rem,2.8vw,1.8rem)] font-extrabold leading-snug tracking-tight">{p.problema}</h3>
                    <p className="mt-4 text-[1.08rem] leading-relaxed text-muted">{p.hace}</p>
                    <p className="mt-6 flex items-start gap-3 text-[1.15rem] font-bold leading-snug">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-soft text-green-strong">
                        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="sr-only">Lo que ganás: </span>
                        {p.gana}
                      </span>
                    </p>
                  </div>
                  <div className="relative isolate grid min-h-[22rem] items-end justify-items-center overflow-clip p-6 sm:p-10 max-lg:order-first">
                    <Image src={fotoRubro(r.slug, n)} alt={v.fotos[n - 1].alt} fill sizes="(min-width: 1024px) 36rem, 100vw" className="asoma -z-10 object-cover" style={{ objectPosition: v.fotos[n - 1].foco }} />
                    <div className="w-full max-w-[23rem]">
                      <Pantalla />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-16 md:py-24" aria-labelledby="t-cuenta">
        <div className="luces absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap">
          <h2 id="t-cuenta" className="h2 mb-8 max-w-3xl md:mb-10" data-reveal>
            ¿Cuánto te queda <span className="hl">de verdad</span>?
          </h2>
          <CuantoQueda que={ejemplo.que} vendido={ejemplo.vendido} costo={ejemplo.costo} />
          <p className="mt-5 max-w-2xl font-semibold" data-reveal>El sistema hace esta cuenta con cada producto y cada venta, y le resta tus gastos del mes.</p>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="t-dia">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 id="t-dia" className="h2">
              {r.diaTitulo}
            </h2>
            <p className="mt-4 text-[1.05rem] text-muted">Un ejemplo de cómo se usa el sistema en un día común. No es un caso real: es para que lo imagines en tu negocio.</p>
            <h3 className="mt-8 text-[1.15rem] font-bold">Lo que más vas a usar</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {r.usa.map((x) => (
                <li key={x} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3.5 py-1.5 text-[0.95rem] font-medium">
                  <Check className="h-4 w-4 text-green-strong" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <Link href="/sistema#como-funciona" className="btn btn-ink mt-7">
              Conocé los módulos
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <ol className="relative space-y-9 pl-14">
            <li aria-hidden="true" className="absolute bottom-6 left-[1.2rem] top-3 w-1 overflow-clip rounded-full bg-line">
              <span className="linea-dia block h-full w-full bg-gradient-to-b from-pink to-violet" />
            </li>
            {r.dia.map((paso, i) => (
              <li key={paso} className="relative" data-reveal>
                <span className={`absolute -left-14 top-0 grid h-11 w-11 place-items-center rounded-full border-4 border-white text-[1.05rem] font-extrabold text-white ${t.solid}`} aria-hidden="true">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-[1.15rem] leading-relaxed">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {paso}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark relative isolate flex min-h-[26rem] items-end overflow-clip md:min-h-[36rem]" aria-label={v.remate}>
        <div className="se-abre absolute inset-0 -z-10 overflow-clip">
          <Image src={fotoRubro(r.slug, 3)} alt="" fill sizes="100vw" className="asoma object-cover" style={{ objectPosition: v.fotos[2].foco }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#20124d]/95 via-[#20124d]/55 to-[#20124d]/10" />
        </div>
        <div className="wrap py-12 md:py-16">
          <p className="palabras display max-w-4xl text-[clamp(2rem,6.4vw,4.2rem)] !leading-[1.05] text-white">
            {v.remate.split(" ").map((x, i) => [
              <span key={i} style={{ ["--i" as string]: i }}>
                {x}
              </span>,
              " ",
            ])}
          </p>
        </div>
      </section>

      <PreguntasLista
        id="t-faq-rubro"
        titulo={
          <>
            Preguntas de <span className="hl">{r.nombre.toLowerCase()}</span>
          </>
        }
        preguntas={r.faq}
      />

      {guias.length > 0 && (
        <section className="pb-14 md:pb-20" aria-labelledby="t-guias-rubro">
          <div className="wrap">
            <h2 id="t-guias-rubro" className="h3">
              Guías que te pueden servir
            </h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {guias.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guias/${g.slug}`} className="card tono-card flex items-center justify-between gap-4 p-5">
                    <span className="font-bold leading-snug">{g.titulo}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-14 md:pb-20" aria-labelledby="t-otros">
        <div className="wrap">
          <h2 id="t-otros" className="h3">
            Otros rubros
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {parecidos.map((x) => (
              <li key={x.slug}>
                <FichaRubro r={x} />
              </li>
            ))}
          </ul>
          <Link href="/rubros" className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold underline underline-offset-4">
            Ver todos los rubros
          </Link>
        </div>
      </section>

      <Actualizado fecha={ULTIMA_MODIFICACION.rubros} />
      <CtaCierre titulo={`¿Querés ver cómo queda en ${r.tuNegocio}?`} texto="Probalo 14 días gratis, sin tarjeta, o escribinos y te lo mostramos con un ejemplo de tu rubro." />
      <JsonLdRubro ruta={ruta} nombre={r.nombre} descripcion={r.descripcion} />
      <JsonLdPreguntas ruta={ruta} preguntas={r.faq} />
      <JsonLdMigasN
        migas={[
          { nombre: "Rubros", ruta: "/rubros" },
          { nombre: r.nombre, ruta },
        ]}
      />
    </>
  );
}
