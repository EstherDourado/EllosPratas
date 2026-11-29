import { escapeHtml, writeOut } from "../utils/html-helpers.mjs";
import { getBreadcrumbSchema, getOrganizationSchema } from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts,
  renderProductCard
} from "../components/index.mjs";

export function buildCatalogPage({
  siteConfig,
  categories,
  products,
  outPath,
  root = "../../",
  canonicalPath,
  seoTitle,
  seoDescription,
  eyebrow,
  h1,
  introText,
  defaultCategory = "todas",
  filteredProducts = products,
  breadcrumbName = "Todas as joias"
}) {
  const breadcrumbItems =
    defaultCategory !== "todas"
      ? [
          { name: "Início", path: "/" },
          { name: "Todas as joias", path: "/public/pages/catalogo.html" },
          { name: breadcrumbName, path: canonicalPath }
        ]
      : [
          { name: "Início", path: "/" },
          { name: breadcrumbName, path: canonicalPath }
        ];

  const schemas = [
    getOrganizationSchema(siteConfig),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: h1,
      description: seoDescription,
      url: `${siteConfig.siteUrl}${canonicalPath}`
    },
    getBreadcrumbSchema(siteConfig, breadcrumbItems)
  ];

  const html = `${renderDocumentHead({
    siteConfig,
    title: seoTitle,
    description: seoDescription,
    canonicalPath,
    root,
    schemas
  })}
<body class="min-h-screen flex flex-col bg-offwhite text-preto">
${renderSiteHeader(siteConfig, root)}

  <main id="conteudo-principal" class="flex-1 py-10 sm:py-14">
    <div class="container-editorial">
      <nav aria-label="Breadcrumb" class="mb-6 text-[10px] uppercase tracking-[0.14em] text-cinza flex flex-wrap items-center gap-2">
        <a href="${root}index.html" class="hover:text-preto transition-colors">Início</a>
        <span aria-hidden="true">/</span>
        ${
          defaultCategory !== "todas"
            ? `<a href="${root}public/pages/catalogo.html" class="hover:text-preto transition-colors">Todas as joias</a><span aria-hidden="true">/</span>`
            : ""
        }
        <span class="text-preto" aria-current="page">${escapeHtml(breadcrumbName)}</span>
      </nav>

      <header class="mb-8">
        <p class="text-[10px] uppercase tracking-[0.18em] text-cinza mb-1.5">${escapeHtml(eyebrow)}</p>
        <h1 class="font-serif text-4xl sm:text-5xl font-normal text-preto leading-tight">
          ${escapeHtml(h1)}
        </h1>
        ${
          introText
            ? `<p class="text-xs sm:text-sm text-cinza leading-relaxed max-w-2xl mt-3">${escapeHtml(introText)}</p>`
            : ""
        }
      </header>

      <!-- Barra de Filtros com rolagem horizontal limpa para categorias -->
      <section aria-label="Filtros do catálogo" class="space-y-3 mb-7">
        <div class="relative">
          <div class="flex flex-nowrap items-center gap-2 overflow-x-auto pb-2.5 pr-6 filter-scrollbar" role="group" aria-label="Filtrar por categoria">
            <button type="button" data-filter-category="todas" class="filter-pill shrink-0 ${defaultCategory === "todas" ? "filter-pill-active" : ""}" aria-pressed="${defaultCategory === "todas"}">
              Todas
            </button>
            ${categories
              .map(
                (cat) => `
            <button type="button" data-filter-category="${cat.slug}" class="filter-pill shrink-0 ${defaultCategory === cat.slug ? "filter-pill-active" : ""}" aria-pressed="${defaultCategory === cat.slug}">
              ${escapeHtml(cat.name)}
            </button>`
              )
              .join("")}
          </div>
          <div aria-hidden="true" class="pointer-events-none absolute right-0 top-0 bottom-2.5 w-8 bg-gradient-to-l from-offwhite to-transparent lg:hidden"></div>
        </div>

        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 pt-0.5">
          <div class="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1.5 md:pb-0 filter-scrollbar" role="group" aria-label="Filtrar por gênero">
            <button type="button" data-filter-gender="todos" class="filter-pill shrink-0 filter-pill-active" aria-pressed="true">Todos</button>
            <button type="button" data-filter-gender="feminino" class="filter-pill shrink-0" aria-pressed="false">Feminino</button>
            <button type="button" data-filter-gender="masculino" class="filter-pill shrink-0" aria-pressed="false">Masculino</button>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center gap-2">
            <div class="relative flex-1 sm:flex-initial">
              <label for="catalog-search-input" class="sr-only">Filtrar joias por nome</label>
              <input
                id="catalog-search-input"
                type="search"
                placeholder="Buscar no catálogo..."
                class="w-full sm:w-52 bg-branco border border-prata px-3 py-1.5 pr-7 text-xs text-preto placeholder:text-cinza rounded-subtle focus:border-preto focus:outline-none"
              >
              <button type="button" id="catalog-search-clear" aria-label="Limpar busca" class="hidden absolute right-2 top-1/2 -translate-y-1/2 text-cinza hover:text-preto">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>

            <div class="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 filter-scrollbar" role="group" aria-label="Ordenar joias">
              <button type="button" data-sort-by="lancamentos" class="filter-pill shrink-0" aria-pressed="false">Lançamentos</button>
              <button type="button" data-sort-by="menor-preco" class="filter-pill shrink-0" aria-pressed="false">Menor preço</button>
              <button type="button" data-sort-by="maior-preco" class="filter-pill shrink-0" aria-pressed="false">Maior preço</button>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-areia/80">
          <div class="flex items-center gap-3">
            <p id="catalog-count" class="text-xs text-cinza">${filteredProducts.length} peças</p>
            <div id="catalog-active-occasion" class="hidden inline-flex items-center gap-1.5 bg-areia px-2.5 py-1 text-[10px] uppercase tracking-wider text-preto rounded-subtle">
              <span data-occasion-label></span>
              <button type="button" aria-label="Remover filtro de ocasião" class="hover:opacity-60">×</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Grade de Produtos -->
      <section aria-label="Lista de produtos">
        <div id="catalog-grid" data-default-category="${defaultCategory}" data-page-size="12" class="grid grid-cols-2 min-[370px]:grid-cols-3 lg:grid-cols-4 gap-x-2.5 sm:gap-x-6 gap-y-5 sm:gap-y-12">
          ${products.map((p, idx) => renderProductCard(p, root, idx)).join("")}
        </div>

        <div id="catalog-empty-state" class="hidden py-16 text-center max-w-md mx-auto">
          <p class="font-serif text-2xl text-preto mb-2">Nenhuma joia encontrada</p>
          <p class="text-xs text-cinza leading-relaxed mb-6">
            Não localizamos peças com essa combinação de filtros. Experimente limpar os filtros ou falar com nossa equipe no WhatsApp.
          </p>
          <button type="button" id="catalog-reset-filters" class="btn-outline">Limpar filtros</button>
        </div>

        <div id="catalog-pagination" class="hidden mt-14 pt-8 border-t border-areia text-center space-y-3">
          <p id="catalog-pagination-info" class="text-xs text-cinza"></p>
          <button type="button" id="catalog-load-more" class="btn-outline">Carregar mais</button>
        </div>
      </section>

      <aside aria-label="Explorar categorias" class="mt-16 pt-10 border-t border-areia">
        <p class="text-[10px] uppercase tracking-editorial text-cinza mb-4">Navegue por departamento</p>
        <div class="flex flex-wrap gap-x-6 gap-y-2 text-xs text-cinza">
          <a href="${root}public/pages/catalogo.html" class="hover:text-preto transition-colors">Todas as joias</a>
          ${categories
            .map(
              (c) =>
                `<a href="${root}public/${c.slug}/index.html" class="hover:text-preto transition-colors">${escapeHtml(c.name)}</a>`
            )
            .join("")}
        </div>
      </aside>
    </div>
  </main>

${renderSiteFooter(siteConfig, root)}
${renderScripts(root, ["src/scripts/catalog-filters.js"])}
</body>
</html>`;

  writeOut(outPath, html);
}
