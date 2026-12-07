import Link from "next/link";
import { SIGNUP_URL, TRIAL_DAYS } from "@/content/site";
import { ArrowRight } from "@/content/iconos";
import { Manchas } from "./Decoracion";
import { EscenaSistema } from "./EscenaSistema";
import { MODULOS_HERO } from "@/content/modulos";
import { Metricas } from "./Metricas";
import { FilaModulos } from "./Piezas";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden pb-12 pt-8 md:pb-16 md:pt-14">
      <Manchas />
      {/* En el celular primero se ve el sistema y el botón; el párrafo queda abajo. En escritorio, en dos columnas. */}
      <div className="wrap grid items-center lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="contents lg:block">
          <span className="tag rise order-1 justify-self-start">Sistema MBK</span>
          <h1 className="display h1 rise order-1 mt-5" style={{ ["--d" as string]: "0.08s" }}>
            ¿Vendés todos los días y no sabés <span className="hl">cuánto ganás</span>?
          </h1>
          <p className="rise order-1 mt-4 max-w-xl text-[1.3rem] lg:mt-6 font-medium leading-snug sm:text-[1.5rem]" style={{ ["--d" as string]: "0.16s" }}>
            Mirá cómo saberlo en el <span className="font-extrabold text-pink-strong">Sistema MBK</span>.
          </p>
          <p className="lead rise order-5 mt-5 max-w-xl lg:mt-4" style={{ ["--d" as string]: "0.22s" }}>
            El Sistema MBK es un sistema de gestión online para emprendedores y pymes: ventas, cobros, costos, stock, caja, clientes y turnos en un solo
            lugar, desde el celular. Lo creó Belén Klundt, economista de Bahía Blanca.
          </p>
          <div className="rise order-3 mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8" style={{ ["--d" as string]: "0.3s" }}>
            <a href={SIGNUP_URL} className="btn btn-pink" data-track="clic_prueba_gratis">
              Probá gratis {TRIAL_DAYS} días
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <Link href="/?demo=1#probar" className="btn btn-line">
              Solicitar demo
            </Link>
          </div>
          <p className="rise order-4 mt-4 font-semibold text-ink/80" style={{ ["--d" as string]: "0.38s" }}>
            Creás tu cuenta en un minuto, sin tarjeta, y te guiamos paso a paso.
          </p>
        </div>

        <div className="rise order-2 mt-6 lg:mt-0" style={{ ["--d" as string]: "0.2s" }}>
          <div className="lg:w-[120%]">
            <EscenaSistema />
          </div>
        </div>
      </div>

      <div className="wrap mt-10 md:mt-14">
        <FilaModulos size={64} modulos={MODULOS_HERO} className="mx-auto max-w-[58rem]" />
      </div>

      <div className="wrap mt-10 md:mt-12">
        <Metricas />
      </div>
    </section>
  );
}
