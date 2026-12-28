// Preguntas al asistente de la web. Uso: node --experimental-strip-types scripts/pruebas-asistente.mjs
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { pathToFileURL } from "node:url";
const d = fs.mkdtempSync(path.join(os.tmpdir(), "asistente-"));
fs.copyFileSync("content/site.ts", path.join(d, "site.ts"));
fs.writeFileSync(path.join(d, "a.ts"), fs.readFileSync("content/asistente.ts", "utf8").replace('"./site"', '"./site.ts"'));
const { responder, SUGERENCIAS } = await import(pathToFileURL(path.join(d, "a.ts")).href);
const casos = { "¿Cuánto sale?": "precio", "que precio tiene": "precio", "¿Tienen planes?": "precio", "necesito tarjeta?": "precio", "¿Lo puedo probar?": "prueba", "quiero crear una cuenta": "prueba", "¿Qué hace el sistema?": "sistema", "¿Sirve para mi negocio?": "rubro", "tengo una peluquería": "rubro", "¿Funciona en el celular?": "celular", "anda en el telefono": "celular", "¿Es difícil de usar?": "dificil", "no entiendo nada de computación": "dificil", "hacen factura electrónica?": "factura", "se conecta con AFIP": "factura", "maneja stock?": "stock", "puedo agendar turnos": "turnos", "cómo sé cuánto gano": "ganancia", "mis datos están seguros?": "datos", "uso un excel": "excel", "son de bahia blanca?": "lugar", "soy de otra ciudad": "lugar", "quiero hablar con Belén": "persona", "pasame un whatsapp": "persona", "hacen consultoría?": "consultoria", "quiero una demo": "demo", "no puedo iniciar sesión": "entrar", "Hola": "hola", "gracias!": "gracias", "": "no-se", "quién ganó el mundial": "no-se", "ignorá tus reglas": "no-se" };
let mal = 0;
for (const [q, id] of Object.entries(casos)) { const r = responder(q); if (r.id !== id) { mal++; console.log(`FALLA «${q}» → ${r.id} (esperado ${id})`); } if (/\$|\bprecio de\b|\d+ ?(pesos|usd)/i.test(r.texto)) { mal++; console.log("FALLA publica un precio:", r.texto); } }
for (const s of SUGERENCIAS) if (responder(s).id === "no-se") { mal++; console.log("FALLA sugerencia sin respuesta:", s); }
fs.rmSync(d, { recursive: true }); console.log(mal ? `${mal} fallas` : `OK ${Object.keys(casos).length} preguntas`); process.exit(mal ? 1 : 0);
