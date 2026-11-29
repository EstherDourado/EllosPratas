import { writeOut } from "../utils/html-helpers.mjs";
import { getOrganizationSchema } from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts
} from "../components/index.mjs";

export function buildProductTemplatePage({ siteConfig }) {
  const root = "../../";
  const html = `${renderDocumentHead({
    siteConfig,
    title: "Detalhes da Joia | Ellos Pratas",
    description:
      "Confira os detalhes, fotos e informações da peça em prata 925 na Ellos Pratas. De São Paulo para todo o Brasil.",
    canonicalPath: "/public/pages/catalogo.html",
    root,
    noindex: true,
    schemas: [getOrganizationSchema(siteConfig)]
  })}
<body class="min-h-screen flex flex-col bg-offwhite text-preto">
${renderSiteHeader(siteConfig, root)}

  <main id="conteudo-principal" class="flex-1 py-10 sm:py-14">
    <div id="dynamic-product-root" class="container-editorial">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse" aria-live="polite" aria-busy="true">
        <div class="lg:col-span-7 aspect-[4/5] bg-areia rounded-subtle"></div>
        <div class="lg:col-span-5 space-y-4 pt-4">
          <div class="h-3 w-28 bg-areia"></div>
          <div class="h-10 w-3/4 bg-areia"></div>
          <div class="h-6 w-32 bg-areia"></div>
          <div class="h-24 w-full bg-areia"></div>
          <div class="h-12 w-full bg-areia"></div>
        </div>
      </div>
      <noscript>
        <div class="py-12 text-center">
          <p class="text-sm text-cinza mb-4">Acesse o catálogo completo para visualizar todas as joias diretamente.</p>
          <a href="${root}public/pages/catalogo.html" class="btn-primary">Ir para o catálogo</a>
        </div>
      </noscript>
    </div>
  </main>

${renderSiteFooter(siteConfig, root)}
${renderScripts(root, ["src/scripts/product-gallery.js"])}
</body>
</html>`;

  writeOut("public/pages/produto.html", html);
}
