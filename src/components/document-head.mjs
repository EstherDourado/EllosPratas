import { escapeHtml } from "../utils/html-helpers.mjs";
import { renderJsonLd } from "../services/seo-schemas.mjs";

export function renderDocumentHead({
  siteConfig,
  title,
  description,
  canonicalPath,
  root = "./",
  ogType = "website",
  ogImage = "src/assets/images/og-ellos-pratas.jpg",
  noindex = false,
  preloadHero = false,
  schemas = []
}) {
  const canonicalUrl = `${siteConfig.siteUrl}${canonicalPath}`;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `${siteConfig.siteUrl}/${ogImage}`;

  return `<!DOCTYPE html>
<html lang="pt-BR" data-root="${root}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="theme-color" content="#11100F">

  <!-- Open Graph -->
  <meta property="og:locale" content="pt_BR">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${escapeHtml(siteConfig.brandName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${fullOgImage}">
  <meta property="og:image:alt" content="Ellos Pratas — Joias em Prata 925">

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${fullOgImage}">

  <!-- Favicons & Manifest -->
  <link rel="icon" href="${root}public/favicon.ico" sizes="any">
  <link rel="apple-touch-icon" href="${root}src/assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="${root}public/site.webmanifest">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
${
  preloadHero
    ? `  <link rel="preload" as="image" href="${root}src/assets/images/hero-ellos-pratas-joias-prata-925.webp" fetchpriority="high">\n`
    : ""
}
  <!-- Compiled Tailwind CSS -->
  <link rel="stylesheet" href="${root}public/styles/main.css?v=20261217b">

  <!-- Structured Data (JSON-LD) -->
${renderJsonLd(schemas)}
</head>`;
}

export function renderScripts(root = "./", pageScripts = []) {
  const coreScripts = [
    "src/services/site-config.js",
    "src/utils/formatters.js",
    "src/utils/ui-feedback.js",
    "src/services/storage-service.js",
    "src/services/analytics-service.js",
    "src/services/whatsapp-service.js",
    "src/services/catalog-service.js",
    "src/scripts/app-init.js",
    "src/scripts/site-navigation.js",
    "src/scripts/bag-drawer.js",
    "src/scripts/global-search.js",
    ...pageScripts
  ];
  return coreScripts.map((src) => `  <script src="${root}${src}" defer></script>`).join("\n");
}
