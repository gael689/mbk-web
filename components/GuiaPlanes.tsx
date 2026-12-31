"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check } from "@/content/iconos";
import { A_MEDIDA, GUIA, PLANES, planPara, whatsappGuia, type RespuestasGuia } from "@/content/planes";
import { Avatar, type Mood } from "./Avatar";
import { BotonPrueba } from "./BotonPrueba";
import { IconWhatsApp } from "./Marcas";

type Parcial = Partial<RespuestasGuia>;
const GESTOS: Mood[] = ["saluda", "normal", "piensa"];
const DEMO_BELEN = "/?acomp=1&demo=1#probar";
const sinCambios = () => () => {};

/** La primera respuesta puede venir de la portada: /planes?belen=1#guia o ?belen=0. */
const belenDeLaUrl = () => new URLSearchParams(window.location.search).get("belen");

/* Tres preguntas y un plan, con su precio y un solo botón. No guarda ni manda nada: las respuestas viven en
 * la página, y solo viajan si la persona toca WhatsApp (van escritas en el mensaje). Quien no quiera
 * responder tiene los planes completos abajo. */
export function GuiaPlanes() {
  const deLaUrl = useSyncExternalStore(sinCambios, belenDeLaUrl, () => null);
  const [propias, setPropias] = useState<Parcial | null>(null);
  const r: Parcial = propias ?? (deLaUrl === "1" || deLaUrl === "0" ? { belen: deLaUrl === "1" } : {});
  const titulo = useRef<HTMLHeadingElement>(null);

  const cambiar = (nuevas: Parcial) => {
    setPropias(nuevas);
    // El foco pasa a la pregunta siguiente: con teclado o lector de pantalla se sigue de corrido.
    requestAnimationFrame(() => titulo.current?.focus({ preventScroll: true }));
  };

  const paso = GUIA.findIndex((g) => r[g.id] === undefined);
  const listo = paso === -1;
  const actual = GUIA[paso];
  const id = listo ? planPara(r as RespuestasGuia) : null;
  const plan = PLANES.find((p) => p.id === id);
  const texto = listo ? (plan?.nombre ?? A_MEDIDA.nombre) : actual.pregunta;

  return (
    <section id="guia" className="pb-14 md:pb-20" aria-labelledby="t-guia">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white md:grid-cols-[17rem_1fr] lg:grid-cols-[21rem_1fr]">
          <div className="grilla-puntos flex items-end justify-between gap-4 bg-ink px-5 pt-4 text-white md:flex-col md:items-center md:px-6 md:pt-8">
            <p className="self-center text-[1.15rem] font-extrabold leading-snug tracking-tight md:self-start md:text-[1.6rem]">Te ayudamos a elegir</p>
            <Avatar mood={listo ? "rie" : GESTOS[paso]} says={texto} className="h-28 w-28 md:h-60 md:w-60" />
          </div>

          <div className="flex min-h-[23rem] flex-col p-5 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex flex-1 gap-1.5" aria-hidden="true">
                {GUIA.map((g, i) => (
                  <i key={g.id} className={`h-1.5 flex-1 rounded-full transition-colors ${listo || i < paso ? "bg-pink" : i === paso ? "bg-pink/40" : "bg-line"}`} />
                ))}
              </span>
              <span className="text-[0.92rem] font-semibold text-muted">{listo ? "Listo" : `${paso + 1} de ${GUIA.length}`}</span>
            </div>

            <div key={listo ? "fin" : actual.id} className="rise mt-6 flex flex-1 flex-col">
              {listo ? <p className="font-semibold text-muted">Para vos, el plan</p> : null}
              <h2 id="t-guia" ref={titulo} tabIndex={-1} className="h3 !outline-none focus-visible:!shadow-none">
                {texto}
              </h2>

              {!listo ? (
                <div className="mt-6 grid gap-3">
                  {([true, false] as const).map((v) => (
                    <button
                      key={String(v)}
                      type="button"
                      onClick={() => cambiar({ ...r, [actual.id]: v })}
                      className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border-2 border-line px-5 py-3 text-left text-[1.08rem] font-semibold transition-colors hover:border-ink hover:bg-cream"
                    >
                      {v ? actual.si : actual.no}
                      <ArrowRight className="h-5 w-5 shrink-0 text-pink-strong transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              ) : plan ? (
                <>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[1.9rem] font-extrabold leading-tight tracking-tight text-pink-strong sm:text-[2.3rem]">{plan.precio.valor}</span>
                    <span className="font-semibold text-muted">{plan.precio.detalle}</span>
                  </p>
                  <p className="mt-1 text-[1.08rem]">{plan.frase}</p>
                  <div className="mt-6 flex flex-col items-start gap-x-5 gap-y-2 sm:flex-row sm:items-center">
                    {id === "sistema" ? (
                      <BotonPrueba />
                    ) : (
                      <Link href={DEMO_BELEN} data-acomp="1" className="btn btn-pink">
                        Solicitar demo
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    )}
                    <a href={`#plan-${plan.id}`} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
                      Ver qué incluye
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-3 text-[1.08rem]">{A_MEDIDA.detalle}</p>
                  <a href={whatsappGuia(r as RespuestasGuia)} data-track="clic_whatsapp" target="_blank" rel="noopener noreferrer" className="btn btn-pink mt-6 self-start">
                    <IconWhatsApp className="h-5 w-5" />
                    Cotizar por WhatsApp
                  </a>
                </>
              )}
            </div>

            {/* Lo ya respondido: se toca para cambiarlo. */}
            {paso !== 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4" aria-label="Lo que respondiste">
                {GUIA.filter((g) => r[g.id] !== undefined).map((g) => {
                  const dicho = r[g.id] ? g.resumenSi : g.resumenNo;
                  return (
                    <li key={g.id}>
                      <button
                        type="button"
                        aria-label={`${dicho}. Cambiar respuesta`}
                        onClick={() => cambiar({ ...r, [g.id]: undefined })}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cream px-4 text-[0.95rem] font-semibold hover:bg-pink-soft"
                      >
                        <Check className="h-4 w-4 text-green-strong" strokeWidth={3} aria-hidden="true" />
                        {dicho}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <a href="#planes" className="mt-5 inline-flex min-h-11 items-center self-start font-bold underline underline-offset-4">
                Prefiero ver los planes
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
