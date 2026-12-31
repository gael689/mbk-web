import Link from "next/link";
import { ArrowRight, Check } from "@/content/iconos";
import { TONO } from "@/content/modulos";
import { A_MEDIDA, COMO_EMPEZAR, PLANES, PREGUNTAS_PLANES } from "@/content/planes";
import { whatsappUrl } from "@/content/site";
import { IconWhatsApp } from "./Marcas";
import { EncabezadoSeccion } from "./Piezas";

/* Página de planes: dos tarjetas con el precio y lo que incluye cada una, la franja "A medida", cómo empezar y preguntas cortas.
 * Un solo botón principal por tarjeta (la prueba gratis). Poco texto. */
export function TarjetasPlanes() {
  return (
    <section id="planes" className="section pt-5" aria-label="Planes">
      <div className="wrap">
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {PLANES.map((p, i) => {
            const t = p.destacado ? TONO.pink : TONO.blue;
            return (
              <div
                key={p.id}
                id={`plan-${p.id}`}
                data-reveal
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`tono-card relative flex flex-col rounded-[2rem] border-2 ${t.border} ${t.soft} p-7 ${p.destacado ? "shadow-[var(--shadow-lift)]" : ""}`}
              >
                {p.destacado ? (
                  <span className="absolute -top-3 right-6 rounded-full bg-ink px-3 py-1 text-[0.78rem] font-bold uppercase tracking-wider text-white">{p.destacado}</span>
                ) : null}
                <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">{p.nombre}</h2>
                <p className="mt-1 font-semibold">{p.frase}</p>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[2rem] font-extrabold leading-none tracking-tight">{p.precio.valor}</span>
                  <span className="font-semibold text-muted">{p.precio.detalle}</span>
                </p>
                <ul className="mb-auto mt-6 space-y-2.5">
                  {p.incluye.map((x) => (
                    <li key={x} className="flex items-start gap-2.5">
                      <Check className={`mt-0.5 h-5 w-5 shrink-0 ${t.text}`} aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <a href={p.cta.href} data-track="clic_prueba_gratis" className="btn btn-pink mt-7 self-start">
                  {p.cta.texto}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                {p.secundario ? (
                  <Link href={p.secundario.href} data-acomp="1" className="mt-3 self-start font-bold underline underline-offset-2">
                    {p.secundario.texto}
                  </Link>
                ) : null}
              </div>
            );
          })}
        </div>

        <div data-reveal id="plan-medida" className="mx-auto mt-5 flex max-w-4xl flex-col gap-5 rounded-[2rem] border-2 border-dashed border-ink/35 p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">{A_MEDIDA.nombre}</h2>
            <p className="mt-1 font-semibold">{A_MEDIDA.frase}</p>
            <p className="mt-1 text-muted">{A_MEDIDA.detalle}</p>
          </div>
          <a href={whatsappUrl("Hola, quiero cotizar el Sistema MBK a medida para mi negocio")} data-track="clic_whatsapp" target="_blank" rel="noopener noreferrer" className="btn btn-line shrink-0 self-start md:self-auto">
            <IconWhatsApp className="h-5 w-5" />
            Contanos qué necesitás
          </a>
        </div>

        <div data-reveal className="card mx-auto mt-8 max-w-4xl p-6">
          <h3 className="text-[1.15rem] font-extrabold">¿Cómo empiezo?</h3>
          <ul className="mt-3 space-y-2.5">
            {COMO_EMPEZAR.map((c) => (
              <li key={c} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-strong" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PreguntasPlanes() {
  return (
    <section className="section" aria-labelledby="t-preguntas-planes">
      <div className="wrap max-w-3xl">
        <EncabezadoSeccion id="t-preguntas-planes" titulo="Preguntas sobre los planes" />
        <div className="space-y-3">
          {PREGUNTAS_PLANES.map((p) => (
            <details key={p.q} data-reveal className="card group p-5">
              <summary className="cursor-pointer list-none text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">{p.q}</summary>
              <p className="mt-3 text-muted">{p.a}</p>
            </details>
          ))}
          <p className="pt-2 text-center">
            <Link href="/preguntas" className="font-bold text-blue-strong hover:underline">Ver todas las preguntas</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
