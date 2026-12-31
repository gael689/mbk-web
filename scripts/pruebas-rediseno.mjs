// Guía de planes, panel vivo, desborde, teclado y accesibilidad en un navegador real.
// Uso: PLAYWRIGHT_DE=<carpeta con playwright> AXE=<ruta a axe.min.js> node scripts/pruebas-rediseno.mjs [url]
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
const { chromium } = createRequire(path.join(process.env.PLAYWRIGHT_DE ?? process.cwd(), "package.json"))("playwright");
const axe = process.env.AXE ? readFileSync(process.env.AXE, "utf8") : null;
const url = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const browser = await chromium.launch({ channel: process.env.CANAL ?? "msedge" });
let fallas = 0;
const ok = (n, bien, extra = "") => { if (!bien) fallas++; console.log(bien ? "  ok   " : "  FALLA", n, bien ? "" : extra); };
// No se espera "networkidle": las precargas de Next que salen de la caché quedan como pendientes para Playwright.
const cargar = async (p, u) => { await p.goto(u, { waitUntil: "load" }); await p.waitForTimeout(700); };
async function abrir(ruta, ancho = 390) {
  const ctx = await browser.newContext({ viewport: { width: ancho, height: ancho < 700 ? 800 : 850 }, hasTouch: ancho < 700 });
  await ctx.addCookies([{ name: "mbk_cookies", value: "m0t0", url }]);
  const page = await ctx.newPage();
  const errores = [];
  page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  page.on("pageerror", (e) => errores.push(String(e)));
  await cargar(page, url + ruta);
  return { ctx, page, errores };
}

