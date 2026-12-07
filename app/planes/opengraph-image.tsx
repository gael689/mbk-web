import { OG_SIZE, renderOg } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Planes del sistema MBK";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    etiqueta: "Planes",
    antes: "Dos formas de usar el",
    resaltado: "Sistema MBK",
    despues: "",
    bajada: "Solo el sistema, o con el acompañamiento de nuestro equipo.",
  });
}
