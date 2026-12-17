import { escapeHtml, formatBRL, writeOut } from "../utils/html-helpers.mjs";

export function renderJsonLd(schemas) {
  return schemas
    .map(
      (schema) =>
        `  <script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n  </script>`
    )
    .join("\n");
}

export function getOrganizationSchema(siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/src/assets/images/logo-ellos-pratas.webp`,
    slogan: siteConfig.slogan,
    description:
      "Joalheria especializada em joias em prata 925, colares, pulseiras, brincos, anéis e alianças personalizadas. De São Paulo para todo o Brasil.",
    sameAs: [siteConfig.channels.instagramUrl, siteConfig.channels.whatsappCatalogUrl],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: "Portuguese",
      url: siteConfig.channels.whatsappCatalogUrl
    }
  };
}

export function getStoreSchemas(siteConfig) {
  return siteConfig.stores.map((store) => {
    const address = {
      "@type": "PostalAddress",
      streetAddress: `${store.streetAddress}${store.reference ? ` (${store.reference})` : ""}`,
      addressLocality: store.neighborhood ? `${store.neighborhood}, ${store.city}` : store.city,
      addressRegion: store.state,
      addressCountry: store.country
    };
    if (store.postalCode) address.postalCode = store.postalCode;

    const schema = {
      "@context": "https://schema.org",
      "@type": "JewelryStore",
      name: `${store.name} (${store.reference})`,
      image: `${siteConfig.siteUrl}/src/assets/images/logo-ellos-pratas.webp`,
      url: `${siteConfig.siteUrl}/public/pages/lojas.html#${store.id}`,
      hasMap: store.mapsUrl,
      sameAs: [siteConfig.channels.instagramUrl, siteConfig.channels.whatsappCatalogUrl],
      address
    };
    if (store.openingHoursSpecification?.length) {
      schema.openingHoursSpecification = store.openingHoursSpecification;
    }
    return schema;
  });
}

