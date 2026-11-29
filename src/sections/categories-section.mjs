import { escapeHtml } from "../utils/html-helpers.mjs";

export function renderCategoriesSection(categories, root = "./") {
  return `
    <!-- Navegue por Categoria -->
    <section aria-labelledby="heading-categorias" class="py-10 sm:py-16 lg:py-20 reveal-on-scroll">
      <div class="container-editorial">
        <div class="text-center mb-6 sm:mb-11">
          <h2 id="heading-categorias" class="font-serif text-2xl sm:text-4xl font-normal text-preto">
            Navegue por categoria
          </h2>
        </div>

        <div class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-4">
          ${categories
            .map(
              (cat) => `
          <a href="${root}public/${cat.slug}/index.html" class="group block text-center">
            <div class="aspect-square overflow-hidden bg-areia/70 rounded-subtle">
              <img
                src="${root}${cat.image}"
                alt="${escapeHtml(cat.imageAlt)}"
                width="${cat.width}"
                height="${cat.height}"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              >
            </div>
            <span class="block mt-1.5 sm:mt-2.5 text-[9px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.13em] leading-tight text-preto group-hover:text-cinza transition-colors">
              ${escapeHtml(cat.name)}
            </span>
          </a>`
            )
            .join("")}
        </div>
      </div>
    </section>`;
}
