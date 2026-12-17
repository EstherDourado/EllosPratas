export function renderSiteFooter(siteConfig, root = "./") {
  const { instagramHandle, instagramUrl, whatsappCatalogUrl } = siteConfig.channels;
  const link = (p) => `${root}${p}`;

  return `
  <!-- Rodapé -->
  <footer class="bg-areia/75 border-t border-prata/50 text-preto mt-auto">
    <div class="container-editorial py-14 sm:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        <!-- Marca -->
        <div class="lg:col-span-3 space-y-4">
          <a href="${link("index.html")}" class="inline-flex items-center gap-3">
            <img src="${link("src/assets/images/logo-ellos-pratas.webp")}" alt="Logotipo Ellos Pratas" width="44" height="44" loading="lazy" class="w-11 h-11 rounded-full object-cover border border-prata">
            <span class="font-serif text-xl tracking-brand uppercase text-preto">Ellos Pratas</span>
          </a>
          <p class="text-xs text-cinza leading-relaxed max-w-xs">
            Joias que te fazem brilhar. Peças selecionadas em prata 925 e alianças personalizadas, de São Paulo para todo o Brasil.
          </p>
          <div class="flex items-center gap-4 pt-1">
            <a href="${instagramUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs text-preto hover:opacity-70 transition-opacity">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
              </svg>
              <span>${instagramHandle}</span>
            </a>
            <a href="${whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs text-preto hover:opacity-70 transition-opacity">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <!-- Nossas Lojas -->
        <div class="lg:col-span-4 space-y-3">
          <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 text-cinza" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>
            </svg>
            Nossas Lojas
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-cinza leading-relaxed">
            ${siteConfig.stores
              .map(
                (store) => `
            <div class="space-y-0.5">
              <p class="text-preto font-medium">${store.shortLabel}</p>
              <p>${store.streetAddress}</p>
              <p>${store.neighborhood ? `${store.neighborhood}, ` : ""}${store.city} · ${store.state}${store.postalCode ? ` · CEP ${store.postalCode}` : ""}</p>
              <p class="text-[11px] text-preto/80">${store.reference}</p>
              ${store.hours ? `<p class="text-[11px] text-cinza">${store.hours}</p>` : ""}
              <a href="${store.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-preto border-b border-preto/40 hover:border-preto pt-1 transition-colors">
                <span>Google Maps</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>`
              )
              .join("")}
          </div>
          <a href="${link("public/pages/lojas.html")}" class="inline-block text-[11px] uppercase tracking-editorial text-preto border-b border-preto/50 pb-0.5 hover:border-preto transition-colors">
            Ver detalhes das unidades
          </a>
        </div>

        <!-- Categorias -->
        <div class="lg:col-span-2 space-y-3">
          <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto">Categorias</h2>
          <ul class="space-y-2 text-xs text-cinza">
            <li><a href="${link("public/pages/catalogo.html")}" class="hover:text-preto transition-colors">Todas as joias</a></li>
            <li><a href="${link("public/colares/index.html")}" class="hover:text-preto transition-colors">Colares</a></li>
            <li><a href="${link("public/pulseiras/index.html")}" class="hover:text-preto transition-colors">Pulseiras</a></li>
            <li><a href="${link("public/brincos/index.html")}" class="hover:text-preto transition-colors">Brincos</a></li>
            <li><a href="${link("public/chokers/index.html")}" class="hover:text-preto transition-colors">Chokers</a></li>
            <li><a href="${link("public/aneis/index.html")}" class="hover:text-preto transition-colors">Anéis</a></li>
            <li><a href="${link("public/aliancas-personalizadas/index.html")}" class="hover:text-preto transition-colors">Alianças Personalizadas</a></li>
          </ul>
        </div>

        <!-- Atendimento e Políticas -->
        <div class="lg:col-span-3 space-y-3">
          <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto">Atendimento &amp; Políticas</h2>
          <ul class="space-y-2 text-xs text-cinza">
            <li><a href="${link("public/pages/contato.html")}" class="hover:text-preto transition-colors">Fale conosco</a></li>
            <li><a href="${whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-preto transition-colors">Catálogo no WhatsApp</a></li>
            <li><a href="${link("public/pages/trocas-e-devolucoes.html#entregas")}" class="hover:text-preto transition-colors">Informações de entrega</a></li>
            <li><a href="${link("public/pages/trocas-e-devolucoes.html")}" class="hover:text-preto transition-colors">Política de troca e devolução</a></li>
            <li><a href="${link("public/pages/politica-de-privacidade.html")}" class="hover:text-preto transition-colors">Política de privacidade (LGPD)</a></li>
            <li><a href="${link("public/pages/termos-de-uso.html")}" class="hover:text-preto transition-colors">Termos de uso</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="bg-preto text-branco/85 py-4 px-4">
      <div class="container-editorial flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p class="text-[10px] uppercase tracking-[0.15em]">
          &copy; 2026 Ellos Pratas · Todos os direitos reservados · São Paulo, Brasil
        </p>
        <p class="text-[10px] uppercase tracking-[0.15em] text-prata">
          Desenvolvido por
          <a href="https://mivlo.com.br/" target="_blank" rel="noopener noreferrer" class="text-branco underline underline-offset-4 decoration-branco/50 hover:decoration-branco transition-colors">
            MIVLO
          </a>
        </p>
      </div>
    </div>
  </footer>`;
}
