"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Check } from "@/content/iconos";
import { PANEL } from "@/content/panel";

const n = (v: number) => v.toLocaleString("es-AR");

/** Tres valores apilados: la tira sube un lugar con cada venta (globals.css, "Panel vivo"). */
function Sube({ valores, alto }: { valores: number[]; alto: string }) {
  return (
    <span className="pv-ventana inline-block overflow-hidden align-bottom tabular-nums" style={{ height: alto, lineHeight: alto }}>
      <span className="pv-sube block">
        {valores.map((v, i) => (
          <span key={i} className="block whitespace-nowrap" style={{ height: alto }}>
            $ {n(v)}
          </span>
        ))}
      </span>
    </span>
  );
}

/* La promesa de la portada, hecha pantalla: entra una venta y se mueve lo que te queda. Se elige el rubro
 * y cada uno lleva a su página. La pantalla es un dibujo con datos de ejemplo (aria-hidden); las animaciones
 * son CSS puro. `children` va al lado del panel (la captura real, desde tablet). */
export function PanelVivo({ children }: { children?: ReactNode }) {
  const [i, setI] = useState(0);
  const r = PANEL[i];
  const suma = (k: "vendido" | "costo") => r.ventas.map((_, j) => r.ventas.slice(0, j + 1).reduce((t, v) => t + v[k], 0));
  const vendido = suma("vendido");
  const costo = suma("costo");
  const queda = vendido.map((v, j) => v - costo[j]);
  const total = vendido[2];

  return (
    <div className="on-dark flex h-full flex-col p-3 text-white sm:p-5">
      <div role="group" aria-label="Elegí un rubro de ejemplo" className="flex gap-1 rounded-full bg-white/10 p-1">
        {PANEL.map((p, j) => (
          <button
            key={p.slug}
            type="button"
            aria-pressed={j === i}
            onClick={() => setI(j)}
            className={`min-h-11 flex-auto rounded-full px-1.5 text-[0.82rem] min-[380px]:px-2 min-[380px]:text-[0.88rem] font-semibold transition-colors sm:text-[0.95rem] ${j === i ? "bg-white text-ink" : "text-white/85 hover:bg-white/10"}`}
          >
            {p.corto}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-4 sm:mt-4">
      <div key={r.slug} className="min-w-0 flex-1 overflow-hidden rounded-[1.25rem] bg-white text-ink" aria-hidden="true">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[0.86rem]">
          <span className="font-semibold">Ventas de hoy</span>
          <span className="text-muted">Datos de ejemplo</span>
        </div>

        <div className="px-4 pt-3.5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[0.86rem] font-semibold text-green-strong">Te queda</p>
              <p className="text-[2.35rem] font-extrabold tracking-tight text-green-strong sm:text-[2.7rem]">
                <Sube valores={queda} alto="1.15em" />
              </p>
            </div>
            <div className="pb-1.5 text-right text-[0.86rem]">
              <p className="text-muted">Vendiste</p>
              <p className="font-semibold">
                <Sube valores={vendido} alto="1.5em" />
              </p>
            </div>
          </div>

          {/* Lo vendido, partido en lo que costó y lo que queda. */}
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-cream">
            <div className="pv-barra flex h-full w-full origin-left" style={{ "--a": vendido[0] / total, "--b": vendido[1] / total } as CSSProperties}>
              <span className="h-full bg-green" style={{ width: `${(queda[2] / total) * 100}%` }} />
              <span className="h-full flex-1 bg-orange/70" />
            </div>
          </div>
          <div className="mt-1.5 flex justify-between text-[0.8rem] text-muted">
            <span className="flex items-center gap-1.5">
              <i className="h-2 w-2 rounded-full bg-green" /> Resultado
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-2 w-2 rounded-full bg-orange/70" /> Costos
            </span>
          </div>
        </div>

        <ul className="mt-2.5 px-4 pb-2">
          {r.ventas.map((v, j) => (
            <li key={v.que} className="border-t border-line">
              <div className={`pv-fila pv-fila-${j + 1} flex items-center gap-3 py-2`}>
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-soft text-green-strong">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[0.95rem] font-semibold">{v.que}</span>
                  <span className="block text-[0.8rem] text-muted">{v.medio}</span>
                </span>
                <span className="text-right leading-tight">
                  <span className="block text-[0.95rem] font-semibold tabular-nums">$ {n(v.vendido)}</span>
                  <span className="block text-[0.8rem] font-semibold tabular-nums text-green-strong">+ {n(v.vendido - v.costo)}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {children}
      </div>

      <Link href={`/rubros/${r.slug}`} className="group mt-1 inline-flex self-stretch md:mr-[34%] lg:text-[0.95rem] min-h-12 items-center justify-between gap-2 px-2 font-semibold sm:mt-2">
        {r.enlace}
        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  );
}
