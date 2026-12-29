"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { responder, SUGERENCIAS, type AccionAsistente, type Gesto, type Respuesta } from "@/content/asistente";
import { Avatar } from "./Avatar";

export type Mensaje = { id: number; mio: string } | { id: number; r: Respuesta };
const LARGO_MAX = 200;
/** Un instante de «pensar»: contesta sin red y, de golpe, el cambio de gesto se perdería. */
const PIENSA_MS = 450;

function Accion({ a, cerrar }: { a: AccionAsistente; cerrar: () => void }) {
  const clase = "inline-flex min-h-11 items-center rounded-full asis-toca bg-pink-strong px-4 text-sm font-bold text-white hover:bg-pink";
  if (a.href.startsWith("/")) return <Link href={a.href} onClick={cerrar} className={clase}>{a.texto}</Link>;
  return (
    <a href={a.href} target="_blank" rel="noopener noreferrer" data-track={a.href.startsWith("https://wa.me") ? "clic_whatsapp" : undefined} className={clase}>
      {a.texto}
    </a>
  );
}

export default function AsistentePanel({ cerrar, mensajes, setMensajes }: { cerrar: () => void; mensajes: Mensaje[]; setMensajes: Dispatch<SetStateAction<Mensaje[]>> }) {
  const [piensa, setPiensa] = useState(false);
  const [dice, setDice] = useState<string>();
  const [toque, setToque] = useState<Gesto | null>(null);
  const [texto, setTexto] = useState("");
  const id = useRef(mensajes.length ? mensajes[mensajes.length - 1].id + 1 : 1);
  const entrada = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLDivElement>(null);

  // En el celular no se enfoca solo: abriría el teclado y taparía las sugerencias.
  useEffect(() => {
    if (window.matchMedia("(min-width: 640px)").matches) entrada.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") cerrar(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [cerrar]);
  useEffect(() => { lista.current?.scrollTo({ top: lista.current.scrollHeight }); }, [mensajes, piensa]);
  // La respuesta se agrega cuando termina de pensar. Si cierra antes, se agrega igual: no se pierde.
  const pendiente = useRef<{ t: ReturnType<typeof setTimeout>; fin: () => void } | null>(null);
  useEffect(() => () => { if (pendiente.current) { clearTimeout(pendiente.current.t); pendiente.current.fin(); } }, []);

  const preguntar = (crudo: string) => {
    const q = crudo.trim().slice(0, LARGO_MAX);
    if (!q || pendiente.current) return;
    setTexto(""); setToque(null); setDice(undefined); setPiensa(true);
    const mia = id.current++, suya = id.current++, r = responder(q);
    setMensajes((m) => [...m, { id: mia, mio: q }]);
    const fin = () => { pendiente.current = null; setMensajes((m) => [...m, { id: suya, r }]); };
    pendiente.current = { fin, t: setTimeout(() => { fin(); setPiensa(false); setDice(r.texto); }, PIENSA_MS) };
  };
  const ultimo = mensajes[mensajes.length - 1];
  const ultima = ultimo && "r" in ultimo ? ultimo.r : null;
  const gesto: Gesto = piensa ? "piensa" : (toque ?? ultima?.gesto ?? "saluda");
  const sugerencias = piensa ? [] : ultima ? (ultima.sugerencias ?? []) : SUGERENCIAS;

  return (
    <section role="dialog" aria-label="Asistente de MBK" className="asis-panel fixed inset-x-0 bottom-0 z-[55] flex h-[80dvh] flex-col overflow-hidden rounded-t-3xl border border-line bg-white text-ink shadow-[var(--shadow-lift)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-48px)] sm:w-[380px] sm:rounded-3xl">
      <header className="flex shrink-0 items-end gap-3 bg-pink-soft px-4 pt-3">
        {/* Tocarla es un gusto, no una función: por eso no está en el recorrido del teclado */}
        <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => setToque((t) => (t === "rie" ? "sorpresa" : t === "sorpresa" ? "saluda" : "rie"))} className="shrink-0 cursor-pointer" data-gesto={gesto}>
          <Avatar mood={gesto} says={toque ? undefined : dice} look={texto ? "der" : undefined} className="h-[104px] w-[104px]" />
        </button>
        <div className="min-w-0 flex-1 self-center pb-3">
          <p className="font-bold leading-tight">Asistente de MBK</p>
          <p className="text-sm leading-snug text-muted">Respuestas automáticas</p>
        </div>
        <button type="button" onClick={cerrar} aria-label="Cerrar el asistente" className="flex h-11 w-11 items-center justify-center self-start rounded-full text-2xl leading-none hover:bg-white/60">×</button>
      </header>

      <div ref={lista} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-[0.95rem] leading-snug">
        {mensajes.length === 0 && <p>¡Hola! ¿Qué te gustaría saber?</p>}
        {mensajes.map((m) =>
          "mio" in m ? (
            <p key={m.id} className="asis-msg ml-auto w-fit max-w-[85%] break-words rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-white">{m.mio}</p>
          ) : (
            <div key={m.id} data-respuesta={m.r.id} className="asis-msg max-w-[92%] space-y-3 rounded-2xl rounded-bl-md bg-cream px-4 py-3">
              <p>{m.r.texto}</p>
              {m.r.acciones && <div className="flex flex-wrap gap-2">{m.r.acciones.map((a) => <Accion key={a.texto} a={a} cerrar={cerrar} />)}</div>}
            </div>
          ),
        )}
        {piensa && <p className="text-muted"><span className="sr-only">Pensando…</span><span className="asis-puntos" aria-hidden="true"><i /><i /><i /></span></p>}
        {sugerencias.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {sugerencias.map((s) => (
              <button key={s} type="button" onClick={() => preguntar(s)} className="asis-toca min-h-11 rounded-full border border-line bg-white px-4 text-left text-sm hover:border-pink">{s}</button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={(e: FormEvent) => { e.preventDefault(); preguntar(texto); }} className="flex shrink-0 gap-2 border-t border-line p-3" style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}>
        <input ref={entrada} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={LARGO_MAX} name="pregunta" placeholder="¿Sirve para mi negocio?" aria-label="Tu pregunta" autoComplete="off" enterKeyHint="send" className="h-12 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-base outline-none focus:border-pink-strong focus:ring-2 focus:ring-pink-strong/30" />
        <button type="submit" disabled={piensa || !texto.trim()} className="h-12 shrink-0 rounded-full bg-ink px-5 text-sm font-bold text-white disabled:opacity-40">Enviar</button>
      </form>
    </section>
  );
}
