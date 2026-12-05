import type { Metadata } from "next";
import { readContent } from "@/lib/content";
import { CURSO_SLUGS, MIAMI_SERVICE_SLUGS, SITE } from "@/lib/site";

export const AI_CRAWLER_USER_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
] as const;

/** Canonical origin without trailing slash. */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://bellascejas.com";
  return raw.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (path.startsWith("http")) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

const DEFAULT_OG_IMAGE = "/images/hero-microblading.jpg";

export const defaultOpenGraph = {
  type: "website" as const,
  locale: "es_ES",
  alternateLocale: ["es_CL", "en_US"],
  siteName: SITE.name,
  images: [
    {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: `${SITE.name} — microblading y realce facial`,
    },
  ],
};

export const defaultTwitter = {
  card: "summary_large_image" as const,
  title: `${SITE.name} — Realce facial y micropigmentación`,
  description: SITE.tagline,
  images: [DEFAULT_OG_IMAGE],
};

/** Shared root metadata (metadataBase resolves relative OG/Twitter image URLs). */
export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${SITE.name} — Realce facial y micropigmentación`,
      template: `%s · ${SITE.name}`,
    },
    description: SITE.tagline,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      ...defaultOpenGraph,
      url: siteUrl,
      title: `${SITE.name} — Realce facial y micropigmentación`,
      description: SITE.tagline,
    },
    twitter: {
      ...defaultTwitter,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export function marketingPathsForSitemap(): string[] {
  const staticPaths = [
    "/",
    "/reservar",
    "/productos",
    "/gift-card",
    "/faq",
    "/contacto",
    "/servicios/miami",
    "/servicios/miami/precios",
    "/servicios/santiago",
    "/clientes/comentarios-instagram",
    "/clientes/resultados",
    "/clientes/resenas-google",
  ];
  const miami = MIAMI_SERVICE_SLUGS.map((s) => `/servicios/miami/${s}`);
  const cursos = CURSO_SLUGS.map((s) => `/cursos/${s}`);
  return [...staticPaths, ...miami, ...cursos];
}

export function buildLlmsTxt(): string {
  const base = getSiteUrl();
  const lines = [
    `# ${SITE.legalName}`,
    `> ${SITE.tagline}`,
    "",
    "## Resumen",
    `${SITE.name} (${SITE.legalName}) ofrece microblading, micropigmentación pelo a pelo, diseño de cejas, pestañas, faciales y depilación en Miami (Florida, EE. UU.) y Santiago (Chile). La academia imparte cursos profesionales de microblading, extensiones de pestañas y brow lamination.`,
    "",
    "## Ubicaciones",
    `- **Miami:** ${SITE.miami.address}, ${SITE.miami.suites}. Reservas en línea: ${base}/reservar`,
    `- **Santiago:** ${SITE.santiago.address}. Consultas y reservas por WhatsApp.`,
    "",
    "## Páginas clave",
    `- [Inicio](${base}/)`,
    `- [Reservar cita Miami](${base}/reservar)`,
    `- [Servicios Miami](${base}/servicios/miami)`,
    `- [Precios Miami](${base}/servicios/miami/precios)`,
    `- [Servicios Santiago](${base}/servicios/santiago)`,
    `- [Cursos / Academy](${base}/cursos/microblading)`,
    `- [Preguntas frecuentes](${base}/faq)`,
    `- [Contacto](${base}/contacto)`,
    `- [Gift Card](${base}/gift-card)`,
    "",
    "## Idiomas",
    "- Español (principal)",
    "",
    "## Contacto",
    `- Correo: ${SITE.email}`,
    `- Teléfono Miami: ${SITE.phoneDisplay}`,
    `- WhatsApp: ${SITE.whatsappUrl}`,
    `- Instagram: ${SITE.instagram}`,
    "",
    `Sitemap: ${base}/sitemap.xml`,
  ];
  return lines.join("\n");
}

type JsonLdObject = Record<string, unknown>;

export function buildSiteJsonLd(): JsonLdObject {
  const siteUrl = getSiteUrl();
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const miamiId = `${siteUrl}/#location-miami`;
  const santiagoId = `${siteUrl}/#location-santiago`;
  const academyId = `${siteUrl}/#academy`;

  const sameAs = [
    SITE.instagram,
    SITE.facebookBrand,
    SITE.facebookYulexi,
    SITE.tiktok,
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE.name,
        legalName: SITE.legalName,
        url: siteUrl,
        email: SITE.email,
        telephone: SITE.phoneDisplay,
        sameAs,
        logo: absoluteUrl("/images/hero-microblading.jpg"),
        description: SITE.tagline,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: SITE.name,
        description: SITE.tagline,
        inLanguage: "es",
        publisher: { "@id": orgId },
      },
      {
        "@type": "BeautySalon",
        "@id": miamiId,
        name: `${SITE.name} — Miami`,
        parentOrganization: { "@id": orgId },
        url: `${siteUrl}/servicios/miami`,
        telephone: SITE.phoneDisplay,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${SITE.miami.address}, ${SITE.miami.suites}`,
          addressLocality: "Miami",
          addressRegion: "FL",
          postalCode: "33172",
          addressCountry: "US",
        },
        hasMap: SITE.miami.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "18:00",
          },
        ],
      },
      {
        "@type": "BeautySalon",
        "@id": santiagoId,
        name: `${SITE.name} — Santiago`,
        parentOrganization: { "@id": orgId },
        url: `${siteUrl}/servicios/santiago`,
        telephone: SITE.santiago.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.santiago.address,
          addressLocality: "Santiago",
          addressCountry: "CL",
        },
      },
      {
        "@type": "EducationalOrganization",
        "@id": academyId,
        name: SITE.legalName,
        alternateName: `${SITE.name} Academy`,
        url: siteUrl,
        parentOrganization: { "@id": orgId },
        description:
          "Formación profesional en microblading Phibrows, extensiones de pestañas y diseño de cejas con brow lamination.",
        areaServed: ["Miami", "Santiago", "Chile", "United States"],
      },
    ],
  };
}

export type FaqItem = { question: string; answer: string };

/** Extract ### FAQ pairs from preguntas-frecuentes markdown (no invented Q&A). */
export function parseFaqFromMarkdown(markdown: string): FaqItem[] {
  const items: FaqItem[] = [];
  const blocks = markdown.split(/^### /m).slice(1);
  for (const block of blocks) {
    const nl = block.indexOf("\n");
    if (nl === -1) continue;
    const question = block.slice(0, nl).trim();
    const answer = block
      .slice(nl + 1)
      .split(/^#{2,3} /m)[0]
      .trim()
      .replace(/\n+/g, " ");
    if (question && answer) items.push({ question, answer });
  }
  return items;
}

export function buildFaqPageJsonLd(items: FaqItem[]): JsonLdObject | null {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function loadFaqJsonLd(): JsonLdObject | null {
  const doc = readContent("preguntas-frecuentes.md");
  return buildFaqPageJsonLd(parseFaqFromMarkdown(doc.body));
}