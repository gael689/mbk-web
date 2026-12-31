// Comprueba el aviso de cookies y la medición en un navegador real. No toca la base: correrlo contra un
// servidor local sin SUPABASE_URL. Uso: PLAYWRIGHT_DE=<carpeta con playwright> node scripts/pruebas-cookies.mjs [url]
import { createRequire } from "node:module";
import path from "node:path";
const { chromium } = createRequire(path.join(process.env.PLAYWRIGHT_DE ?? process.cwd(), "package.json"))("playwright");
const url = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
if (!/localhost|127\.0\.0\.1/.test(url)) throw new Error("Solo contra un servidor local.");
const browser = await chromium.launch({ channel: process.env.CANAL ?? "msedge" });
let fallas = 0;
const ok = (nombre, bien, extra = "") => { if (!bien) fallas++; console.log(bien ? "  ok   " : "  FALLA", nombre, extra); };

async function abrir({ cookie, demoraJs = 0, js = true, sinBundles = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: js });
  if (cookie) await ctx.addCookies([{ name: "mbk_cookies", value: cookie, url }]);
  const page = await ctx.newPage();
  const r = { ctx, page, medir: [], ajenos: new Set(), errores: [] };
  page.on("request", (q) => {
    const u = new URL(q.url());
    if (u.pathname === "/api/medir") r.medir.push(q.method() + (q.postData() ? ":" + JSON.parse(q.postData()).evento : ""));
    if (u.origin !== new URL(url).origin && u.protocol.startsWith("http")) r.ajenos.add(u.hostname);
  });
  page.on("console", (m) => m.type() === "error" && r.errores.push(m.text()));
  page.on("pageerror", (e) => r.errores.push(String(e)));
  if (sinBundles) await page.route("**/_next/static/**/*.js", (x) => x.abort());
  if (demoraJs) await page.route("**/_next/static/**/*.js", async (x) => { await new Promise((s) => setTimeout(s, demoraJs)); await x.continue(); });
  r.eleccion = async () => (await ctx.cookies()).find((c) => c.name === "mbk_cookies")?.value ?? null;
  r.aviso = page.locator("[data-aviso]");
  return r;
}
const espera = (p, ms = 700) => p.waitForTimeout(ms);

console.log("Persona nueva");
{
  const t = await abrir();
  const html = await (await t.ctx.request.get(url + "/")).text();
  ok("el aviso viene en el HTML", html.includes('data-aviso="inicial"'));
  await t.page.goto(url + "/"); await espera(t.page);
  ok("se ve", await t.aviso.isVisible());
  const alto = await t.page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < alto; y += 600) { await t.page.evaluate((v) => window.scrollTo(0, v), y); await espera(t.page, 60); }
  ok("sin elegir no se mide", t.medir.length === 0, t.medir.join());
  ok("sin elegir no hay cookies", (await t.ctx.cookies()).length === 0);
  ok("sin elegir no hay reproductores de terceros", (await t.page.locator("iframe").count()) === 0 && ![...t.ajenos].some((h) => /youtube|instagram|google/.test(h)), [...t.ajenos].join());
  await t.page.getByRole("button", { name: "Aceptar", exact: true }).click(); await espera(t.page);
  ok("aceptar guarda m1t1, cierra y cuenta la visita", (await t.eleccion()) === "m1t1" && (await t.aviso.count()) === 0 && t.medir.join() === "POST:page_view", t.medir.join());
  ok("sin errores de consola", t.errores.length === 0, t.errores.join(" | "));
  await t.ctx.close();
}
console.log("Rechazar");
{
  const t = await abrir(); await t.page.goto(url + "/planes"); await espera(t.page);
  await t.page.getByRole("button", { name: "Rechazar" }).click(); await espera(t.page);
  ok("guarda m0t0 y cierra", (await t.eleccion()) === "m0t0" && (await t.aviso.count()) === 0);
  await t.page.reload(); await espera(t.page);
  ok("no vuelve a aparecer y no mide", (await t.aviso.count()) === 0 && !t.medir.some((m) => m.startsWith("POST")), t.medir.join());
  await t.ctx.close();
}
console.log("Ya eligió");
{
  const t = await abrir({ cookie: "m0t0", sinBundles: true });
  await t.page.goto(url + "/"); await espera(t.page, 300);
  ok("no se ve ni un instante (sin React cargado)", (await t.aviso.count()) === 1 && !(await t.aviso.isVisible()));
  await t.ctx.close();
  const u = await abrir({ cookie: "m0t0" });
  await u.page.goto(url + "/"); await espera(u.page);
  await u.page.getByRole("button", { name: "Configurar cookies" }).first().click(); await espera(u.page, 300);
  ok("«Configurar cookies» lo reabre", await u.aviso.isVisible());
  await u.page.getByLabel(/Medición de visitas/).check();
  await u.page.getByRole("button", { name: "Guardar mi elección" }).click(); await espera(u.page);
  ok("elección parcial m1t0", (await u.eleccion()) === "m1t0" && u.medir.includes("POST:page_view"));
  ok("sin errores de consola", u.errores.length === 0, u.errores.join(" | "));
  await u.ctx.close();
}
console.log("Toca antes de que cargue React (JS demorado 2,5 s)");
for (const [boton, espero] of [["Aceptar", "m1t1"], ["Rechazar", "m0t0"], ["Elegir", null]]) {
  const t = await abrir({ demoraJs: 2500 });
  await t.page.goto(url + "/", { waitUntil: "commit" });
  await t.aviso.waitFor({ state: "visible" });
  await t.page.getByRole("button", { name: boton, exact: true }).click(); await espera(t.page, 150);
  const antes = [await t.eleccion(), t.medir.length, await t.aviso.isVisible()];
  await t.page.waitForFunction(() => window.__mbkCookiesListo, null, { timeout: 15000 }); await espera(t.page);
  if (espero) ok(`${boton}: se oculta al toque, sin medir; después guarda ${espero}`, antes[0] === null && antes[1] === 0 && !antes[2] && (await t.eleccion()) === espero && (await t.aviso.count()) === 0, JSON.stringify(antes));
  else ok("Elegir: al cargar abre las opciones", (await t.eleccion()) === null && (await t.page.getByRole("button", { name: "Guardar mi elección" }).isVisible()));
  await t.ctx.close();
}
console.log("Equipo");
{
  const t = await abrir({ cookie: "m1t1" });
  await t.page.goto(url + "/?equipo=1"); await espera(t.page);
  await t.page.goto(url + "/planes"); await espera(t.page);
  ok("con la marca no se cuenta nada", t.medir.length === 0, t.medir.join());
  await t.page.goto(url + "/?equipo=0"); await espera(t.page);
  ok("?equipo=0 vuelve a contar", t.medir.join() === "POST:page_view", t.medir.join());
  await t.ctx.close();
}
console.log("Sin JavaScript");
{
  const t = await abrir({ js: false }); await t.page.goto(url + "/");
  ok("el aviso no se muestra", !(await t.aviso.isVisible()));
  await t.ctx.close();
}
await browser.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien");
process.exit(fallas ? 1 : 0);
