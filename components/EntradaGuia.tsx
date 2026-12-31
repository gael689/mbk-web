import Link from "next/link";
import { GUIA } from "@/content/planes";
import { Avatar } from "./Avatar";

/* La primera pregunta de la guía de planes, en la portada: tocar una respuesta ya es empezar, y sigue en /planes. */
export function EntradaGuia() {
  const p = GUIA[0];
  const boton = "btn flex-1 border-white/40 text-white hover:border-white hover:bg-white hover:text-ink md:flex-none";
  return (
    <div data-reveal className="on-dark grilla-puntos mx-auto mt-5 flex max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-ink text-white md:flex-row md:items-center md:gap-8 md:pr-8">
      <div className="order-2 self-center md:order-none md:self-end md:pl-6">
        <Avatar mood="saluda" says={p.pregunta} className="h-36 w-36 md:h-44 md:w-44" />
      </div>
      <div className="flex-1 px-6 pb-6 pt-7 md:px-0 md:py-8">
        <p className="text-[1.35rem] font-extrabold leading-tight tracking-tight sm:text-[1.6rem]">{p.pregunta}</p>
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <Link href="/planes?belen=1#guia" className={boton}>
            {p.si}
          </Link>
          <Link href="/planes?belen=0#guia" className={boton}>
            {p.no}
          </Link>
        </div>
        <p className="mt-4 text-[0.95rem] text-white/75">Dos preguntas más y te decimos qué plan te conviene.</p>
      </div>
    </div>
  );
}
