import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "@/content/iconos";
import { whatsappUrl } from "@/content/site";
import { Avatar } from "./Avatar";
import { EncabezadoSeccion } from "./Piezas";

/* Lo que MBK suma al sistema: Belén, soporte e integraciones a pedido. Cada bloque se muestra con un dibujo
 * de lo que pasa, no con un ícono. Reglas: hoy no hay NINGUNA integración con terceros hecha (sin logos ni
 * nombres: se evalúa y se cotiza) y no se prometen horarios ni plazos de respuesta. */

const enlace = "group mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-bold underline-offset-4 hover:underline";
const flecha = <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />;
const externo = { target: "_blank", rel: "noopener noreferrer", "data-track": "clic_whatsapp" } as const;

/** Belén señala el resultado de cada mes. */
function DibujoBelen() {
  return (
    <div className="mt-auto flex items-end pt-6" aria-hidden="true">
      <Avatar mood="senala" says="Mirá cuánto te quedó" className="h-44 w-44 shrink-0 sm:h-56 sm:w-56" />
      <div className="mb-6 min-w-0 flex-1 rounded-2xl bg-white p-3.5 shadow-[var(--shadow-soft)] sm:mb-10 sm:p-5">
        <p className="text-[0.86rem] font-semibold">Resultado por mes</p>
        <div className="mt-3 flex h-20 items-end gap-2 sm:h-28 sm:gap-3">
          {[38, 52, 46, 88].map((h, i) => (
            <span key={h} className={`bar-grow flex-1 rounded-t-md ${i === 3 ? "bg-green" : "bg-green/30"}`} style={{ height: `${h}%`, ["--d" as string]: `${0.3 + i * 0.12}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Una consulta y su respuesta. */
function DibujoSoporte() {
  return (
    <div className="grid content-end gap-2 text-[0.92rem] leading-snug" aria-hidden="true">
      <p className="ac-pregunta max-w-[85%] justify-self-end rounded-2xl rounded-br-md bg-white px-3.5 py-2 font-medium">¿Cómo cargo un gasto?</p>
      <div className="grid">
        <span className="ac-escribe col-start-1 row-start-1 flex h-9 items-center gap-1 self-start justify-self-start rounded-2xl rounded-bl-md bg-green-strong px-3.5">
          <i className="h-1.5 w-1.5 rounded-full bg-white" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/75" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/50" />
        </span>
        <div className="ac-respuesta col-start-1 row-start-1 max-w-[85%] justify-self-start rounded-2xl rounded-bl-md bg-green-strong px-3.5 py-2.5 text-white">
          Te lo muestro en este video:
          <span className="mt-2 flex items-center gap-2 rounded-xl bg-black/25 px-2.5 py-2 font-semibold">
            <Play className="h-4 w-4 shrink-0 fill-current" />
            Cómo cargar un gasto
          </span>
        </div>
      </div>
    </div>
  );
}

/** El sistema, un cable punteado y un lugar libre: todavía no hay nada enchufado, y así se dibuja. */
function DibujoConexion() {
  return (
    <div className="flex items-center" aria-hidden="true">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white shadow-[var(--shadow-soft)]">
        <Image src="/logo-mark.png" alt="" width={56} height={47} className="h-auto w-10" />
      </span>
      <span className="relative h-0 min-w-8 flex-1 border-t-2 border-dashed border-blue-strong/50">
        <i className="ac-pulso absolute -top-[7px] h-3 w-3 -translate-x-1/2 rounded-full bg-blue-strong" />
      </span>
      <span className="grid h-16 w-[5.2rem] shrink-0 place-items-center rounded-2xl border-2 border-dashed border-blue-strong/50 text-center text-[0.86rem] font-semibold leading-tight text-blue-strong">
        Lo que
        <br />
        ya usás
      </span>
    </div>
  );
}

export function Acompanamos() {
  return (
    <section id="acompanamos" className="section bg-white" aria-labelledby="t-acompanamos">
      <div className="wrap">
        <EncabezadoSeccion
          id="t-acompanamos"
          titulo={
            <>
              Cómo te <span className="hl">acompañamos</span>
            </>
          }
        />
        <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-2 lg:gap-5">
          <article data-reveal className="flex flex-col overflow-hidden rounded-[1.75rem] bg-pink-soft px-6 pt-7 sm:px-8 sm:pt-8 lg:row-span-2">
            <h3 className="h3">Belén mira tus números con vos</h3>
            <p className="mt-2 max-w-md text-[1.08rem] leading-relaxed">Es economista. Te ayuda a entenderlos y a decidir qué hacer.</p>
            <Link href="/planes?belen=1#guia" className={enlace}>
              Ver el plan con Belén
              {flecha}
            </Link>
            <DibujoBelen />
          </article>

          <article data-reveal className="grid gap-6 rounded-[1.75rem] bg-green-soft p-6 sm:grid-cols-2 sm:p-8">
            <div className="flex flex-col">
              <h3 className="text-[1.4rem] font-extrabold leading-tight tracking-tight">Soporte por WhatsApp</h3>
              <p className="mt-2 leading-relaxed">Te trabás con algo, nos escribís.</p>
              <a href={whatsappUrl("Hola, tengo una consulta sobre el Sistema MBK")} {...externo} className={`${enlace} text-green-strong sm:mt-auto`}>
                Escribinos
                {flecha}
              </a>
            </div>
            <DibujoSoporte />
          </article>

          <article data-reveal className="grid items-center gap-6 rounded-[1.75rem] bg-blue-soft p-6 sm:grid-cols-[1fr_1.1fr] sm:p-8">
            <div className="flex h-full flex-col">
              <h3 className="text-[1.4rem] font-extrabold leading-tight tracking-tight">Integraciones a pedido</h3>
              <p className="mt-2 leading-relaxed">¿Necesitás conectar algo? Lo evaluamos y te lo cotizamos.</p>
              <a href={whatsappUrl("Hola, quiero consultar por una integración con el Sistema MBK")} {...externo} className={`${enlace} text-blue-strong sm:mt-auto`}>
                Contanos qué usás
                {flecha}
              </a>
            </div>
            <DibujoConexion />
          </article>
        </div>
      </div>
    </section>
  );
}