if (!process.env.RUTAS) {
console.log("Guía de planes: los 8 caminos");
const { ctx, page } = await abrir("/planes");
const guia = page.locator("#guia");
for (const belen of [1, 0]) for (const varios of [1, 0]) for (const propio of [1, 0]) {
  await cargar(page, url + "/planes");
  await guia.getByRole("button", { name: belen ? "Sí, con Belén" : "No, me manejo por mi cuenta" }).click();
  await guia.getByRole("button", { name: varios ? "Más de uno" : "Uno, o vendo online" }).click();
  await guia.getByRole("button", { name: propio ? "Sí" : "No por ahora", exact: true }).click();
  const t = await guia.locator("h2").innerText();
  const href = await guia.locator("a.btn").getAttribute("href");
  const medida = varios || propio;
  const bien = medida ? t === "A medida" && href.startsWith("https://wa.me/") && decodeURIComponent(href).includes(belen ? "Con Belén" : "Por mi cuenta") : belen ? t === "Sistema + Belén" && href.includes("acomp=1") : t === "Sistema" && href.endsWith("/registro") && (await guia.innerText()).includes("$26.000");
  ok(`belén ${belen} · varios ${varios} · conexión ${propio} → ${t}`, bien, href);
}
await guia.getByRole("button", { name: /Un local u online/ }).click();
ok("tocar una respuesta la vuelve a preguntar", (await guia.locator("h2").innerText()).includes("locales"));
await ctx.close();

console.log("Teclado y llegada desde la portada");
{
  const t = await abrir("/planes");
  await t.page.locator("#guia button").first().focus();
  for (let i = 0; i < 3; i++) {
    await t.page.keyboard.press("Enter"); await t.page.waitForTimeout(300);
    ok(`respuesta ${i + 1}: el foco pasa al título`, await t.page.evaluate(() => document.activeElement?.id === "t-guia"));
    await t.page.keyboard.press("Tab");
  }
  await t.ctx.close();
  for (const [boton, resumen] of [["Sí, con Belén", "Con Belén"], ["No, me manejo por mi cuenta", "Por mi cuenta"]]) {
    const p = await abrir("/");
    await p.page.locator("#empezar").getByRole("link", { name: boton }).click();
    await p.page.waitForURL(/planes/); await p.page.waitForTimeout(2600);
    const y = await p.page.evaluate(() => document.querySelector("#guia").getBoundingClientRect().top);
    const txt = await p.page.locator("#guia").innerText();
    ok(`portada «${boton}» → segunda pregunta, a la vista`, txt.includes("2 de 3") && txt.includes(resumen) && y > -20 && y < 300, `${y} ${txt.slice(0, 80)}`);
    ok("sin errores", p.errores.length === 0, p.errores.join(" | "));
    await p.ctx.close();
  }
}
console.log("Panel vivo y pantallitas");
{
  const t = await abrir("/");
  const rubro = t.page.locator("[aria-controls=rubros-ejemplo]");
  await rubro.click();
  ok("el desplegable trae los catorce rubros", (await t.page.locator("#rubros-ejemplo button").count()) === 14 && !(await t.page.locator("#rubros-ejemplo").innerText()).includes("Tortas"));
  await t.page.keyboard.press("Escape");
  ok("Escape lo cierra", !(await t.page.locator("#rubros-ejemplo").isVisible()));
  await rubro.click(); await t.page.locator("#rubros-ejemplo").getByRole("button", { name: "Pastelería" }).click();
  ok("cambia el rubro y el enlace", (await t.page.locator("#inicio a[href='/rubros/pastelerias']").count()) === 1 && (await rubro.innerText()).includes("Pastelería"));
  await t.page.goto(url + "/rubros/pastelerias"); await t.page.waitForTimeout(700);
  await t.page.locator("#cq-precio").fill("10000"); await t.page.locator("#cq-costo").fill("4000"); await t.page.locator("#cq-cantidad").fill("10");
  ok("la cuenta del rubro: 10.000 - 4.000, por 10", /6\.000[^]*60\.000/.test(await t.page.locator("[data-prueba=cuanto-queda]").innerText()));
  await t.page.locator("#cq-costo").fill("12000");
  ok("la cuenta avisa si se pierde plata", (await t.page.locator("[data-prueba=cuanto-queda]").innerText()).includes("Perdés"));
  await t.page.goto(url + "/sistema#ordenes"); await t.page.waitForTimeout(2600);
  const c = await t.page.evaluate(() => { const r = document.querySelector("#ordenes").getBoundingClientRect(); return [r.left, r.right, r.top]; });
  ok("/sistema#ordenes deja la tarjeta a la vista en el celular", c[0] >= 0 && c[1] <= 390 && c[2] > 0 && c[2] < 500, c.join());
  await t.ctx.close();
}
}
console.log("Desborde, consola y accesibilidad");
// RUTAS=/a,/b prueba solo esas páginas (para correr varias tandas a la vez).
const RUTAS = process.env.RUTAS?.split(",") ?? ["/", "/planes", "/sistema", "/consultoria", "/rubros/pastelerias", "/preguntas", "/herramientas", "/bahia-blanca", "/rubros", ...["indumentaria-y-lenceria", "gastronomia", "estetica-y-belleza", "peluquerias-y-barberias", "comercios", "servicios-y-oficios", "veterinarias", "emprendimientos-artesanales", "gimnasios-y-estudios", "talleres-mecanicos", "kioscos-y-almacenes", "ferreterias", "regalerias-y-librerias"].map((s) => "/rubros/" + s)];
for (const ruta of RUTAS) for (const ancho of [360, 390, 768, 1366]) {
  const t = await abrir(ruta, ancho);
  const alto = await t.page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < alto + 2000; y += 500) { await t.page.evaluate((v) => window.scrollTo(0, v), y); await t.page.waitForTimeout(40); }
  await t.page.waitForTimeout(1500);
  const sobra = await t.page.evaluate(() => { document.body.style.overflowX = "visible"; const s = document.documentElement.scrollWidth - innerWidth; document.body.style.overflowX = ""; return s; });
  // Lo que se corta adentro de una sección con overflow-hidden no agranda la página: se mira aparte.
  const cortado = await t.page.evaluate(() => [...document.querySelectorAll("main a, main button, main h1, main h2, main h3, main p, main li")].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 1 && r.right > innerWidth + 1 && !e.closest("[aria-hidden=true], .marquee-mask, .overflow-x-auto, .sr-only");
  }).map((e) => e.innerText.slice(0, 30)));
  let violaciones = [];
  if (axe && (ancho === 390 || ancho === 1366)) {
    // Las animaciones se congelan en su final para medir el contraste de lo que se lee.
    await t.page.addStyleTag({ content: "*{animation:none!important;transition:none!important} main>section{content-visibility:visible!important}" });
    await t.page.evaluate(axe);
    violaciones = await t.page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] } })).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ") + " " + (n.any[0]?.message ?? "")).join(" ; ")}`));
  }
  ok(`${ruta} ${ancho}`, sobra <= 0 && !cortado.length && !t.errores.length && !violaciones.length, `desborde ${sobra} · cortado ${cortado.slice(0, 5).join(", ")} · ${t.errores.join("|")} · ${violaciones.join("\n        ")}`);
  await t.ctx.close();
}
await browser.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien");
process.exit(fallas ? 1 : 0);
