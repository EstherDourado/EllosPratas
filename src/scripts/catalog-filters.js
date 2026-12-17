/**
 * src/scripts/catalog-filters.js
 * Filtragem por categoria/gênero/ocasião, busca local, ordenação e paginação progressiva
 * sobre cards pré-renderizados no HTML inicial (SEO preservado).
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const allCards = Array.from(grid.querySelectorAll("[data-product-card]"));
    if (!allCards.length) return;

    const categoryButtons = document.querySelectorAll("[data-filter-category]");
    const genderButtons = document.querySelectorAll("[data-filter-gender]");
    const sortButtons = document.querySelectorAll("[data-sort-by]");
    const searchInput = document.getElementById("catalog-search-input");
    const clearSearchBtn = document.getElementById("catalog-search-clear");
    const countLabel = document.getElementById("catalog-count");
    const emptyState = document.getElementById("catalog-empty-state");
    const resetBtn = document.getElementById("catalog-reset-filters");
    const loadMoreWrap = document.getElementById("catalog-pagination");
    const loadMoreBtn = document.getElementById("catalog-load-more");
    const paginationInfo = document.getElementById("catalog-pagination-info");
    const activeFilterTag = document.getElementById("catalog-active-occasion");

    const PAGE_SIZE = Number(grid.dataset.pageSize || 12);

    const state = {
      category: grid.dataset.defaultCategory || "todas",
      gender: "todos",
      occasion: "todas",
      sort: "padrao",
      search: "",
      visibleLimit: PAGE_SIZE
    };

    const params = new URLSearchParams(window.location.search);
    if (params.get("categoria")) state.category = params.get("categoria").toLowerCase();
    if (params.get("genero")) state.gender = params.get("genero").toLowerCase();
    if (params.get("ocasiao")) state.occasion = params.get("ocasiao").toLowerCase();
    if (params.get("ordem")) state.sort = params.get("ordem").toLowerCase();
    if (params.get("busca")) {
      state.search = params.get("busca").trim();
      if (searchInput) searchInput.value = state.search;
    }

    function syncButtonStates() {
      categoryButtons.forEach((btn) => {
        const active = btn.dataset.filterCategory === state.category;
        btn.classList.toggle("filter-pill-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      genderButtons.forEach((btn) => {
        const active = btn.dataset.filterGender === state.gender;
        btn.classList.toggle("filter-pill-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      sortButtons.forEach((btn) => {
        const active = btn.dataset.sortBy === state.sort;
        btn.classList.toggle("filter-pill-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (clearSearchBtn) clearSearchBtn.classList.toggle("hidden", !state.search);

      if (activeFilterTag) {
        if (state.occasion !== "todas") {
          const labels = {
            presentes: "Ocasião: Presentes",
            casamento: "Ocasião: Casamento & Diga Ellos",
            essenciais: "Seleção: Joias Essenciais",
            lancamentos: "Seleção: Lançamentos"
          };
          activeFilterTag.classList.remove("hidden");
          const labelSpan = activeFilterTag.querySelector("[data-occasion-label]");
          if (labelSpan) labelSpan.textContent = labels[state.occasion] || state.occasion;
        } else {
          activeFilterTag.classList.add("hidden");
        }
      }
    }

    function applyFiltersAndRender() {
      const term = state.search.toLowerCase();

      const matching = allCards.filter((card) => {
        const cat = (card.dataset.category || "").toLowerCase();
        const gender = (card.dataset.gender || "").toLowerCase();
        const occasions = (card.dataset.occasions || "").toLowerCase().split(",");
        const isNew = card.dataset.new === "true";
        const name = (card.dataset.name || "").toLowerCase();
        const desc = (card.dataset.description || "").toLowerCase();

        if (state.category !== "todas" && cat !== state.category) return false;
        if (state.gender !== "todos" && gender !== state.gender && gender !== "unissex") return false;
        if (state.occasion !== "todas") {
          if (state.occasion === "lancamentos") {
            if (!isNew) return false;
          } else if (!occasions.includes(state.occasion)) {
            return false;
          }
        }
        if (term && !name.includes(term) && !cat.includes(term) && !desc.includes(term)) return false;
        return true;
      });

      matching.sort((a, b) => {
        const hasA = a.dataset.price !== "" && a.dataset.price !== undefined;
        const hasB = b.dataset.price !== "" && b.dataset.price !== undefined;
        const priceA = hasA ? Number(a.dataset.price) : null;
        const priceB = hasB ? Number(b.dataset.price) : null;
        const newA = a.dataset.new === "true" ? 1 : 0;
        const newB = b.dataset.new === "true" ? 1 : 0;
        const idxA = Number(a.dataset.order || 0);
        const idxB = Number(b.dataset.order || 0);

        if (state.sort === "menor-preco") {
          const vA = priceA === null ? Number.POSITIVE_INFINITY : priceA;
          const vB = priceB === null ? Number.POSITIVE_INFINITY : priceB;
          return vA - vB || idxA - idxB;
        }
        if (state.sort === "maior-preco") {
          const vA = priceA === null ? Number.NEGATIVE_INFINITY : priceA;
          const vB = priceB === null ? Number.NEGATIVE_INFINITY : priceB;
          return vB - vA || idxA - idxB;
        }
        if (state.sort === "lancamentos") return newB - newA || idxA - idxB;
        return idxA - idxB;
      });

      allCards.forEach((card) => card.classList.add("hidden"));

      const toShow = matching.slice(0, state.visibleLimit);
      toShow.forEach((card) => {
        card.classList.remove("hidden");
        grid.appendChild(card);
      });
      matching.slice(state.visibleLimit).forEach((card) => grid.appendChild(card));

      if (countLabel) {
        countLabel.textContent = matching.length === 1 ? "1 peça" : `${matching.length} peças`;
      }
      if (emptyState) emptyState.classList.toggle("hidden", matching.length > 0);

      if (loadMoreWrap) {
        const remaining = matching.length - toShow.length;
        if (remaining > 0) {
          loadMoreWrap.classList.remove("hidden");
          if (paginationInfo) {
            paginationInfo.textContent = `Exibindo ${toShow.length} de ${matching.length} joias`;
          }
          if (loadMoreBtn) loadMoreBtn.textContent = `Carregar mais (${remaining})`;
        } else {
          loadMoreWrap.classList.add("hidden");
        }
      }

      syncButtonStates();
    }

    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.filterCategory;
        state.occasion = "todas";
        state.visibleLimit = PAGE_SIZE;
        applyFiltersAndRender();
      });
    });

    genderButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.gender = btn.dataset.filterGender;
        state.visibleLimit = PAGE_SIZE;
        applyFiltersAndRender();
      });
    });

    sortButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.sortBy;
        state.sort = state.sort === chosen ? "padrao" : chosen;
        applyFiltersAndRender();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value.trim();
        state.visibleLimit = PAGE_SIZE;
        applyFiltersAndRender();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.search = "";
        state.visibleLimit = PAGE_SIZE;
        applyFiltersAndRender();
        searchInput.focus();
      });
    }

    if (activeFilterTag) {
      activeFilterTag.querySelector("button")?.addEventListener("click", () => {
        state.occasion = "todas";
        state.visibleLimit = PAGE_SIZE;
        applyFiltersAndRender();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.category = "todas";
        state.gender = "todos";
        state.occasion = "todas";
        state.sort = "padrao";
        state.search = "";
        state.visibleLimit = PAGE_SIZE;
        if (searchInput) searchInput.value = "";
        applyFiltersAndRender();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.visibleLimit += PAGE_SIZE;
        applyFiltersAndRender();
      });
    }

    applyFiltersAndRender();
  });
})();
