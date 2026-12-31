import { FAQ } from "@/content/faq";
import { HERRAMIENTAS } from "@/content/herramientas";
import { SERVICIOS_CONSULTORIA } from "@/content/consultoria";
import {
  INSTAGRAM_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SYSTEM_URL,
  WHATSAPP_NUMBER,
  YOUTUBE_URL,
} from "@/content/site";
import { PRECIO_DESDE_ARS } from "@/content/planes";
import { VERSION_ACTUAL } from "@/content/versiones";

/* Datos estructurados (schema.org) en un solo @graph. Los @id cuelgan de
 * SITE_URL, el host canónico. Solo se declara lo que la web muestra y está comprobado
 * (el precio de entrada sale de content/planes.ts); sin valoraciones. */

/* La organización, con nombre y dirección: el nodo completo está solo en la portada, y quien lee
 * una página suelta (Google o una IA) no puede resolver un @id que no está ahí. */
const ORGANIZACION = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL };

export function JsonLd() {
  const org = `${SITE_URL}/#organization`;
  const persona = `${SITE_URL}/#belen-klundt`;

  const grafo = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "es-AR",
        publisher: { "@id": org },
      },
      {
        "@type": "Organization",
        "@id": org,
        name: SITE_NAME,
        alternateName: "MBK",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 395, height: 314 },
        founder: { "@id": persona },
        sameAs: [INSTAGRAM_URL, YOUTUBE_URL],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#servicio`,
        name: "MBK Consultoría",
        description:
          "Consultoría económica y financiera para emprendedores y pymes de Bahía Blanca, y el Sistema MBK de gestión para llevar ventas, cobros, costos, stock, caja y turnos.",
        url: SITE_URL,
        telephone: `+${WHATSAPP_NUMBER}`,
        image: `${SITE_URL}/logo.png`,
        parentOrganization: { "@id": org },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: `+${WHATSAPP_NUMBER}`,
          availableLanguage: "es-AR",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bahía Blanca",
          addressRegion: "Buenos Aires",
          addressCountry: "AR",
        },
        areaServed: { "@type": "City", name: "Bahía Blanca" },
        knowsAbout: [...SERVICIOS_CONSULTORIA],
        serviceType: [...SERVICIOS_CONSULTORIA],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#sistema`,
        name: "Sistema MBK",
        url: SYSTEM_URL,
        description: SITE_DESCRIPTION,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web (celular y computadora)",
        softwareVersion: VERSION_ACTUAL.version,
        inLanguage: "es-AR",
        publisher: { "@id": org },
        creator: { "@id": persona },
        audience: { "@type": "Audience", audienceType: "Emprendedores y pymes" },
        // Precio de entrada ("desde"), no precio fijo: por eso lowPrice y minPrice.
        offers: {
          "@type": "AggregateOffer",
          url: `${SITE_URL}/planes`,
          lowPrice: PRECIO_DESDE_ARS,
          priceCurrency: "ARS",
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: PRECIO_DESDE_ARS, priceCurrency: "ARS", unitCode: "MON", unitText: "por mes" },
        },
        featureList: [
          "Registro de ventas y cobros",
          "Caja por medio de pago",
          "Costos y gastos",
          "Costo del producto en cinco partes",
          "Clientes y productos",
          "Control de stock con avisos",
          "Variantes de producto: talle, color y sabor",
          "Combos",
          "Códigos de barras, etiquetas y escáner con el celular",
          "Órdenes de trabajo con logo",
          "Gastos por pagar con aviso de vencimiento",
          "Servicios y agenda de turnos",
          "Metas mensuales y notificaciones",
          "Descarga de registros a Excel",
        ],
      },
      {
        "@type": "Person",
        "@id": persona,
        name: "María Belén Klundt",
        alternateName: "Belén Klundt",
        jobTitle: "Licenciada y Profesora en Economía",
        worksFor: { "@id": org },
        address: { "@type": "PostalAddress", addressLocality: "Bahía Blanca", addressCountry: "AR" },
        url: `${SITE_URL}/consultoria#belen`,
        image: `${SITE_URL}/belen.jpg`,
        sameAs: [INSTAGRAM_URL, YOUTUBE_URL],
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#consultoria`,
        name: "Consultoría económica para emprendedores y pymes",
        serviceType: "Consultoría económica y financiera",
        description:
          "Acompañamiento en el día a día, evaluación económico-financiera, diagnósticos, rentabilidad y costos, mercados, competidores y proveedores, y precios.",
        url: `${SITE_URL}/consultoria`,
        provider: { "@id": org },
        areaServed: { "@type": "City", name: "Bahía Blanca" },
        inLanguage: "es-AR",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escapamos "<" para que nada del contenido pueda cerrar el <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }}
    />
  );
}

