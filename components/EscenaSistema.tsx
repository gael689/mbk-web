import Image from "next/image";
import { PanelVivo } from "./PanelVivo";

/* La escena del hero: el panel vivo y, desde tablet, al lado, la pantalla real donde se carga la venta
 * (captura del negocio de ejemplo "Estilo Sur", con datos ficticios; se regenera con el script de capturas,
 * ver README). En el celular va el panel solo: dos pantallas ahí no se leen. */
export function EscenaSistema() {
  return (
    <div className="luces relative isolate overflow-hidden rounded-[1.75rem] border border-white shadow-[var(--shadow-lift)] md:rounded-[2rem]">
      <PanelVivo>
        <div className="hidden w-[31%] shrink-0 self-end md:block">
          <div className="-mb-24 overflow-hidden rounded-[1.6rem] border-[5px] border-white shadow-[var(--shadow-soft)] bg-white">
            <Image
              src="/capturas/web/celular.webp"
              alt="Cargar una venta desde el celular en el Sistema MBK (datos de ejemplo)"
              width={585}
              height={1266}
              sizes="(min-width: 1024px) 180px, (min-width: 768px) 220px, 1px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </PanelVivo>
    </div>
  );
}
