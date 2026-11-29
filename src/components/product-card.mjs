import { escapeHtml, formatBRL } from "../utils/html-helpers.mjs";

export function renderProductCard(product, root = "./", orderIndex = 0) {
  const href = `${root}public/produto/${product.slug}/index.html`;
  const imgSrc = `${root}${product.image}`;

  return `
          <article class="group" data-product-card data-order="${orderIndex}" data-category="${product.category}" data-gender="${product.gender}" data-occasions="${(product.occasions || []).join(",")}" data-price="${product.price}" data-new="${product.isNew ? "true" : "false"}" data-name="${escapeHtml(product.name)}" data-description="${escapeHtml(product.shortDescription)}">
            <a href="${href}" class="block">
              <div class="product-card-img-wrap">
                ${product.isNew ? '<span class="badge-novo">Novo</span>' : ""}
                ${product.previousPrice ? '<span class="badge-promo">Oferta</span>' : ""}
                <img src="${imgSrc}" alt="${escapeHtml(product.imageAlt)}" width="${product.width}" height="${product.height}" loading="lazy" decoding="async" class="product-card-img">
              </div>
              <div class="mt-2 sm:mt-3.5">
                <h3 class="font-serif text-[13px] sm:text-[18px] text-preto leading-tight sm:leading-snug group-hover:underline decoration-prata underline-offset-4 line-clamp-2">
                  ${escapeHtml(product.name)}
                </h3>
                <div class="mt-1 sm:mt-1.5 flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                  ${
                    product.previousPrice
                      ? `<span class="text-[10px] sm:text-xs text-cinza line-through">${formatBRL(product.previousPrice)}</span>`
                      : ""
                  }
                  <span class="text-xs sm:text-sm font-medium text-preto">${formatBRL(product.price)}</span>
                </div>
                <p class="text-[9.5px] sm:text-[11px] text-cinza mt-0.5 leading-tight">${escapeHtml(product.installments)}</p>
              </div>
            </a>
          </article>`;
}
