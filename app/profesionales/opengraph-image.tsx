import { OG_SIZE, renderOg } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Alianza de MBK para contadores y administradores";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    etiqueta: "Alianza para profesionales",
    antes: "Los números de tus clientes,",
    resaltado: "ordenados",
    despues: "",
    bajada: "Una alianza para contadores y administradores.",
  });
}
