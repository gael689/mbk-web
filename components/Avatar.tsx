"use client";

import { CSSProperties, useEffect, useRef, useState } from 'react'
import './avatar.css'

/* Copia de system-mbk/frontend/src/components/shared/Avatar.tsx: si cambia una, cambia la otra.
 * Diferencia de la web: las capas (unos 50 KB) se bajan recién cuando el avatar está por verse. */
/* eslint-disable @next/next/no-img-element -- son capas de 2 a 20 KB, ya en webp */

export type Mood = 'normal' | 'saluda' | 'senala' | 'piensa' | 'rie' | 'sorpresa'
export type Look = 'frente' | 'der' | 'izq'

const DIR = '/asistente/capas/'
// Va acá y no en el CSS: el compilador buscaría el archivo dentro de src
const SHEET = `url(${DIR}cara-partes.webp)`
const LAYERS = ['cuerpo', 'cara-partes', 'brazo-saluda', 'mano-saluda', 'brazo-senala', 'mano-senala']
const EYES = { frente: 0, der: 1, izq: 2, cerrados: 3 }
const BROWS = { base: 0, alta: 1, sorpresa: 2 }
const MOUTH = { cerrada: 0, sonrisa: 1, abierta: 2, o: 3 }
const FACE: Record<Mood, { eyes: keyof typeof EYES; brows: keyof typeof BROWS; mouth: keyof typeof MOUTH }> = {
  normal: { eyes: 'frente', brows: 'base', mouth: 'sonrisa' },
  saluda: { eyes: 'frente', brows: 'base', mouth: 'abierta' },
  senala: { eyes: 'der', brows: 'base', mouth: 'sonrisa' },
  piensa: { eyes: 'der', brows: 'alta', mouth: 'cerrada' },
  rie: { eyes: 'cerrados', brows: 'base', mouth: 'abierta' },
  sorpresa: { eyes: 'frente', brows: 'sorpresa', mouth: 'o' },
}

/** Cuántas veces abre la boca para decir un texto. Con tope: acompaña, no lo lee entero. */
export const syllables = (text: string) => Math.min(9, Math.max(2, Math.round(text.length / 11)))

let loading: Promise<boolean> | null = null
let loaded = false
/** Baja las capas una sola vez. Hasta que estén (o si fallan) se ve la foto fija de siempre. */
function loadLayers() {
  if (!loading) {
    loading = Promise.all(LAYERS.map(n => new Promise<void>((ok, no) => {
      const i = new Image(); i.onload = () => ok(); i.onerror = no; i.src = `${DIR}${n}.webp`
    }))).then(() => (loaded = true), () => { loading = null; return false })
  }
  return loading
}

const vars = (v: Record<string, string | number>) => v as unknown as CSSProperties
const Part = ({ cls, i }: { cls: string; i: number }) => <i className={`av-p ${cls}`} style={vars({ '--i': i, backgroundImage: SHEET })} />

/**
 * El avatar de Belén, por capas: parpadea, mira, habla y mueve los brazos según el gesto. Es decorativo (lo que
 * dice está en el texto), así que los lectores de pantalla no lo leen.
 */
export function Avatar({ mood, look, says, className = '' }: {
  mood: Mood
  /** Para dónde mira. Sin esto, lo decide el gesto. */
  look?: Look
  /** El texto que está diciendo: mueve la boca un ratito cada vez que cambia. */
  says?: string
  /** El tamaño va por clase (ej. `h-20 w-20`). */
  className?: string
}) {
  const [ready, setReady] = useState(loaded)
  const caja = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (ready || !caja.current) return
    let alive = true
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      void loadLayers().then(ok => { if (alive && ok) setReady(true) })
    }, { rootMargin: '150px' })
    io.observe(caja.current)
    return () => { alive = false; io.disconnect() }
  }, [ready])

  const f = FACE[mood]
  const eyes = look && f.eyes !== 'cerrados' && mood !== 'piensa' ? look : f.eyes
  // La boca abierta del gesto se cierra a media sonrisa para que se note que habla
  const mouth = says && f.mouth === 'abierta' ? 'sonrisa' : f.mouth
  return (
    <span ref={caja} className={`av ${className}`} data-mood={mood} data-ready={ready ? 1 : undefined} aria-hidden="true" data-testid="avatar">
      {!ready ? <img className="av-foto" src={`/asistente/${mood}.webp`} alt="" width={320} height={320} loading="lazy" /> : (
        <span className="av-todo">
          <span className="av-brazo av-izq"><span className="av-gira"><img className="av-mano" src={`${DIR}mano-saluda.webp`} alt="" /><img src={`${DIR}brazo-saluda.webp`} alt="" /></span></span>
          <span className="av-brazo av-der"><span className="av-gira"><img className="av-mano" src={`${DIR}mano-senala.webp`} alt="" /><img src={`${DIR}brazo-senala.webp`} alt="" /></span></span>
          <img className="av-cuerpo" src={`${DIR}cuerpo.webp`} alt="" />
          <Part cls="av-ojos" i={EYES[eyes]} />
          <Part cls="av-ojos av-otro" i={EYES.izq} />
          {eyes !== 'cerrados' && <Part key={mood} cls="av-ojos av-parpado" i={EYES.cerrados} />}
          <Part cls="av-cejas" i={BROWS[f.brows]} />
          <Part cls="av-boca" i={MOUTH[mouth]} />
          {says && mood !== 'sorpresa' && <i key={says} className="av-p av-boca av-habla" data-si="1" style={vars({ '--i': MOUTH.abierta, backgroundImage: SHEET, '--silabas': syllables(says) })} />}
        </span>
      )}
    </span>
  )
}
