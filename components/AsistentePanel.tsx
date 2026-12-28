"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { responder, SUGERENCIAS, type AccionAsistente, type Respuesta } from "@/content/asistente";

type Mensaje = { id: number; mio: string } | { id: number; r: Respuesta };
const LARGO_MAX = 200;

function Accion({ a, cerrar }: { a: AccionAsistente; cerrar: () => void }) {
  const clase = "inline-flex min-h-11 items-center rounded-full bg-pink-strong px-4 text-sm font-bold text-white transition-colors hover:bg-pink";
  if (a.href.startsWith("/")) return <Link href={a.href} onClick={cerrar} className={clase}>{a.texto}</Link>;
  return (
    <a href={a.href} target="_blank" rel="noopener noreferrer" data-track={a.href.startsWith("https://wa.me") ? "clic_whatsapp" : undefined} className={clase}>
      {a.texto}
    </a>
  );
}

export default function AsistentePanel({ cerrar }: { cerrar: () => void }) {
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [texto, setTexto] = useState("");
  const id = useRef(1);
  const entrada = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLDivElement>(null);

  // En el celular no se enfoca solo: abriría el teclado y taparía las sugerencias.
  useEffect(() => {
    if (window.matchMedia("(min-width: 640px)").matches) entrada.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") cerrar(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [cerrar]);
  useEffect(() => { lista.current?.scrollTo({ top: lista.current.scrollHeight }); }, [mensajes]);

  const preguntar = (crudo: string) => {
    const q = crudo.trim().slice(0, LARGO_MAX);
    if (!q) return;
    setTexto("");
    setMensajes((m) => [...m, { id: id.current++, mio: q }, { id: id.current++, r: responder(q) }]);
  };
  const ultimo = mensajes[mensajes.length - 1];
  const ultima = ultimo && "r" in ultimo ? ultimo.r : null;
  const gesto = ultima?.gesto ?? "saluda";
  const sugerencias = ultima ? (ultima.sugerencias ?? []) : SUGERENCIAS;

  return (
    <section role="dialog" aria-label="Asistente de MBK" className="fixed inset-x-0 bottom-0 z-[55] flex h-[80dvh] flex-col overflow-hidden rounded-t-3xl border border-line bg-white text-ink shadow-[var(--shadow-lift)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-48px)] sm:w-[380px] sm:rounded-3xl">
      <header className="flex shrink-0 items-end gap-3 bg-pink-soft px-4 pt-3">
        <Image src={`/asistente/${gesto}.webp`} alt="" width={84} height={84} unoptimized className="h-[84px] w-[84px] shrink-0" />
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
            <p key={m.id} className="ml-auto w-fit max-w-[85%] break-words rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-white">{m.mio}</p>
          ) : (
            <div key={m.id} data-respuesta={m.r.id} className="max-w-[92%] space-y-3 rounded-2xl rounded-bl-md bg-cream px-4 py-3">
              <p>{m.r.texto}</p>
              {m.r.acciones && <div className="flex flex-wrap gap-2">{m.r.acciones.map((a) => <Accion key={a.texto} a={a} cerrar={cerrar} />)}</div>}
            </div>
          ),
        )}
        {sugerencias.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {sugerencias.map((s) => (
              <button key={s} type="button" onClick={() => preguntar(s)} className="min-h-11 rounded-full border border-line bg-white px-4 text-left text-sm hover:border-pink">{s}</button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={(e: FormEvent) => { e.preventDefault(); preguntar(texto); }} className="flex shrink-0 gap-2 border-t border-line p-3" style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}>
        <input ref={entrada} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={LARGO_MAX} placeholder="Escribí tu pregunta" aria-label="Tu pregunta" autoComplete="off" enterKeyHint="send" className="h-12 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-base outline-none focus:border-pink-strong" />
        <button type="submit" disabled={!texto.trim()} className="h-12 shrink-0 rounded-full bg-ink px-5 text-sm font-bold text-white disabled:opacity-40">Enviar</button>
      </form>
    </section>
  );
}
