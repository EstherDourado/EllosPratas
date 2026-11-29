import { writeOut } from "../utils/html-helpers.mjs";
import { getOrganizationSchema, getStoreSchemas } from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts
} from "../components/index.mjs";
import {
  renderHeroSection,
  renderBenefitsSection,
  renderCategoriesSection,
  renderFeaturedProductsSection,
  renderOccasionsSection,
  renderCollectionsSection,
  renderConnectionBannerSection,
  renderFaqSection
} from "../sections/index.mjs";

export function buildHomePage({ siteConfig, categories, products, faqData }) {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const collectionProducts = products.filter((p) => p.inCollectionsGrid).slice(0, 12);

  const schemas = [
    getOrganizationSchema(siteConfig),
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteConfig.siteUrl}/public/pages/catalogo.html?busca={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    },
    ...getStoreSchemas(siteConfig),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqData.homeFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer }
      }))
    }
  ];

  const html = `${renderDocumentHead({
    siteConfig,
    title: "Ellos Pratas | Joias em Prata 925, Alianças e Acessórios",
    description:
      "Descubra a Ellos Pratas. Encontre colares, pulseiras, brincos, chokers, anéis e alianças em prata 925. Confira nossas coleções e compre de São Paulo para todo o Brasil.",
    canonicalPath: "/",
    root: "./",
    preloadHero: true,
    schemas
  })}
<body class="min-h-screen flex flex-col bg-offwhite text-preto">
${renderSiteHeader(siteConfig, "./")}

  <main id="conteudo-principal" class="flex-1">
${renderHeroSection("./")}
${renderBenefitsSection()}
${renderCategoriesSection(categories, "./")}
${renderFeaturedProductsSection(featuredProducts, "./")}
${renderOccasionsSection("./")}
${renderCollectionsSection(collectionProducts, "./")}
${renderConnectionBannerSection("./")}
${renderFaqSection(faqData.homeFaqs, siteConfig)}
  </main>

${renderSiteFooter(siteConfig, "./")}
${renderScripts("./")}
</body>
</html>`;

  writeOut("index.html", html);
}
