import Link from "next/link";
import { ArrowRight, Check, Users } from "@/content/iconos";
import { TONO } from "@/content/modulos";
import { CONDICIONES, EXTRAS, MESES_PAGO_ANUAL, PLANES, PREGUNTAS_PLANES, PROFESIONALES, pesos } from "@/content/planes";
import { whatsappUrl } from "@/content/site";
import { EncabezadoSeccion, OrbIcono } from "./Piezas";

/* Página de planes: dos tarjetas, extras y condiciones en tildes, profesionales y tres preguntas. Poco texto. */
export function TarjetasPlanes() {
  return (
    <section className="section pt-0" aria-label="Planes">
      <div className="wrap">
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {PLANES.map((p, i) => {
            const t = p.destacado ? TONO.pink : TONO.blue;
            const anual = p.mensual * MESES_PAGO_ANUAL;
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
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-[2.6rem] font-extrabold leading-none tracking-tight">{pesos(p.mensual)}</span>
                  <span className="font-semibold text-muted">por mes</span>
                </p>
                <p className="mt-1 text-[0.95rem] text-muted">
                  o {pesos(anual)} por año ({pesos(Math.round(anual / 12))} por mes)
                </p>
                <ul className="mb-auto mt-6 space-y-2.5">
                  {p.incluye.map((x) => (
                    <li key={x} className="flex items-start gap-2.5">
                      <Check className={`mt-0.5 h-5 w-5 shrink-0 ${t.text}`} aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <Link href={p.cta.href} className={`btn mt-7 self-start ${p.destacado ? "btn-pink" : "btn-ink"}`}>
                  {p.cta.texto}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
          <div data-reveal className="card p-6">
            <h3 className="text-[1.15rem] font-extrabold">Se suma a cualquier plan</h3>
            <ul className="mt-3 divide-y divide-line">
              {EXTRAS.map((e) => (
                <li key={e.t} className="flex items-center justify-between gap-3 py-2.5">
                  <span>{e.t}</span>
                  <span className="whitespace-nowrap font-bold">{e.precio ? `${pesos(e.precio)}/mes` : e.nota}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ transitionDelay: "90ms" }} className="card p-6">
            <h3 className="text-[1.15rem] font-extrabold">Sin letra chica</h3>
            <ul className="mt-3 space-y-2.5">
              {CONDICIONES.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-strong" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Profesionales() {
  return (
    <section id="profesionales" className="section bg-violet-soft" aria-labelledby="t-profesionales">
      <div className="wrap grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
        <div data-reveal>
          <OrbIcono Icon={Users} tono="violet" size={64} />
          <h2 id="t-profesionales" className="h2 mt-5">{PROFESIONALES.titulo}</h2>
          <p className="lead mt-4">{PROFESIONALES.bajada}</p>
        </div>
        <div data-reveal style={{ transitionDelay: "90ms" }} className="card p-6">
          <ul className="space-y-3">
            {PROFESIONALES.puntos.map((x) => (
              <li key={x} className="flex items-start gap-2.5 text-[1.05rem]">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-strong" aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappUrl("Hola! Soy contador/a o administrador/a y quiero saber cómo sumar a mis clientes a MBK.")}
            target="_blank"
            rel="noopener noreferrer"
            data-track="clic_profesionales"
            className="btn btn-ink mt-6"
          >
            {PROFESIONALES.cta}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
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
