import Image from "next/image";
import Link from "next/link";
import { LOGIN_URL } from "@/content/site";
import { BotonPrueba } from "./BotonPrueba";
import { CabeceraFlotante } from "./CabeceraFlotante";
import { MenuMovil } from "./MenuMovil";
import { ContenidoMenuMovil, NavEnlaces } from "./NavEnlaces";

export function Header() {
  return (
    <CabeceraFlotante>
      <Link href="/" className="flex shrink-0 items-center" aria-label="MBK Consultoría, ir al inicio">
        <Image src="/logo.png" alt="MBK Consultoría" width={395} height={314} priority className="h-[3.75rem] w-auto lg:h-[4.75rem]" />
      </Link>

      <NavEnlaces />

      <div className="flex items-center gap-2">
        <a href={LOGIN_URL} data-track="clic_iniciar_sesion" className="btn btn-line btn-sm">
          Iniciar sesión
        </a>
        <BotonPrueba clase="btn btn-pink btn-sm hidden md:inline-flex" corto flecha={false} />
        <MenuMovil>
          <ContenidoMenuMovil />
        </MenuMovil>
      </div>
    </CabeceraFlotante>
  );
}
