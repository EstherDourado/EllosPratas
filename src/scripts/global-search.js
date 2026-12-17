/**
 * src/scripts/global-search.js
 * Barra de busca expansível no cabeçalho com resultados instantâneos via CatalogService.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("search-overlay");
    if (!overlay) return;

    const form = overlay.querySelector("form");
    const input = overlay.querySelector("input[type='search']");
    const resultsBox = document.getElementById("search-live-results");
    const root = Ellos.formatters?.getRootPrefix() || "./";
    const formatBRL = Ellos.formatters?.formatBRL || ((v) => "R$ " + Number(v).toFixed(2).replace(".", ","));
    const escapeText = Ellos.formatters?.escapeText || ((s) => s);

    const openOverlay = () => {
      overlay.classList.remove("hidden");
      if (input) setTimeout(() => input.focus(), 60);
    };

    const closeOverlay = () => {
      overlay.classList.add("hidden");
    };

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-search]")) {
        e.preventDefault();
        openOverlay();
      } else if (e.target.closest("[data-close-search]")) {
        e.preventDefault();
        closeOverlay();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeOverlay();
    });

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = input.value.trim();
        global.location.href =
          root + "public/pages/catalogo.html" + (q ? "?busca=" + encodeURIComponent(q) : "");
      });

      input.addEventListener("input", async () => {
        const term = input.value.trim();
        if (!resultsBox) return;
        if (term.length < 2) {
          resultsBox.innerHTML = "";
          resultsBox.classList.add("hidden");
          return;
        }

        const matches = (await Ellos.catalogService?.searchProducts(term, 5)) || [];
        resultsBox.classList.remove("hidden");

        if (!matches.length) {
          resultsBox.innerHTML =
            '<p class="py-4 text-xs text-cinza text-center">Nenhuma joia encontrada para "' +
            escapeText(term) +
            '". Pressione Enter para explorar o catálogo completo.</p>';
          return;
        }

        resultsBox.innerHTML = matches
          .map(
            (p) => `
            <a href="${root}public/produto/${p.slug}/index.html" class="flex items-center gap-3.5 py-2.5 px-2 hover:bg-areia/50 transition-colors rounded-subtle">
              <img src="${root}${p.image}" alt="${p.name}" width="44" height="55" class="w-11 h-14 object-cover bg-areia rounded-subtle shrink-0">
              <div class="min-w-0 flex-1">
                <p class="font-serif text-base text-preto truncate">${p.name}</p>
                <p class="text-[11px] text-cinza uppercase tracking-wider">${p.categoryLabel} · ${p.price !== null && p.price !== undefined ? formatBRL(p.price) : "Sob consulta"}</p>
              </div>
            </a>
          `
          )
          .join("");
      });
    }
  });
})(window);
