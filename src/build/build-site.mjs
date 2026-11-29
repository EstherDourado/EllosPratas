import { loadJson } from "../utils/html-helpers.mjs";
import { buildPublicSeoFiles } from "../services/seo-schemas.mjs";
import {
  buildHomePage,
  buildCatalogPage,
  buildProductDetailPage,
  buildProductTemplatePage,
  buildStoresPage,
  buildContactPage,
  buildLegalPages
} from "../pages/index.mjs";

const siteConfig = loadJson("src/data/site-config.json");
const categories = loadJson("src/data/categories.json");
const products = loadJson("src/data/products.json");
const faqData = loadJson("src/data/faq.json");

buildHomePage({ siteConfig, categories, products, faqData });

buildCatalogPage({
  siteConfig,
  categories,
  products,
  outPath: "public/pages/catalogo.html",
  root: "../../",
  canonicalPath: "/public/pages/catalogo.html",
  seoTitle: "Todas as Joias em Prata 925 | Catálogo Ellos Pratas",
  seoDescription:
    "Explore o catálogo completo da Ellos Pratas: colares, pulseiras, brincos, chokers, anéis e alianças em prata 925. Filtre por categoria, gênero e preço.",
  eyebrow: "Catálogo",
  h1: "Todas as joias.",
  introText:
    "Curadoria completa de peças femininas, masculinas e alianças em prata 925 com atendimento especializado de São Paulo para todo o Brasil.",
  defaultCategory: "todas",
  filteredProducts: products,
  breadcrumbName: "Todas as joias"
});

buildCatalogPage({
  siteConfig,
  categories,
  products,
  outPath: "public/joias/index.html",
  root: "../../",
  canonicalPath: "/public/pages/catalogo.html",
  seoTitle: "Todas as Joias em Prata 925 | Catálogo Ellos Pratas",
  seoDescription:
    "Explore o catálogo completo da Ellos Pratas: colares, pulseiras, brincos, chokers, anéis e alianças em prata 925.",
  eyebrow: "Catálogo",
  h1: "Todas as joias.",
  introText:
    "Curadoria completa de peças femininas, masculinas e alianças em prata 925 com atendimento especializado de São Paulo para todo o Brasil.",
  defaultCategory: "todas",
  filteredProducts: products,
  breadcrumbName: "Todas as joias"
});

for (const cat of categories) {
  buildCatalogPage({
    siteConfig,
    categories,
    products,
    outPath: `public/${cat.slug}/index.html`,
    root: "../../",
    canonicalPath: `/public/${cat.slug}/`,
    seoTitle: cat.seoTitle,
    seoDescription: cat.seoDescription,
    eyebrow: "Categoria · Prata 925",
    h1: cat.name,
    introText: cat.editorialIntro,
    defaultCategory: cat.slug,
    filteredProducts: products.filter((p) => p.category === cat.slug),
    breadcrumbName: cat.name
  });
}

for (const product of products) {
  buildProductDetailPage({
    siteConfig,
    products,
    product,
    productFaqs: faqData.productFaqs
  });
}

buildProductTemplatePage({ siteConfig });
buildStoresPage({ siteConfig });
buildContactPage({ siteConfig });
buildLegalPages({ siteConfig });
buildPublicSeoFiles({ siteConfig, categories, products });

console.log(
  `Built clean JAMstack structure: index.html + ${categories.length} categories + ${products.length} products + institutional & SEO files in public/.`
);
