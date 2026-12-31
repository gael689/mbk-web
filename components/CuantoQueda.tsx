"use client";

import { useState } from "react";

const n = (v: number) => Math.round(v).toLocaleString("es-AR");

/* Una cuenta para jugar con un producto propio. Arranca con el ejemplo del rubro. La resta es la misma que hace
 * el sistema: precio menos costo. Los gastos fijos no entran, y se dice. */
export function CuantoQueda({ que, vendido, costo }: { que: string; vendido: number; costo: number }) {
  const [precio, setPrecio] = useState(vendido);
  const [cuesta, setCuesta] = useState(costo);
  const [cantidad, setCantidad] = useState(20);
  const queda = precio - cuesta;
  const pct = precio > 0 ? Math.max(0, Math.min(100, (queda / precio) * 100)) : 0;
  const tope = vendido * 2.5;
  const paso = vendido > 30000 ? 500 : 100;
  const campo = (id: string, etiqueta: string, valor: number, set: (v: number) => void, max: number, step: number, pesos = true) => (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-semibold">{etiqueta}</label>
        <output htmlFor={id} className="text-[1.25rem] font-extrabold tabular-nums">{pesos ? `$ ${n(valor)}` : n(valor)}</output>
      </div>
      <input id={id} type="range" min={pesos ? 0 : 1} max={max} step={step} value={valor} aria-valuetext={pesos ? `${n(valor)} pesos` : `${n(valor)} por mes`} onChange={(e) => set(Number(e.target.value))} className="deslizador mt-1 w-full" style={{ ["--v" as string]: `${(valor / max) * 100}%` }} />
    </div>
  );
  return (
    <div className="grid gap-8 rounded-[2rem] bg-white p-6 shadow-[var(--shadow-lift)] sm:p-8 lg:grid-cols-2 lg:gap-12" data-prueba="cuanto-queda">
      <div className="space-y-5">
        <p className="text-muted">Ejemplo: {que.toLowerCase()}. Mové los valores y poné los tuyos.</p>
        {campo("cq-precio", "Lo vendés a", precio, setPrecio, tope, paso)}
        {campo("cq-costo", "Te cuesta", cuesta, setCuesta, tope, paso)}
        {campo("cq-cantidad", "Vendés por mes", cantidad, setCantidad, 200, 1, false)}
      </div>
      <div className={`flex flex-col justify-center rounded-3xl p-6 ${queda > 0 ? "bg-green-soft" : "bg-orange-soft"}`} aria-live="polite">
        <p className="font-semibold">{queda > 0 ? "Te queda por cada uno" : queda === 0 ? "No te queda nada" : "Perdés por cada uno"}</p>
        <p className={`text-[clamp(2.4rem,9vw,3.6rem)] font-extrabold leading-tight tracking-tight tabular-nums ${queda > 0 ? "text-green-strong" : "text-orange-strong"}`}>$ {n(Math.abs(queda))}</p>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white" aria-hidden="true">
          <div className="h-full origin-left rounded-full bg-green transition-transform duration-300" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <p className="mt-4 text-[1.05rem] leading-relaxed">
          {queda > 0 ? <>Son <b>$ {n(queda * cantidad)}</b> por mes, antes de pagar tus gastos fijos.</> : <>Con estos valores, vender más no alcanza: hay que revisar el precio o el costo.</>}
        </p>
      </div>
    </div>
  );
}
