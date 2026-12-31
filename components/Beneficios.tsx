import Link from "next/link";
import { ArrowRight } from "@/content/iconos";
import { TONO } from "@/content/modulos";
import { SOLUCIONES } from "@/content/soluciones";
import { EncabezadoSeccion, OrbIcono } from "./Piezas";

/* Una fila por problema, como un registro del sistema: "lo que te pasa hoy" -> "lo que ganás". El detalle
 * de cómo lo resuelve el sistema está en /sistema (se abre solo si la persona lo pide). */
export function Beneficios() {
  const items = SOLUCIONES.slice(0, 6);
  return (
    <section id="beneficios" className="section bg-white" aria-labelledby="t-beneficios">
      <div className="wrap">
        <EncabezadoSeccion
          id="t-beneficios"
          etiqueta="Lo que ganás"
          titulo={
            <>
              Lo que te pasa hoy, y <span className="hl">lo que cambia</span>
            </>
          }
          bajada="Son las frases que escuchamos en cada negocio que asesoramos."
        />
        <ul className="border-b border-line">
          {items.map((s) => {
            const t = TONO[s.tono];
            return (
              <li key={s.id} data-reveal className="border-t border-line">
                <Link
                  href={`/sistema#${s.id}`}
                  className="group -mx-3 grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-2xl px-3 py-5 transition-colors hover:bg-cream md:grid-cols-[auto_1fr_1.25fr_auto] md:gap-x-7 md:py-6"
                >
                  <span className="row-span-3 self-start md:row-span-1 md:self-center">
                    <OrbIcono Icon={s.Icon} tono={s.tono} size={44} />
                  </span>
                  <p className="leading-snug text-muted md:text-[1.1rem]">{s.problema}</p>
                  <p className="mt-1.5 text-[1.18rem] font-extrabold leading-snug tracking-tight md:mt-0 md:text-[1.3rem]">{s.gana}</p>
                  <span className={`mt-2 inline-flex items-center gap-1.5 whitespace-nowrap font-bold md:mt-0 ${t.text}`}>
                    Ver cómo
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-10" data-reveal>
          <Link href="/sistema" className="btn btn-line">
            Ver todo lo que hace el sistema
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
