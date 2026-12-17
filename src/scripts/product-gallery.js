/**
 * src/scripts/product-gallery.js
 * Troca de miniaturas da galeria e carregamento do template dinâmico (public/pages/produto.html?slug=...).
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  function initGallery() {
    const mainImg = document.getElementById("product-main-image");
    const thumbs = document.querySelectorAll("[data-gallery-thumb]");
    if (!mainImg || !thumbs.length) return;

    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.src;
        const alt = btn.dataset.alt || mainImg.alt;
        if (!src) return;
        mainImg.src = src;
        mainImg.alt = alt;

        thumbs.forEach((t) => {
          t.classList.remove("border-preto");
          t.classList.add("border-transparent");
          t.setAttribute("aria-pressed", "false");
        });
        btn.classList.remove("border-transparent");
        btn.classList.add("border-preto");
        btn.setAttribute("aria-pressed", "true");
      });
    });
  }

  async function initDynamicProductTemplate() {
    const container = document.getElementById("dynamic-product-root");
    if (!container) return;

    const params = new URLSearchParams(global.location.search);
    const slug = params.get("slug") || "colar-trevo-esmeralda";
    const root = Ellos.formatters?.getRootPrefix() || "../../";
    const formatBRL = Ellos.formatters?.formatBRL || ((v) => "R$ " + Number(v).toFixed(2).replace(".", ","));

    const products = (await Ellos.catalogService?.fetchProducts()) || [];
    const product = products.find((p) => p.slug === slug);

    if (!product) {
      container.innerHTML = `
        <div class="py-20 text-center max-w-lg mx-auto">
          <p class="text-[11px] uppercase tracking-editorial text-cinza mb-2">Peça não encontrada</p>
          <h1 class="font-serif text-3xl sm:text-4xl text-preto mb-4">Não localizamos esta joia.</h1>
          <p class="text-sm text-cinza mb-8">Ela pode ter sido movida ou substituída em nossa coleção. Explore todas as peças disponíveis no catálogo.</p>
          <a href="${root}public/pages/catalogo.html" class="btn-primary">Ver catálogo completo</a>
        </div>
      `;
      return;
    }

    document.title = product.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", product.seoDescription);

    const waUrl =
      Ellos.whatsappService?.buildProductInquiryUrl(product) || "https://wa.me/c/5511920581143";

    const specsHtml = Object.entries(product.specs || {})
      .map(
        ([k, v]) => `
        <div class="flex justify-between gap-4 py-2.5 border-b border-areia text-xs">
          <dt class="text-cinza">${k}</dt>
          <dd class="text-preto text-right font-medium">${v}</dd>
        </div>`
      )
      .join("");

    const gallery =
      product.gallery && product.gallery.length
        ? product.gallery
        : [{ src: product.image, alt: product.imageAlt, width: product.width, height: product.height }];

    const thumbsHtml =
      gallery.length > 1
        ? `<div class="grid grid-cols-4 gap-3 mt-3">
            ${gallery
              .map(
                (g, idx) => `
              <button type="button" data-gallery-thumb data-src="${root}${g.src}" data-alt="${g.alt}" aria-pressed="${idx === 0 ? "true" : "false"}" class="aspect-[4/5] overflow-hidden bg-areia/60 border ${idx === 0 ? "border-preto" : "border-transparent"} rounded-subtle cursor-pointer transition-colors">
                <img src="${root}${g.src}" alt="${g.alt}" width="${g.width}" height="${g.height}" class="w-full h-full object-cover">
              </button>`
              )
              .join("")}
          </div>`
        : "";

    const related = products
      .filter((p) => p.slug !== product.slug && (p.category === product.category || p.gender === product.gender))
      .slice(0, 4);

    const hasPrice = product.price !== null && product.price !== undefined;

    container.innerHTML = `
      <nav aria-label="Breadcrumb" class="mb-8 text-[11px] uppercase tracking-[0.12em] text-cinza flex flex-wrap items-center gap-2">
        <a href="${root}index.html" class="hover:text-preto transition-colors">Início</a>
        <span aria-hidden="true">/</span>
        <a href="${root}public/pages/catalogo.html" class="hover:text-preto transition-colors">Joias</a>
        <span aria-hidden="true">/</span>
        <a href="${root}public/${product.category}/index.html" class="hover:text-preto transition-colors">${product.categoryLabel}</a>
        <span aria-hidden="true">/</span>
        <span class="text-preto" aria-current="page">${product.name}</span>
      </nav>

      <article class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div class="lg:col-span-7">
          <div class="relative aspect-[4/5] bg-areia/60 overflow-hidden rounded-subtle">
            ${product.isNew ? '<span class="badge-novo">Novo</span>' : ""}
            <img id="product-main-image" src="${root}${gallery[0].src}" alt="${gallery[0].alt}" width="${gallery[0].width}" height="${gallery[0].height}" class="w-full h-full object-cover">
          </div>
          ${thumbsHtml}
        </div>

        <div class="lg:col-span-5 lg:sticky lg:top-28">
          <p class="text-[11px] uppercase tracking-editorial text-cinza mb-2">${product.categoryLabel} · Prata 925</p>
          <h1 class="font-serif text-3xl sm:text-4xl text-preto leading-tight">${product.name}</h1>

          <div class="mt-5 pb-6 border-b border-areia">
            ${
              hasPrice
                ? `<div class="flex items-baseline gap-3">
                    ${product.previousPrice ? `<span class="text-sm text-cinza line-through">${formatBRL(product.previousPrice)}</span>` : ""}
                    <span class="text-2xl font-medium text-preto">${formatBRL(product.price)}</span>
                  </div>
                  ${product.installments ? `<p class="text-xs text-cinza mt-1">${product.installments}</p>` : ""}`
                : ""
            }
            <p class="text-xs text-preto ${hasPrice ? "mt-3" : ""} inline-flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-preto inline-block"></span>
              ${product.availabilityLabel}
            </p>
          </div>

          <p class="text-sm text-cinza leading-relaxed mt-6">${product.description}</p>

          <div class="mt-7 flex flex-col gap-3">
            ${
              product.mercadoLivreUrl
                ? `<a href="${product.mercadoLivreUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary w-full text-center">
                    Comprar no Mercado Livre ↗
                  </a>
                  <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline w-full text-center">
                    Tirar dúvidas no WhatsApp
                  </a>
                  <button type="button" data-add-to-bag data-slug="${product.slug}" data-name="${product.name}" data-price="${hasPrice ? product.price : ""}" data-image="${product.image}" class="btn-ghost-editorial justify-center pt-1 self-center">
                    Adicionar à sacola
                  </button>`
                : `<button type="button" data-add-to-bag data-slug="${product.slug}" data-name="${product.name}" data-price="" data-image="${product.image}" class="btn-primary w-full">
                    Adicionar à sacola
                  </button>`
            }
          </div>

          <div class="mt-8 pt-6 border-t border-areia">
            <h2 class="font-serif text-xl text-preto mb-3">Material e características</h2>
            <dl>${specsHtml}</dl>
          </div>

          <div class="mt-6 p-4 bg-areia/50 border border-areia rounded-subtle text-xs text-cinza space-y-1.5">
            <p class="text-preto font-medium uppercase tracking-wider text-[10px]">Entrega e atendimento</p>
            <p>Envio de São Paulo para todo o Brasil. Prazos, frete e disponibilidade são confirmados diretamente no atendimento via WhatsApp ou em nossas lojas físicas.</p>
          </div>
        </div>
      </article>

      ${
        related.length
          ? `<section class="mt-20 pt-14 border-t border-areia">
              <div class="flex items-end justify-between mb-8">
                <h2 class="font-serif text-2xl sm:text-3xl text-preto">Você também pode gostar</h2>
                <a href="${root}public/pages/catalogo.html" class="btn-ghost-editorial">Ver catálogo</a>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-x-2.5 sm:gap-5 gap-y-5">
                ${related
                  .map((r) => {
                    const rHasPrice = r.price !== null && r.price !== undefined;
                    return `
                  <article class="group flex flex-col">
                    <a href="${root}public/produto/${r.slug}/index.html" class="block flex-1">
                      <div class="product-card-img-wrap">
                        ${r.isNew ? '<span class="badge-novo">Novo</span>' : ""}
                        <img src="${root}${r.image}" alt="${r.imageAlt}" width="${r.width}" height="${r.height}" loading="lazy" class="product-card-img">
                      </div>
                      <h3 class="font-serif text-[13px] sm:text-lg text-preto mt-2 sm:mt-3 leading-tight sm:leading-snug group-hover:underline line-clamp-2">${r.name}</h3>
                      ${
                        rHasPrice
                          ? `<p class="text-xs sm:text-sm font-medium text-preto mt-1">${formatBRL(r.price)}</p>
                             ${r.installments ? `<p class="text-[9.5px] sm:text-[11px] text-cinza mt-0.5 leading-tight">${r.installments}</p>` : ""}`
                          : ""
                      }
                    </a>
                    ${
                      r.mercadoLivreUrl
                        ? `<a href="${r.mercadoLivreUrl}" target="_blank" rel="noopener noreferrer" class="mt-2.5 inline-flex items-center justify-center gap-1 w-full border border-preto/80 bg-branco text-preto px-2 py-1.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.08em] rounded-subtle hover:bg-preto hover:text-branco transition-colors">Mercado Livre ↗</a>`
                        : `<button type="button" data-add-to-bag data-slug="${r.slug}" data-name="${r.name}" data-price="" data-image="${r.image}" class="mt-2.5 inline-flex items-center justify-center w-full border border-preto/80 bg-branco text-preto px-2 py-1.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.08em] rounded-subtle hover:bg-preto hover:text-branco transition-colors">Adicionar à sacola</button>`
                    }
                  </article>`;
                  })
                  .join("")}
              </div>
            </section>`
          : ""
      }
    `;

    initGallery();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGallery();
    initDynamicProductTemplate();
  });
})(window);
