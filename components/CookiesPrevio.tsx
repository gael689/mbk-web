/* Lo que tiene que pasar con el aviso de cookies ANTES de que cargue React. El aviso viene en el
 * HTML (así no es lo último en pintarse en el celular) y este script, en línea y justo antes de él:
 *  1. lo oculta si la persona ya eligió (la cookie `mbk_cookies` existe), sin parpadeo;
 *  2. si tocan un botón antes de que React esté listo, anota cuál. Nada más: el permiso lo guarda
 *     Cookies.tsx al cargar, con el mismo código de siempre. Hasta entonces no se carga nada de terceros.
 * Sin JavaScript el aviso no se muestra (tampoco hay nada que permitir). */
const PREVIO = `(function(){var d=document,h=d.documentElement;try{if(/(?:^|;\\s*)mbk_cookies=/.test(d.cookie)){h.setAttribute("data-cookies","elegidas");return}}catch(e){}
d.addEventListener("click",function f(e){if(window.__mbkCookiesListo){d.removeEventListener("click",f,true);return}
var b=e.target&&e.target.closest&&e.target.closest("[data-elige]");if(!b)return;window.__mbkCookiesToque=b.getAttribute("data-elige");
if(window.__mbkCookiesToque!=="elegir")h.setAttribute("data-cookies","elegidas")},true)})()`;

export function CookiesPrevio() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PREVIO }} />
      <noscript dangerouslySetInnerHTML={{ __html: "<style>[data-aviso]{display:none}</style>" }} />
    </>
  );
}
