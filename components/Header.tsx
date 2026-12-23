import Image from "next/image";
import Link from "next/link";
import { LOGIN_URL, SIGNUP_URL } from "@/content/site";
import { User } from "@/content/iconos";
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
        {/* En el celular no entran los dos textos: quien ya es clienta entra por el ícono (y por el menú). */}
        <a href={LOGIN_URL} data-track="clic_iniciar_sesion" aria-label="Iniciar sesión" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink bg-white max-[359px]:hidden sm:hidden">
          <User className="h-5 w-5" aria-hidden="true" />
        </a>
        <a href={LOGIN_URL} data-track="clic_iniciar_sesion" className="btn btn-line btn-sm hidden sm:inline-flex">
          Iniciar sesión
        </a>
        <a href={SIGNUP_URL} className="btn btn-pink btn-sm whitespace-nowrap max-sm:!px-4">
          Probá gratis
        </a>
        <MenuMovil>
          <ContenidoMenuMovil />
        </MenuMovil>
      </div>
    </CabeceraFlotante>
  );
}