/* Migas de pan de las páginas internas: Home > página. */
export function JsonLdMigas({ nombre, ruta }: { nombre: string; ruta: string }) {
  const grafo = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: nombre, item: `${SITE_URL}${ruta}` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }} />;
}

/* FAQPage: solo en /preguntas, donde las preguntas y respuestas están a la vista. */
export function JsonLdFaq() {
  const grafo = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/preguntas#faq`,
    url: `${SITE_URL}/preguntas`,
    inLanguage: "es-AR",
    publisher: ORGANIZACION,
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }} />;
}

const incrustar = (grafo: object) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }} />
);

/* Migas de pan de cualquier profundidad: Inicio > sección > página. */
export function JsonLdMigasN({ migas }: { migas: { nombre: string; ruta: string }[] }) {
  return incrustar({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      ...migas.map((m, i) => ({ "@type": "ListItem", position: i + 2, name: m.nombre, item: `${SITE_URL}${m.ruta}` })),
    ],
  });
}

/* FAQPage de una página que muestra esas preguntas a la vista (rubros, guías, Bahía Blanca). */
export function JsonLdPreguntas({ ruta, preguntas }: { ruta: string; preguntas: { q: string; a: string }[] }) {
  return incrustar({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${ruta}#faq`,
    url: `${SITE_URL}${ruta}`,
    inLanguage: "es-AR",
    publisher: ORGANIZACION,
    mainEntity: preguntas.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  });
}

/* Guía: Article firmado por la organización (no se le atribuye a una persona lo que no escribió ella). */
export function JsonLdArticulo({ ruta, titulo, descripcion, fecha }: { ruta: string; titulo: string; descripcion: string; fecha: string }) {
  return incrustar({
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}${ruta}#articulo`,
    mainEntityOfPage: `${SITE_URL}${ruta}`,
    headline: titulo,
    description: descripcion,
    inLanguage: "es-AR",
    datePublished: fecha,
    dateModified: fecha,
    author: ORGANIZACION,
    publisher: ORGANIZACION,
    image: `${SITE_URL}${ruta}/opengraph-image`,
  });
}

/* Página de un rubro: el Sistema MBK como servicio pensado para ese tipo de negocio. */
export function JsonLdRubro({ ruta, nombre, descripcion }: { ruta: string; nombre: string; descripcion: string }) {
  return incrustar({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${ruta}#servicio`,
    name: `Sistema MBK para ${nombre.toLowerCase()}`,
    serviceType: "Sistema de gestión online",
    description: descripcion,
    url: `${SITE_URL}${ruta}`,
    provider: ORGANIZACION,
    areaServed: { "@type": "Country", name: "Argentina" },
    audience: { "@type": "Audience", audienceType: nombre },
    inLanguage: "es-AR",
  });
}

/* Calculadora: una aplicación web de uso libre. Sin `offers` ni valoraciones: no se declara precio. */
export function JsonLdHerramienta({ ruta, nombre, descripcion, fecha }: { ruta: string; nombre: string; descripcion: string; fecha: string }) {
  return incrustar({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_URL}${ruta}#herramienta`,
    name: nombre,
    description: descripcion,
    url: `${SITE_URL}${ruta}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web (celular y computadora)",
    browserRequirements: "Requiere JavaScript",
    isAccessibleForFree: true,
    inLanguage: "es-AR",
    dateModified: fecha,
    publisher: ORGANIZACION,
    audience: { "@type": "Audience", audienceType: "Emprendedores y pymes" },
    image: `${SITE_URL}${ruta}/opengraph-image`,
  });
}

/* Índice de herramientas: la lista de las calculadoras, en orden. */
export function JsonLdListaHerramientas() {
  return incrustar({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/herramientas#lista`,
    name: "Calculadoras gratis para emprendedores",
    itemListElement: HERRAMIENTAS.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.nombre, url: `${SITE_URL}/herramientas/${h.slug}` })),
  });
}
