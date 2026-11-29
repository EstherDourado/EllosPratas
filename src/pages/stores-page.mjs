import { buildWhatsAppUrl, escapeHtml, writeOut } from "../utils/html-helpers.mjs";
import {
  getBreadcrumbSchema,
  getOrganizationSchema,
  getStoreSchemas
} from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts
} from "../components/index.mjs";

export function buildStoresPage({ siteConfig }) {
  const root = "../../";
  const schemas = [
    getOrganizationSchema(siteConfig),
    ...getStoreSchemas(siteConfig),
    getBreadcrumbSchema(siteConfig, [
      { name: "Início", path: "/" },
      { name: "Nossas Lojas", path: "/public/pages/lojas.html" }
    ])
  ];

  const html = `${renderDocumentHead({
    siteConfig,
    title: "Nossas Lojas em São Paulo | Ellos Pratas — Joias em Prata 925",
    description:
      "Conheça as duas unidades físicas da Ellos Pratas em São Paulo: Estrada do Lageado Velho, 1013 e Av. Damas Entre Verdes, 86. Joias em prata 925 e alianças personalizadas.",
    canonicalPath: "/public/pages/lojas.html",
    root,
    schemas
  })}
<body class="min-h-screen flex flex-col bg-offwhite text-preto">
${renderSiteHeader(siteConfig, root)}

  <main id="conteudo-principal" class="flex-1 py-10 sm:py-16">
    <div class="container-editorial">
      <nav aria-label="Breadcrumb" class="mb-6 text-[10px] uppercase tracking-[0.14em] text-cinza flex items-center gap-2">
        <a href="${root}index.html" class="hover:text-preto">Início</a>
        <span aria-hidden="true">/</span>
        <span class="text-preto" aria-current="page">Nossas Lojas</span>
      </nav>

      <header class="max-w-2xl mb-14">
        <p class="text-[10px] uppercase tracking-[0.18em] text-cinza mb-2">Presença física em São Paulo</p>
        <h1 class="font-serif text-4xl sm:text-5xl font-normal text-preto leading-tight">
          Nossas lojas físicas
        </h1>
        <p class="text-sm text-cinza leading-relaxed mt-4">
          A Ellos Pratas é uma loja de prata em São Paulo com duas unidades físicas dedicadas a joias em prata 925, colares, pulseiras, anéis, alianças em prata e alianças personalizadas. Além do atendimento presencial, enviamos para todo o Brasil.
        </p>
      </header>

      <div class="space-y-12">
        ${siteConfig.stores
          .map((store) => {
            const mapUrl =
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(`${store.streetAddress}, ${store.city}, ${store.state}`);
            const waStoreUrl = buildWhatsAppUrl(
              siteConfig.channels.whatsappNumber,
              `Olá! Gostaria de informações e horário de atendimento da ${store.name} (${store.streetAddress}).`
            );
            return `
        <section id="${store.id}" aria-labelledby="heading-${store.id}" class="grid grid-cols-1 lg:grid-cols-12 border border-areia bg-branco rounded-subtle overflow-hidden">
          <div class="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-areia/60 overflow-hidden">
            <img src="${root}${store.image}" alt="${escapeHtml(store.imageAlt)}" width="${store.imageWidth}" height="${store.imageHeight}" loading="lazy" class="w-full h-full object-cover">
          </div>
          <div class="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p class="text-[10px] uppercase tracking-editorial text-cinza mb-1.5">Unidade ${store.unitNumber} · ${store.city}</p>
              <h2 id="heading-${store.id}" class="font-serif text-3xl text-preto">${escapeHtml(store.name)}</h2>

              <dl class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-xs">
                <div class="border-b border-areia pb-3">
                  <dt class="text-[10px] uppercase tracking-wider text-cinza mb-1">Endereço</dt>
                  <dd class="text-preto font-medium">${escapeHtml(store.streetAddress)}</dd>
                </div>
                <div class="border-b border-areia pb-3">
                  <dt class="text-[10px] uppercase tracking-wider text-cinza mb-1">Cidade / Estado</dt>
                  <dd class="text-preto font-medium">${store.city} · ${store.state}</dd>
                </div>
                <div class="border-b border-areia pb-3">
                  <dt class="text-[10px] uppercase tracking-wider text-cinza mb-1">Bairro</dt>
                  <dd class="${store.neighborhood ? "text-preto font-medium" : "text-cinza italic"}">${escapeHtml(store.neighborhood || "A confirmar pela empresa")}</dd>
                </div>
                <div class="border-b border-areia pb-3">
                  <dt class="text-[10px] uppercase tracking-wider text-cinza mb-1">CEP</dt>
                  <dd class="${store.postalCode ? "text-preto font-medium" : "text-cinza italic"}">${escapeHtml(store.postalCode || "A confirmar pela empresa")}</dd>
                </div>
                <div class="border-b border-areia pb-3">
                  <dt class="text-[10px] uppercase tracking-wider text-cinza mb-1">Telefone da unidade</dt>
                  <dd class="${store.phone ? "text-preto font-medium" : "text-cinza italic"}">${escapeHtml(store.phone || "A confirmar · Atendimento via WhatsApp oficial")}</dd>
                </div>
                <div class="border-b border-areia pb-3">
                  <dt class="text-[10px] uppercase tracking-wider text-cinza mb-1">Horário de funcionamento</dt>
                  <dd class="${store.hours ? "text-preto font-medium" : "text-cinza italic"}">${escapeHtml(store.hours || "A confirmar pela empresa")}</dd>
                </div>
              </dl>
            </div>

            <div class="mt-8 flex flex-wrap items-center gap-4">
              <a href="${waStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                Falar com a ${escapeHtml(store.shortLabel)}
              </a>
              <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">
                Ver no Google Maps
              </a>
            </div>
          </div>
        </section>`;
          })
          .join("")}
      </div>

      <aside class="mt-14 p-7 sm:p-9 bg-areia/55 border border-areia rounded-subtle flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="max-w-xl">
          <h2 class="font-serif text-2xl text-preto">Não está em São Paulo?</h2>
          <p class="text-xs sm:text-sm text-cinza mt-2 leading-relaxed">
            Nosso atendimento consultivo acompanha sua escolha do início ao fim pelo WhatsApp oficial, com envio seguro de São Paulo para todo o Brasil.
          </p>
        </div>
        <a href="${siteConfig.channels.whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary shrink-0">
          Acessar catálogo no WhatsApp
        </a>
      </aside>
    </div>
  </main>

${renderSiteFooter(siteConfig, root)}
${renderScripts(root)}
</body>
</html>`;

  writeOut("public/pages/lojas.html", html);
}
