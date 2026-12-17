import { buildWhatsAppUrl, escapeHtml, formatBRL, writeOut } from "../utils/html-helpers.mjs";
import { getBreadcrumbSchema, getOrganizationSchema } from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts,
  renderProductCard
} from "../components/index.mjs";

export function buildProductDetailPage({ siteConfig, products, product, productFaqs }) {
  const root = "../../../";
  const canonicalPath = `/public/produto/${product.slug}/`;
  const canonicalUrl = `${siteConfig.siteUrl}${canonicalPath}`;
  const hasPrice = product.price !== null && product.price !== undefined;
  const waUrl = buildWhatsAppUrl(
    siteConfig.channels.whatsappNumber,
    `Olá! Tenho interesse na peça ${product.name}. Poderia me passar mais informações? Link: ${canonicalUrl}`
  );

  const gallery =
    product.gallery && product.gallery.length
      ? product.gallery
      : [{ src: product.image, alt: product.imageAlt, width: product.width, height: product.height }];

  const related = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.category === product.category || p.gender === product.gender)
    )
    .slice(0, 4);

  const schemaAvailability =
    product.availability === "MadeToOrder"
      ? "https://schema.org/PreOrder"
      : "https://schema.org/InStock";

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    description: product.description,
    image: gallery.map((g) => `${siteConfig.siteUrl}/${g.src}`),
    material: "Prata 925",
    brand: { "@type": "Brand", name: siteConfig.brandName }
  };

  if (product.weight) {
    productSchema.weight = {
      "@type": "QuantitativeValue",
      value: product.weight
    };
  }

  if (hasPrice) {
    productSchema.offers = {
      "@type": "Offer",
      url: product.mercadoLivreUrl || canonicalUrl,
      priceCurrency: "BRL",
      price: Number(product.price).toFixed(2),
      availability: schemaAvailability,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: siteConfig.brandName }
    };
  }

  const schemas = [
    getOrganizationSchema(siteConfig),
    getBreadcrumbSchema(siteConfig, [
      { name: "Início", path: "/" },
      { name: "Todas as joias", path: "/public/pages/catalogo.html" },
      { name: product.categoryLabel, path: `/public/${product.category}/` },
      { name: product.name, path: canonicalPath }
    ]),
    productSchema
  ];

  const html = `${renderDocumentHead({
    siteConfig,
    title: product.seoTitle,
    description: product.seoDescription,
    canonicalPath,
    root,
    ogType: "product",
    ogImage: product.image,
    schemas
  })}
<body class="min-h-screen flex flex-col bg-offwhite text-preto">
${renderSiteHeader(siteConfig, root)}

  <main id="conteudo-principal" class="flex-1 py-8 sm:py-12">
    <div class="container-editorial">
      <nav aria-label="Breadcrumb" class="mb-7 text-[10px] uppercase tracking-[0.14em] text-cinza flex flex-wrap items-center gap-2">
        <a href="${root}index.html" class="hover:text-preto transition-colors">Início</a>
        <span aria-hidden="true">/</span>
        <a href="${root}public/pages/catalogo.html" class="hover:text-preto transition-colors">Joias</a>
        <span aria-hidden="true">/</span>
        <a href="${root}public/${product.category}/index.html" class="hover:text-preto transition-colors">${escapeHtml(product.categoryLabel)}</a>
        <span aria-hidden="true">/</span>
        <span class="text-preto" aria-current="page">${escapeHtml(product.name)}</span>
      </nav>

      <article class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div class="lg:col-span-7">
          <figure class="relative aspect-[4/5] bg-areia/60 overflow-hidden rounded-subtle">
            ${product.isNew ? '<span class="badge-novo">Novo</span>' : ""}
            ${hasPrice && product.previousPrice ? '<span class="badge-promo">Oferta</span>' : ""}
            <img
              id="product-main-image"
              src="${root}${gallery[0].src}"
              alt="${escapeHtml(gallery[0].alt)}"
              width="${gallery[0].width}"
              height="${gallery[0].height}"
              fetchpriority="high"
              class="w-full h-full object-cover"
            >
          </figure>

          ${
            gallery.length > 1
              ? `<div class="grid grid-cols-4 gap-3 mt-3" role="group" aria-label="Galeria de fotos da peça">
                  ${gallery
                    .map(
                      (g, idx) => `
                  <button type="button" data-gallery-thumb data-src="${root}${g.src}" data-alt="${escapeHtml(g.alt)}" aria-pressed="${idx === 0 ? "true" : "false"}" class="aspect-[4/5] overflow-hidden bg-areia/60 border ${idx === 0 ? "border-preto" : "border-transparent"} rounded-subtle cursor-pointer transition-colors hover:border-prata">
                    <img src="${root}${g.src}" alt="${escapeHtml(g.alt)}" width="${g.width}" height="${g.height}" loading="lazy" class="w-full h-full object-cover">
                  </button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>

        <div class="lg:col-span-5 lg:sticky lg:top-28">
          <p class="text-[10px] uppercase tracking-[0.18em] text-cinza mb-2">
            ${escapeHtml(product.categoryLabel)} · Código ${escapeHtml(product.id)}
          </p>
          <h1 class="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-preto leading-tight">
            ${escapeHtml(product.name)}
          </h1>

          <div class="mt-5 pb-6 border-b border-areia">
            ${
              hasPrice
                ? `<div class="flex items-baseline gap-3">
                    ${
                      product.previousPrice
                        ? `<span class="text-sm text-cinza line-through">${formatBRL(product.previousPrice)}</span>`
                        : ""
                    }
                    <span class="text-2xl font-medium text-preto">${formatBRL(product.price)}</span>
                  </div>
                  ${
                    product.installments
                      ? `<p class="text-xs text-cinza mt-1">${escapeHtml(product.installments)}</p>`
                      : ""
                  }`
                : ""
            }
            <p class="${hasPrice ? "mt-4" : ""} inline-flex items-center gap-2 text-xs text-preto">
              <span class="w-1.5 h-1.5 rounded-full bg-preto inline-block" aria-hidden="true"></span>
              <span>${escapeHtml(product.availabilityLabel)}</span>
            </p>
          </div>

          <div class="mt-6">
            <p class="text-sm text-cinza leading-relaxed">${escapeHtml(product.description)}</p>
          </div>

          <div class="mt-7 flex flex-col gap-3">
            ${
              product.mercadoLivreUrl
                ? `<a href="${escapeHtml(product.mercadoLivreUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary w-full">
                    <svg width="16" height="16" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                      <path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>
                    </svg>
                    <span>Comprar no Mercado Livre</span>
                    <svg width="14" height="14" class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
                  </a>
                  <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline w-full">
                    <svg width="16" height="16" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"/>
                    </svg>
                    <span>Tirar dúvidas no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    data-add-to-bag
                    data-slug="${product.slug}"
                    data-name="${escapeHtml(product.name)}"
                    data-price="${hasPrice ? product.price : ""}"
                    data-image="${product.image}"
                    class="btn-ghost-editorial justify-center pt-1 self-center"
                  >
                    Adicionar à sacola
                  </button>`
                : `<button
                    type="button"
                    data-add-to-bag
                    data-slug="${product.slug}"
                    data-name="${escapeHtml(product.name)}"
                    data-price=""
                    data-image="${product.image}"
                    class="btn-primary w-full"
                  >
                    Adicionar à sacola
                  </button>`
            }
          </div>

          <section aria-labelledby="heading-specs" class="mt-9 pt-6 border-t border-areia">
            <h2 id="heading-specs" class="font-serif text-xl text-preto mb-3">Material e características</h2>
            <dl>
              ${Object.entries(product.specs || {})
                .map(
                  ([k, v]) => `
              <div class="flex justify-between gap-4 py-2.5 border-b border-areia text-xs">
                <dt class="text-cinza">${escapeHtml(k)}</dt>
                <dd class="text-preto text-right font-medium">${escapeHtml(v)}</dd>
              </div>`
                )
                .join("")}
            </dl>
          </section>

          <section aria-labelledby="heading-entrega" class="mt-6 p-5 bg-areia/50 border border-areia rounded-subtle space-y-2 text-xs text-cinza">
            <h2 id="heading-entrega" class="font-sans text-[10px] font-medium uppercase tracking-editorial text-preto">
              Informações de entrega
            </h2>
            <p class="leading-relaxed">
              Enviamos de São Paulo para todo o Brasil. O prazo e o valor do frete são calculados e confirmados com transparência pela nossa equipe no atendimento pelo WhatsApp.
            </p>
            <a href="${root}public/pages/trocas-e-devolucoes.html" class="inline-block text-preto underline hover:opacity-75">
              Ver política de entrega, trocas e devoluções
            </a>
          </section>

          <section aria-labelledby="heading-duvidas-produto" class="mt-8 pt-6 border-t border-areia">
            <h2 id="heading-duvidas-produto" class="font-serif text-xl text-preto mb-3">Dúvidas frequentes</h2>
            <div class="divide-y divide-areia">
              ${productFaqs
                .map(
                  (f) => `
              <details class="editorial-faq py-3.5">
                <summary class="flex items-center justify-between gap-3 cursor-pointer text-xs font-medium text-preto">
                  <span>${escapeHtml(f.question)}</span>
                  <span class="faq-icon text-cinza transition-transform duration-200" aria-hidden="true">+</span>
                </summary>
                <p class="mt-2.5 text-xs text-cinza leading-relaxed">${escapeHtml(f.answer)}</p>
              </details>`
                )
                .join("")}
            </div>
          </section>
        </div>
      </article>

      <section aria-labelledby="heading-relacionados" class="mt-20 pt-14 border-t border-areia">
        <div class="flex items-end justify-between gap-4 mb-8">
          <div>
            <p class="text-[10px] uppercase tracking-editorial text-cinza mb-1">Curadoria</p>
            <h2 id="heading-relacionados" class="font-serif text-3xl text-preto">Produtos relacionados</h2>
          </div>
          <a href="${root}public/pages/catalogo.html" class="btn-ghost-editorial">Ver todas</a>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-x-2.5 sm:gap-6 gap-y-5 sm:gap-y-8">
          ${related.map((r, idx) => renderProductCard(r, root, idx)).join("")}
        </div>
      </section>
    </div>
  </main>

${renderSiteFooter(siteConfig, root)}
${renderScripts(root, ["src/scripts/product-gallery.js"])}
</body>
</html>`;

  writeOut(`public/produto/${product.slug}/index.html`, html);
}
