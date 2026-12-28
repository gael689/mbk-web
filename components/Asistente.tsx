"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";

/* El chat se baja recién al abrirlo. */
const AsistentePanel = dynamic(() => import("./AsistentePanel"), { ssr: false });

/** Asistente con el avatar (MVP sin IA). Solo aparece con NEXT_PUBLIC_ASISTENTE=on. */
export function Asistente() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = useCallback(() => setAbierto(false), []);
  if (abierto) return <AsistentePanel cerrar={cerrar} />;
  return (
    <button type="button" onClick={() => setAbierto(true)} aria-label="Preguntarle al asistente de MBK" className="fixed bottom-[5.25rem] right-4 z-50 h-14 w-14 overflow-hidden rounded-full border-2 border-white bg-pink-soft shadow-[var(--shadow-lift)] transition-transform hover:-translate-y-1 sm:bottom-24 sm:right-6 sm:h-16 sm:w-16">
      <Image src="/asistente/cara.webp" alt="" width={64} height={64} unoptimized className="h-full w-full object-cover" />
    </button>
  );
}
