import { OG_SIZE, renderOg } from "@/lib/og";
import { PLANES, pesos } from "@/content/planes";

export const runtime = "nodejs";
export const alt = "Planes del sistema MBK";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    etiqueta: "Planes",
    antes: "Un precio",
    resaltado: "claro",
    despues: ", todo incluido",
    bajada: `Desde ${pesos(PLANES[0].mensual)} por mes. 14 días de prueba.`,
  });
}
