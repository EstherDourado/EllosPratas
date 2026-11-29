import { renderProductCard } from "../components/product-card.mjs";

export function renderFeaturedProductsSection(featuredProducts, root = "./") {
  return `
    <!-- Mais Desejados -->
    <section aria-labelledby="heading-mais-desejados" class="py-10 sm:py-16 border-t border-areia reveal-on-scroll">
      <div class="container-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-start">
          <div class="lg:col-span-3 lg:pr-4 lg:pt-6">
            <p class="text-[10px] uppercase tracking-editorial text-cinza mb-1.5">Curadoria</p>
            <h2 id="heading-mais-desejados" class="font-serif text-2xl sm:text-4xl font-normal text-preto leading-tight">
              Mais desejados
            </h2>
            <p class="text-xs sm:text-sm text-cinza leading-relaxed mt-2.5 mb-5">
              Peças selecionadas em prata 925 que traduzem a delicadeza e o brilho da Ellos Pratas.
            </p>
            <a href="${root}public/pages/catalogo.html" class="btn-outline">Ver todos</a>
          </div>

          <div class="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-x-2.5 gap-y-5 sm:gap-5">
            ${featuredProducts.map((p, idx) => renderProductCard(p, root, idx)).join("")}
          </div>
        </div>
      </div>
    </section>`;
}
