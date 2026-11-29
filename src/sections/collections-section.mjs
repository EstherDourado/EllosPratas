import { escapeHtml } from "../utils/html-helpers.mjs";

export function renderCollectionsSection(collectionProducts, root = "./") {
  return `
    <!-- Coleções Ellos Pratas -->
    <section aria-labelledby="heading-colecoes" class="py-10 sm:py-20 border-t border-areia reveal-on-scroll">
      <div class="container-editorial">
        <div class="text-center max-w-xl mx-auto mb-7 sm:mb-12">
          <h2 id="heading-colecoes" class="font-serif text-2xl sm:text-4xl font-normal text-preto">
            Coleções Ellos Pratas
          </h2>
          <p class="text-xs sm:text-sm text-cinza mt-2">
            Design atemporal em prata 925 para iluminar cada momento.
          </p>
        </div>

        <div class="grid grid-cols-3 lg:grid-cols-4 gap-x-2.5 sm:gap-x-6 gap-y-5 sm:gap-y-12">
          ${collectionProducts
            .map(
              (p) => `
          <article class="group text-center">
            <a href="${root}public/produto/${p.slug}/index.html" class="block">
              <figure>
                <div class="product-card-img-wrap">
                  <img
                    src="${root}${p.image}"
                    alt="${escapeHtml(p.imageAlt)}"
                    width="${p.width}"
                    height="${p.height}"
                    loading="lazy"
                    decoding="async"
                    class="product-card-img"
                  >
                </div>
                <figcaption class="mt-2 sm:mt-3.5">
                  <span class="block text-[8px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-cinza">Coleção</span>
                  <h3 class="font-serif text-[12px] sm:text-lg uppercase tracking-[0.03em] sm:tracking-[0.06em] leading-tight text-preto mt-0.5 group-hover:text-cinza transition-colors">
                    ${escapeHtml(p.collectionName)}
                  </h3>
                </figcaption>
              </figure>
            </a>
          </article>`
            )
            .join("")}
        </div>

        <div class="mt-10 sm:mt-14 text-center">
          <a href="${root}public/pages/catalogo.html" class="btn-outline">Ver catálogo completo</a>
        </div>
      </div>
    </section>`;
}
