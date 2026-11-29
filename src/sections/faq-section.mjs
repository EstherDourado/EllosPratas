import { escapeHtml } from "../utils/html-helpers.mjs";

export function renderFaqSection(faqs, siteConfig) {
  return `
    <!-- Perguntas Frequentes (GEO & AEO) -->
    <section id="perguntas-frequentes" aria-labelledby="heading-faq" class="py-16 sm:py-20 reveal-on-scroll">
      <div class="container-editorial">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div class="lg:col-span-4">
            <p class="text-[10px] uppercase tracking-editorial text-cinza mb-2">Dúvidas frequentes</p>
            <h2 id="heading-faq" class="font-serif text-3xl sm:text-4xl font-normal text-preto leading-tight">
              Informações sobre a Ellos Pratas
            </h2>
            <p class="text-xs sm:text-sm text-cinza leading-relaxed mt-3.5 mb-6">
              Reunimos respostas objetivas sobre prata 925, cuidados com suas joias, envios e atendimento nas lojas físicas em São Paulo.
            </p>
            <a href="${siteConfig.channels.whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">
              Falar no WhatsApp
            </a>
          </div>

          <div class="lg:col-span-8 divide-y divide-prata/60 border-y border-prata/60">
            ${faqs
              .map(
                (item) => `
            <details class="editorial-faq group py-5">
              <summary class="flex items-center justify-between gap-4 cursor-pointer">
                <h3 class="font-serif text-xl text-preto font-normal">${escapeHtml(item.question)}</h3>
                <span class="faq-icon text-preto shrink-0 transition-transform duration-200" aria-hidden="true">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5v14M5 12h14"/></svg>
                </span>
              </summary>
              <p class="mt-3 text-xs sm:text-sm text-cinza leading-relaxed pr-8">
                ${escapeHtml(item.answer)}
              </p>
            </details>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>`;
}
