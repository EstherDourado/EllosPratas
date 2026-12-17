import { escapeHtml, formatBRL } from "../utils/html-helpers.mjs";

export function renderProductCard(product, root = "./", orderIndex = 0) {
  const href = `${root}public/produto/${product.slug}/index.html`;
  const imgSrc = `${root}${product.image}`;
  const hasPrice = product.price !== null && product.price !== undefined;

  return `
          <article class="group flex flex-col" data-product-card data-order="${orderIndex}" data-category="${product.category}" data-gender="${product.gender}" data-occasions="${(product.occasions || []).join(",")}" data-price="${hasPrice ? product.price : ""}" data-new="${product.isNew ? "true" : "false"}" data-name="${escapeHtml(product.name)}" data-description="${escapeHtml(product.shortDescription)}">
            <a href="${href}" class="block flex-1">
              <div class="product-card-img-wrap">
                ${product.isNew ? '<span class="badge-novo">Novo</span>' : ""}
                ${hasPrice && product.previousPrice ? '<span class="badge-promo">Oferta</span>' : ""}
                <img src="${imgSrc}" alt="${escapeHtml(product.imageAlt)}" width="${product.width}" height="${product.height}" loading="lazy" decoding="async" class="product-card-img">
              </div>
              <div class="mt-2 sm:mt-3.5">
                <h3 class="font-serif text-[13px] sm:text-[18px] text-preto leading-tight sm:leading-snug group-hover:underline decoration-prata underline-offset-4 line-clamp-2">
                  ${escapeHtml(product.name)}
                </h3>
                ${
                  hasPrice
                    ? `<div class="mt-1 sm:mt-1.5 flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                        ${
                          product.previousPrice
                            ? `<span class="text-[10px] sm:text-xs text-cinza line-through">${formatBRL(product.previousPrice)}</span>`
                            : ""
                        }
                        <span class="text-xs sm:text-sm font-medium text-preto">${formatBRL(product.price)}</span>
                      </div>
                      ${
                        product.installments
                          ? `<p class="text-[9.5px] sm:text-[11px] text-cinza mt-0.5 leading-tight">${escapeHtml(product.installments)}</p>`
                          : ""
                      }`
                    : ""
                }
              </div>
            </a>
            ${
              product.mercadoLivreUrl
                ? `<a href="${escapeHtml(product.mercadoLivreUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Comprar ${escapeHtml(product.name)} no Mercado Livre" class="mt-2.5 inline-flex items-center justify-center gap-1 sm:gap-1.5 w-full border border-preto bg-branco text-preto px-1.5 py-1.5 sm:px-3 sm:py-2 text-[8px] sm:text-[10px] font-medium uppercase tracking-[0.05em] sm:tracking-[0.12em] leading-tight text-center rounded-subtle transition-colors duration-200 hover:bg-preto hover:text-branco">
                    <span>Mercado Livre</span>
                    <svg width="10" height="10" class="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>
                  </a>`
                : `<button type="button" data-add-to-bag data-slug="${product.slug}" data-name="${escapeHtml(product.name)}" data-price="" data-image="${product.image}" class="mt-2.5 inline-flex items-center justify-center w-full border border-preto bg-branco text-preto px-1.5 py-1.5 sm:px-3 sm:py-2 text-[8px] sm:text-[10px] font-medium uppercase tracking-[0.04em] sm:tracking-[0.12em] leading-tight text-center rounded-subtle transition-colors duration-200 hover:bg-preto hover:text-branco">
                    <span>Adicionar à sacola</span>
                  </button>`
            }
          </article>`;
}