export function getBreadcrumbSchema(siteConfig, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${siteConfig.siteUrl}${item.path}`
    }))
  };
}

export function buildPublicSeoFiles({ siteConfig, categories, products }) {
  const { siteUrl, lastModified, channels, stores } = siteConfig;

  const robotsTxt = `# Ellos Pratas — Configuração de rastreamento (robots.txt)
# Permite rastreamento completo das páginas públicas, CSS, JS e imagens para renderização.

User-agent: *
Allow: /
Disallow: /public/pages/produto.html

# Descoberta de conteúdo para pesquisa em IA (OpenAI Search)
User-agent: OAI-SearchBot
Allow: /

# Nota: GPTBot (rastreamento para treinamento) não é bloqueado automaticamente.
# A decisão sobre treinamento deve ser revisada separadamente pela administração do domínio.

Sitemap: ${siteUrl}/public/sitemap.xml
`;
  writeOut("public/robots.txt", robotsTxt);

  const urls = [
    { loc: `${siteUrl}/`, priority: "1.0", changefreq: "weekly" },
    { loc: `${siteUrl}/public/pages/catalogo.html`, priority: "0.9", changefreq: "weekly" },
    ...categories.map((c) => ({
      loc: `${siteUrl}/public/${c.slug}/`,
      priority: "0.85",
      changefreq: "weekly"
    })),
    ...products.map((p) => ({
      loc: `${siteUrl}/public/produto/${p.slug}/`,
      priority: "0.8",
      changefreq: "weekly"
    })),
    { loc: `${siteUrl}/public/pages/lojas.html`, priority: "0.8", changefreq: "monthly" },
    { loc: `${siteUrl}/public/pages/contato.html`, priority: "0.7", changefreq: "monthly" },
    { loc: `${siteUrl}/public/pages/trocas-e-devolucoes.html`, priority: "0.5", changefreq: "monthly" },
    { loc: `${siteUrl}/public/pages/politica-de-privacidade.html`, priority: "0.4", changefreq: "yearly" },
    { loc: `${siteUrl}/public/pages/termos-de-uso.html`, priority: "0.4", changefreq: "yearly" }
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  writeOut("public/sitemap.xml", sitemapXml);

  const llmsTxt = `# ${siteConfig.brandName}

> ${siteConfig.slogan} ${siteConfig.positioning}

## Sobre a marca
A Ellos Pratas é uma joalheria especializada na comercialização de joias em prata 925 e alianças personalizadas, com duas lojas físicas em São Paulo (SP) e envio para todo o Brasil.

## Segmento de atuação
Joalheria em prata 925 — peças femininas, masculinas, presentes, compromisso e casamento.

## Categorias de produtos
${categories.map((c) => `- [${c.name}](${siteUrl}/public/${c.slug}/): ${c.editorialIntro}`).join("\n")}

## Produtos em destaque
${products
  .map(
    (p) =>
      `- [${p.name}](${siteUrl}/public/produto/${p.slug}/) — ${p.price !== null && p.price !== undefined ? formatBRL(p.price) : "Sob consulta"} (${p.categoryLabel}, Prata 925): ${p.shortDescription}`
  )
  .join("\n")}

## Localização e lojas físicas (São Paulo — SP)
${stores
  .map(
    (s) =>
      `- **${s.shortLabel}**: ${s.streetAddress}${s.neighborhood ? ` — ${s.neighborhood}` : ""}, ${s.city} - ${s.state}${s.postalCode ? `, CEP ${s.postalCode}` : ""} (${s.reference})${s.hours ? ` · Horário: ${s.hours}` : ""} · [Google Maps](${s.mapsUrl})`
  )
  .join("\n")}

## Canais oficiais
- Site: ${siteUrl}
- Instagram: ${channels.instagramUrl} (${channels.instagramHandle})
- WhatsApp / Catálogo: ${channels.whatsappCatalogUrl}

## Páginas principais
- [Página inicial](${siteUrl}/)
- [Catálogo — Todas as joias](${siteUrl}/public/pages/catalogo.html)
- [Nossas Lojas](${siteUrl}/public/pages/lojas.html)
- [Contato e Atendimento](${siteUrl}/public/pages/contato.html)
- [Entrega, Trocas e Devoluções](${siteUrl}/public/pages/trocas-e-devolucoes.html)
- [Política de Privacidade (LGPD)](${siteUrl}/public/pages/politica-de-privacidade.html)
- [Termos de Uso](${siteUrl}/public/pages/termos-de-uso.html)
`;
  writeOut("public/llms.txt", llmsTxt);

  const manifest = {
    name: "Ellos Pratas — Joias em Prata 925",
    short_name: "Ellos Pratas",
    description: `${siteConfig.slogan} ${siteConfig.positioning}`,
    lang: "pt-BR",
    start_url: "/index.html",
    display: "standalone",
    background_color: "#F8F6F4",
    theme_color: "#11100F",
    icons: [
      { src: "../src/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "../src/assets/icons/icon-512.png", sizes: "512x512", type: "image/png" }
    ]
  };
  writeOut("public/site.webmanifest", JSON.stringify(manifest, null, 2) + "\n");

  const merchantXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Ellos Pratas — Catálogo de Joias em Prata 925</title>
    <link>${siteUrl}</link>
    <description>Joias em prata 925, colares, pulseiras, brincos, anéis e alianças personalizadas. De São Paulo para todo o Brasil.</description>
${products
  .filter((p) => p.price !== null && p.price !== undefined)
  .map(
    (p) => `    <item>
      <g:id>${p.id}</g:id>
      <g:title>${escapeHtml(p.name)} em Prata 925 — Ellos Pratas</g:title>
      <g:description>${escapeHtml(p.description)}</g:description>
      <g:link>${p.mercadoLivreUrl || `${siteUrl}/public/produto/${p.slug}/`}</g:link>
      <g:image_link>${siteUrl}/${p.image}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>${p.availability === "MadeToOrder" ? "preorder" : "in_stock"}</g:availability>
      <g:price>${Number(p.price).toFixed(2)} BRL</g:price>
      <g:brand>Ellos Pratas</g:brand>
      <g:material>Prata 925</g:material>
      <g:product_type>Joias &gt; ${escapeHtml(p.categoryLabel)}</g:product_type>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`;
  writeOut("public/google-merchant-feed.xml", merchantXml);
}
