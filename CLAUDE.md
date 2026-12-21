@AGENTS.md

## Proyecto: mbk-web

Web pública de MBK (www.mbk.com.ar), cliente de Gael. **Todo el detalle está en `README.md`**: variables de entorno, TODO de Belén, deploy y verificación. Reglas duras:

- **Sin precios publicados.** `/planes` existe sin precios (07/12/2026, pedido de Gael): dos tarjetas con lo que incluye cada forma de uso y "te armamos una propuesta". Los números propuestos están en `../mbk/estrategia-precios-dic-2026.md` y no se publican hasta que Gael y Belén los confirmen. En `/planes` no se prometen descuentos, usuarios de empleado ni acceso para contadores (no existen todavía). La **prueba gratis de 14 días sí existe** desde la v1.16 del sistema: los botones van a `SIGNUP_URL` (`content/site.ts`, mbksistema.com.ar/registro). Nada inventado (testimonios, números, clientes). El único crédito a Gael es "Desarrollado por Gael González" en el footer.
- **`/profesionales`** (21/12/2026): alianza con contadores y administradores, sin precios ni comisiones. El acceso profesional va como «En preparación» mientras `ACCESO_LISTO` sea false en `content/profesionales.ts`; pasarlo a true recién con la 1.21 del sistema en línea.
- El WhatsApp de Belén (+54 9 2954 36-2919) es **público** y vive en `content/site.ts` (`NEXT_PUBLIC_WHATSAPP_NUMBER` lo pisa); el de la propuesta es de Gael y no se usa.
- Un solo dominio canónico: `SITE_URL` en `content/site.ts`, **`https://www.mbk.com.ar`** (decidido 06/10/2026; el dominio raíz redirige 308). El host que sirve, no el que redirige.
- Formulario y medición van al Supabase del sistema (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, solo servidor). La web no lee esas tablas: solo llama a `submit_web_lead` y `track_web_event`.
- Cookies: nada de terceros (medición, YouTube, Instagram) se carga sin el permiso de `lib/consentimiento.ts`. Un servicio nuevo de terceros entra detrás de ese permiso y se anota en `/cookies`.
- `app/favicon.ico` en la raíz de `app/`, nunca en un grupo de rutas.
- Todo el contenido vive en `content/`. Lo que incluye el sistema sale de `content/modulos.ts`; factura electrónica está apagada en el sistema y va como "Próximamente".
- **Poco texto.** Decisión de Gael (05/11/2026): si la web explica todo, la gente no pregunta. Lo nuevo entra por los ojos (pantallitas animadas, tildes cortos) y empuja a pedir la demo. Antes de sumar una página o un párrafo, preguntarse si no alcanza con un tilde o una animación. Plan: `planes/plan-menu-tildes-v1.10.md`.
- Animaciones: CSS puro (`globals.css`) y **forzadas: se ven siempre**, también con "reducir movimiento" en el sistema. Decisión de Gael (05/11/2026), no volver a respetarlo sin que lo pida.
