import { ArrowRight } from "@/content/iconos";
import { SIGNUP_URL, TRIAL_DAYS } from "@/content/site";

/* El botón principal de toda la web: la prueba gratis (alta propia en el sistema).
 * Decisión de Gael (14/12/2026): un solo botón principal; la demo y WhatsApp quedan como segunda opción.
 * `clase` trae el color del botón según el fondo donde va (por defecto, rosa). */
export function BotonPrueba({ clase = "btn btn-pink", corto = false, flecha = true }: { clase?: string; corto?: boolean; flecha?: boolean }) {
  return (
    <a href={SIGNUP_URL} className={clase} data-track="clic_prueba_gratis">
      {corto ? "Probá gratis" : `Probá gratis ${TRIAL_DAYS} días`}
      {flecha ? <ArrowRight className="h-5 w-5" aria-hidden="true" /> : null}
    </a>
  );
}
