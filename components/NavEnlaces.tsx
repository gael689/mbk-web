import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "@/content/iconos";
import { MENU, MENU_DIRECTO, type GrupoMenu, type ItemMenu } from "@/content/menu";
import { NOVEDADES } from "@/content/modulos";
import { fotoRubro } from "@/content/rubros-fotos";
import { VERSION_ACTUAL } from "@/content/versiones";
import { Desplegable, MenuPrincipal } from "./Desplegable";
import { PantallaEscaner } from "./mockups/Pantallitas";
import { OrbIcono, TagNuevo, TagProximamente } from "./Piezas";

function Enlace({ item, children, className }: { item: ItemMenu; children: React.ReactNode; className: string }) {
  if (item.externo) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" data-track={item.track} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

/* Panel de escritorio: ícono y nombre, nada más. El del sistema lleva a la izquierda una pantallita de lo nuevo. */
function Panel({ grupo }: { grupo: GrupoMenu }) {
  const conVitrina = grupo.id === "sistema";
  const conFotos = grupo.id === "rubros";
  return (
    <div className={`mx-auto overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[var(--shadow-lift)] ${conVitrina ? "grid max-w-[70rem] grid-cols-[19rem_1fr]" : conFotos ? "max-w-[66rem]" : "max-w-[46rem]"}`}>
        {conVitrina ? (
          <Link href="/versiones" className="luces flex flex-col justify-between gap-4 p-6 text-ink">
            <span className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-muted">Nuevo · versión {VERSION_ACTUAL.version}</span>
            <PantallaEscaner />
            <span className="inline-flex items-center gap-1.5 text-[0.95rem] font-bold">
              Ver novedades <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ) : null}
        <div className="p-6">
          <ul className={`grid gap-1.5 ${conFotos ? "grid-cols-3" : "grid-cols-2"}`}>
            {grupo.items.map((i) => (
              <li key={i.href}>
                <Enlace item={i} className="flex min-h-[4.5rem] items-center gap-3.5 rounded-2xl p-2.5 text-[1.05rem] font-semibold leading-snug transition-colors hover:bg-blue-soft">
                  {conFotos ? (
                    <Image src={fotoRubro(i.href.split("/").pop()!, 1)} alt="" width={144} height={112} sizes="80px" className="h-14 w-[4.5rem] shrink-0 rounded-xl object-cover" />
                  ) : (
                    <OrbIcono Icon={i.Icon} tono={i.tono} size={44} />
                  )}
                  <span className="flex flex-wrap items-center gap-x-2">
                    {i.t}
                    {i.nuevo ? <TagNuevo /> : null}
                  </span>
                </Enlace>
              </li>
            ))}
          </ul>
          {grupo.verTodo ? (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line px-2 pt-2">
              {conVitrina
                ? NOVEDADES.map((n) => (
                    <span key={n} className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-muted">
                      {n} <TagProximamente />
                    </span>
                  ))
                : null}
              <Link href={grupo.verTodo.href} className="ml-auto inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-strong hover:underline">
                {grupo.verTodo.t} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
  );
}

/* Navegación principal de escritorio: se arma en el servidor. */
export function NavEnlaces() {
  return (
    <MenuPrincipal>
      {MENU.map((g) => (
        <Desplegable key={g.id} id={g.id} etiqueta={g.etiqueta} rutas={g.rutas}>
          <Panel grupo={g} />
        </Desplegable>
      ))}
      {MENU_DIRECTO.map((d) => (
        <li key={d.href}>
          <Link href={d.href} className="inline-flex min-h-11 items-center rounded-full px-4 py-2 text-[0.98rem] font-semibold hover:bg-blue-soft">
            {d.t}
          </Link>
        </li>
      ))}
    </MenuPrincipal>
  );
}

/* El mismo menú para el celular: un acordeón con <details>, que funciona sin JavaScript. */
export function ContenidoMenuMovil() {
  return (
    <ul className="space-y-1">
      {MENU.map((g) => (
        <li key={g.id}>
          <details className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-2xl px-4 text-lg font-semibold hover:bg-blue-soft [&::-webkit-details-marker]:hidden">
              {g.etiqueta}
              <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="space-y-0.5 pb-2 pl-2 pt-1">
              {g.items.map((i) => (
                <li key={i.href}>
                  <Enlace item={i} className="flex min-h-11 items-center gap-3 rounded-2xl px-2 py-1.5 font-medium hover:bg-blue-soft">
                    <OrbIcono Icon={i.Icon} tono={i.tono} size={30} />
                    <span className="flex flex-wrap items-center gap-x-2 leading-snug">
                      {i.t}
                      {i.nuevo ? <TagNuevo /> : null}
                    </span>
                  </Enlace>
                </li>
              ))}
              {g.verTodo ? (
                <li>
                  <Link href={g.verTodo.href} className="flex min-h-11 items-center gap-1.5 rounded-2xl px-2 font-bold text-blue-strong">
                    {g.verTodo.t} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ) : null}
            </ul>
          </details>
        </li>
      ))}
      {MENU_DIRECTO.map((d) => (
        <li key={d.href}>
          <Link href={d.href} className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold hover:bg-blue-soft">
            {d.t}
          </Link>
        </li>
      ))}
    </ul>
  );
}
