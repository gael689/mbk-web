import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/content/iconos";
import { TONO } from "@/content/modulos";
import type { Rubro } from "@/content/rubros";
import { VISUAL, fotoRubro } from "@/content/rubros-fotos";
import { OrbIcono } from "./Piezas";

/* Un rubro con su foto: la usan /rubros y "Otros rubros". */
export function FichaRubro({ r }: { r: Rubro }) {
  return (
    <Link href={`/rubros/${r.slug}`} className="card tono-card group flex h-full flex-col overflow-hidden">
      <span className="relative block aspect-[16/10] overflow-hidden">
        <Image src={fotoRubro(r.slug, 1)} alt="" fill sizes="(min-width: 1024px) 23rem, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: VISUAL[r.slug].fotos[0].foco }} />
      </span>
      <span className="relative flex flex-1 flex-col p-6 pt-8">
        <span className="absolute -top-6 left-5 rounded-full border-4 border-white">
          <OrbIcono Icon={r.Icon} tono={r.tono} size={44} />
        </span>
        <h3 className="text-[1.25rem] font-extrabold leading-tight tracking-tight">{r.nombre}</h3>
        <span className="mt-1.5 flex-1 text-muted">{r.bajada}</span>
        <span className={`mt-4 inline-flex items-center gap-1.5 font-bold ${TONO[r.tono].text}`}>
          Ver cómo te ayuda
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
