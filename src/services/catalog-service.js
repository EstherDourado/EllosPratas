/**
 * src/services/catalog-service.js
 * Fonte de dados isolada para o catálogo (src/data/products.json).
 * Preparado para troca futura por CMS headless ou API externa alterando apenas este arquivo.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});
  let productsCache = null;

  async function fetchProducts() {
    if (productsCache) return productsCache;
    const root = Ellos.formatters?.getRootPrefix() || "./";
    try {
      const response = await fetch(root + "src/data/products.json");
      if (!response.ok) throw new Error("Falha ao carregar produtos");
      productsCache = await response.json();
      return productsCache;
    } catch {
      return [];
    }
  }

  async function findProductBySlug(slug) {
    const products = await fetchProducts();
    return products.find((item) => item.slug === slug) || null;
  }

  async function searchProducts(term, limit = 5) {
    const normalized = String(term || "").trim().toLowerCase();
    if (normalized.length < 2) return [];
    const products = await fetchProducts();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.categoryLabel.toLowerCase().includes(normalized) ||
          p.shortDescription.toLowerCase().includes(normalized)
      )
      .slice(0, limit);
  }

  Ellos.catalogService = {
    fetchProducts,
    findProductBySlug,
    searchProducts
  };
})(window);
