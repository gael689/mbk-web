import Link from "next/link";
import { ArrowRight } from "@/content/iconos";
import { TILDES } from "@/content/funciones";
import { NOVEDADES } from "@/content/modulos";
import { EncabezadoSeccion, ListaTildes, OrbIcono, TagProximamente } from "./Piezas";

/* Todo lo que incluye el sistema, en tildes: una sola ficha con sus casilleros. Los tildes saltan cuando la tarjeta aparece en pantalla. */
export function Incluye({ fondo = "bg-cream" }: { fondo?: string }) {
  return (
    <section id="incluye" className={`section ${fondo}`} aria-labelledby="t-incluye">
      <div className="wrap">
        <EncabezadoSeccion
          id="t-incluye"
          titulo={
            <>
              Todo lo que <span className="hl">incluye</span>
            </>
          }
        />
        <ul className="card grid overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
          {TILDES.map((g) => (
            <li key={g.id} data-reveal className="-mb-px -mr-px border-b border-r border-line p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <OrbIcono Icon={g.Icon} tono={g.tono} size={42} />
                <h3 className="text-[1.2rem] font-extrabold leading-tight tracking-tight">{g.titulo}</h3>
              </div>
              <ListaTildes items={g.items} className="mt-4 grid gap-x-3 max-sm:grid-cols-[auto_auto] max-sm:[&_li]:text-[0.94rem] sm:block" />
            </li>
          ))}
        </ul>
        {NOVEDADES.length ? (
          <ul className="mt-5 flex flex-wrap gap-2" data-reveal>
            {NOVEDADES.map((x) => (
              <li key={x} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 font-semibold">
                <TagProximamente />
                {x}
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-8 flex flex-col gap-3 sm:flex-row" data-reveal>
          <Link href="/sistema#como-funciona" className="btn btn-ink">
            Conocé los módulos
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link href="/rubros" className="btn btn-line">
            Verlo en tu rubro
          </Link>
        </p>
      </div>
    </section>
  );
}
