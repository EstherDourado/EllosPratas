import { writeOut } from "../utils/html-helpers.mjs";
import { getBreadcrumbSchema, getOrganizationSchema } from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts
} from "../components/index.mjs";

export function buildContactPage({ siteConfig }) {
  const root = "../../";
  const { instagramHandle, instagramUrl, whatsappCatalogUrl } = siteConfig.channels;

  const schemas = [
    getOrganizationSchema(siteConfig),
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contato — Ellos Pratas",
      url: `${siteConfig.siteUrl}/public/pages/contato.html`
    },
    getBreadcrumbSchema(siteConfig, [
      { name: "Início", path: "/" },
      { name: "Contato", path: "/public/pages/contato.html" }
    ])
  ];

  const html = `${renderDocumentHead({
    siteConfig,
    title: "Atendimento e Contato | Ellos Pratas — São Paulo para todo o Brasil",
    description:
      "Fale com a Ellos Pratas pelo WhatsApp oficial, Instagram @ellospratas_ ou visite nossas duas lojas físicas em São Paulo.",
    canonicalPath: "/public/pages/contato.html",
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
        <span class="text-preto" aria-current="page">Contato</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div class="lg:col-span-5 space-y-8">
          <header>
            <p class="text-[10px] uppercase tracking-[0.18em] text-cinza mb-2">Atendimento especializado</p>
            <h1 class="font-serif text-4xl sm:text-5xl font-normal text-preto leading-tight">
              Fale com a Ellos Pratas
            </h1>
            <p class="text-sm text-cinza leading-relaxed mt-4">
              Tire dúvidas sobre peças em prata 925, numeração de anéis, alianças personalizadas, prazos de entrega e disponibilidade em nossas unidades físicas.
            </p>
          </header>

          <div class="space-y-4 border-t border-areia pt-6 text-xs">
            <div class="p-5 bg-branco border border-areia rounded-subtle">
              <p class="text-[10px] uppercase tracking-editorial text-cinza mb-1">WhatsApp &amp; Catálogo Oficial</p>
              <p class="text-sm text-preto font-medium mb-3">Atendimento direto com nossa equipe</p>
              <a href="${whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                Abrir WhatsApp oficial
              </a>
            </div>

            <div class="p-5 bg-branco border border-areia rounded-subtle">
              <p class="text-[10px] uppercase tracking-editorial text-cinza mb-1">Instagram Oficial</p>
              <p class="text-sm text-preto font-medium mb-3">${instagramHandle}</p>
              <a href="${instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">
                Seguir no Instagram
              </a>
            </div>

            <div class="p-5 bg-areia/45 border border-areia rounded-subtle space-y-2.5">
              <p class="text-[10px] uppercase tracking-editorial text-preto">Unidades Físicas · São Paulo</p>
              ${siteConfig.stores
                .map(
                  (s) =>
                    `<div class="text-cinza">
                      <p><strong class="text-preto font-medium">${s.shortLabel}:</strong> ${s.streetAddress}${s.neighborhood ? ` — ${s.neighborhood}` : ""}${s.postalCode ? `, CEP ${s.postalCode}` : ""}</p>
                      ${s.hours ? `<p class="text-[11px] mt-0.5">${s.hours}</p>` : ""}
                      <a href="${s.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] text-preto underline mt-0.5">Abrir no Google Maps ↗</a>
                    </div>`
                )
                .join("")}
              <a href="${root}public/pages/lojas.html" class="inline-block text-preto underline pt-1">Ver mapas e detalhes das unidades</a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 bg-branco border border-areia p-7 sm:p-10 rounded-subtle">
          <h2 class="font-serif text-2xl sm:text-3xl text-preto">Envie sua mensagem</h2>
          <p class="text-xs text-cinza mt-1.5 mb-6">
            Preencha os campos abaixo para iniciar um atendimento organizado diretamente no nosso WhatsApp oficial.
          </p>

          <form id="ellos-contact-form" novalidate class="space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label for="contato-nome" class="block text-[10px] uppercase tracking-editorial text-preto mb-2">Nome completo *</label>
                <input id="contato-nome" name="nome" type="text" required autocomplete="name" placeholder="Seu nome" class="w-full bg-offwhite border border-prata px-3.5 py-2.5 text-sm text-preto rounded-subtle focus:border-preto focus:outline-none">
              </div>
              <div>
                <label for="contato-email" class="block text-[10px] uppercase tracking-editorial text-preto mb-2">E-mail *</label>
                <input id="contato-email" name="email" type="email" required autocomplete="email" placeholder="voce@exemplo.com" class="w-full bg-offwhite border border-prata px-3.5 py-2.5 text-sm text-preto rounded-subtle focus:border-preto focus:outline-none">
              </div>
            </div>

            <div>
              <label for="contato-assunto" class="block text-[10px] uppercase tracking-editorial text-preto mb-2">Assunto</label>
              <select id="contato-assunto" name="assunto" class="w-full bg-offwhite border border-prata px-3.5 py-2.5 text-sm text-preto rounded-subtle focus:border-preto focus:outline-none">
                <option value="Consulta de peça em Prata 925">Consulta de peça em Prata 925</option>
                <option value="Alianças personalizadas">Alianças personalizadas</option>
                <option value="Envio e frete para minha cidade">Envio e frete para minha cidade</option>
                <option value="Atendimento nas lojas físicas em São Paulo">Atendimento nas lojas físicas em São Paulo</option>
                <option value="Trocas e devoluções">Trocas e devoluções</option>
                <option value="Outro assunto">Outro assunto</option>
              </select>
            </div>

            <div>
              <label for="contato-mensagem" class="block text-[10px] uppercase tracking-editorial text-preto mb-2">Mensagem *</label>
              <textarea id="contato-mensagem" name="mensagem" rows="5" required placeholder="Conte qual joia você procura, numeração desejada ou dúvida..." class="w-full bg-offwhite border border-prata px-3.5 py-2.5 text-sm text-preto rounded-subtle focus:border-preto focus:outline-none"></textarea>
            </div>

            <div class="flex items-start gap-2.5">
              <input id="contato-lgpd" name="lgpd" type="checkbox" required class="mt-1 accent-preto">
              <label for="contato-lgpd" class="text-xs text-cinza leading-relaxed">
                Li e estou ciente da <a href="${root}public/pages/politica-de-privacidade.html" class="text-preto underline">Política de Privacidade</a>. Nenhuma informação sensível de pagamento é solicitada ou armazenada neste formulário.
              </label>
            </div>

            <button type="submit" class="btn-primary">Enviar pelo WhatsApp</button>

            <div id="contact-form-status" class="hidden" role="status" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </div>
  </main>

${renderSiteFooter(siteConfig, root)}
${renderScripts(root, ["src/scripts/contact-form.js"])}
</body>
</html>`;

  writeOut("public/pages/contato.html", html);
}
