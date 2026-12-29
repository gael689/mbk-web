"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Avatar } from "./Avatar";
import type { Mensaje } from "./AsistentePanel";
import "./asistente.css";

/* El chat se baja recién al abrirlo. */
const AsistentePanel = dynamic(() => import("./AsistentePanel"), { ssr: false });

/** Asistente con el avatar (MVP sin IA). Solo aparece con NEXT_PUBLIC_ASISTENTE=on. */
export function Asistente() {
  const [abierto, setAbierto] = useState(false);
  const [despierta, setDespierta] = useState(false);
  const [encima, setEncima] = useState(false);
  // La charla sigue ahí si cierra y vuelve a abrir. Vive en memoria: no se guarda en ningún lado.
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const boton = useRef<HTMLButtonElement>(null);
  const cerrar = useCallback(() => { setAbierto(false); setTimeout(() => boton.current?.focus({ preventScroll: true }), 0); }, []);
  // Se anima cuando la página ya cargó: primero el contenido.
  useEffect(() => { const t = setTimeout(() => setDespierta(true), 5000); return () => clearTimeout(t); }, []);
  if (abierto) return <AsistentePanel cerrar={cerrar} mensajes={mensajes} setMensajes={setMensajes} />;
  return (
    <button ref={boton} type="button" onPointerEnter={(e) => { if (e.pointerType === "mouse") { setDespierta(true); setEncima(true); } }} onPointerLeave={() => setEncima(false)} onClick={() => setAbierto(true)} aria-label="Preguntarle al asistente de MBK" className="asis-toca fixed bottom-[5.25rem] right-4 z-50 h-14 w-14 overflow-hidden rounded-full border-2 border-white bg-pink-soft shadow-[var(--shadow-lift)] sm:bottom-24 sm:right-6 sm:h-16 sm:w-16">
      {despierta ? <Avatar mood={encima ? "rie" : "normal"} className="asis-cara" /> : <Image src="/asistente/cara.webp" alt="" width={64} height={64} unoptimized className="h-full w-full object-cover" />}
    </button>
  );
}
