"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown } from "@/content/iconos";
import { TONO } from "@/content/modulos";
import { PANEL } from "@/content/panel";
import { TarjetaVentas } from "./TarjetaVentas";

/* La promesa de la portada, hecha pantalla. Se elige el rubro en el desplegable y cada uno lleva a su página.
 * `children` va al lado del panel (la captura real, desde tablet). */
export function PanelVivo({ children }: { children?: ReactNode }) {
  const [i, setI] = useState(0);
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const r = PANEL[i];

  useEffect(() => {
    if (!abierto) return;
    const afuera = (e: PointerEvent) => !caja.current?.contains(e.target as Node) && setAbierto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("pointerdown", afuera);
    window.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", afuera);
      window.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  return (
    <div className="flex h-full flex-col p-3 text-ink sm:p-5">
      <div ref={caja} className="relative z-10" onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node) && setAbierto(false)}>
        <button
          ref={boton}
          type="button"
          aria-expanded={abierto}
          aria-controls="rubros-ejemplo"
          onClick={() => setAbierto((v) => !v)}
          className="flex min-h-14 w-full items-center gap-3 rounded-2xl bg-white/85 px-3 text-left shadow-[var(--shadow-soft)] transition-colors hover:bg-white"
        >
          <span className={`orb h-9 w-9 shrink-0 ${TONO[r.tono].solid}`}>
            <r.Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[0.82rem] text-muted">Tu rubro</span>
            <span className="block truncate text-[1.05rem] font-bold">{r.corto}</span>
          </span>
          <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-200 ${abierto ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <ul id="rubros-ejemplo" hidden={!abierto} aria-label="Elegí un rubro de ejemplo" className="desplegado absolute inset-x-0 top-full mt-2 grid max-h-[20.8rem] grid-cols-1 gap-0.5 overflow-y-auto overscroll-contain rounded-2xl bg-white p-2 shadow-[var(--shadow-lift)] min-[430px]:grid-cols-2">
          {PANEL.map((p, j) => (
            <li key={p.slug}>
              <button
                type="button"
                aria-pressed={j === i}
                onClick={() => {
                  setI(j);
                  setAbierto(false);
                  boton.current?.focus();
                }}
                className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-2 text-left font-semibold leading-tight transition-colors ${j === i ? "bg-pink-soft" : "hover:bg-blue-soft"}`}
              >
                <span className={`orb h-8 w-8 shrink-0 ${TONO[p.tono].solid}`}>
                  <p.Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">{p.corto}</span>
                {j === i ? <Check className="h-4 w-4 shrink-0 text-pink-strong" strokeWidth={3} aria-hidden="true" /> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex gap-4 sm:mt-4">
        <TarjetaVentas key={r.slug} r={r} className="min-w-0 flex-1 shadow-[var(--shadow-soft)]" />
        {children}
      </div>

      <Link href={`/rubros/${r.slug}`} className="group mt-1 inline-flex min-h-12 items-center justify-between gap-2 self-stretch px-2 font-bold sm:mt-2 md:mr-[34%] lg:text-[0.95rem]">
        {r.enlace}
        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  );
}
