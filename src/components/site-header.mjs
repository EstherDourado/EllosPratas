export function renderSiteHeader(siteConfig, root = "./") {
  const { instagramHandle, instagramUrl, whatsappCatalogUrl } = siteConfig.channels;
  const link = (p) => `${root}${p}`;

  return `
  <a href="#conteudo-principal" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-preto focus:text-branco focus:px-4 focus:py-2 focus:text-xs">
    Pular para o conteúdo principal
  </a>

  <!-- Barra Promocional -->
  <div class="bg-preto text-branco text-center py-2 px-4">
    <p data-promo-text class="text-[11px] tracking-[0.06em] font-normal text-branco/95">
      Frete grátis acima de R$ 299 · 5% OFF no Pix
    </p>
  </div>

  <!-- Cabeçalho Principal -->
  <header id="site-header" class="sticky top-0 z-40 bg-offwhite/95 backdrop-blur-sm border-b border-areia transition-colors duration-200">
    <div class="container-editorial">
      <div class="grid grid-cols-[auto_1fr_auto] md:grid-cols-3 items-center py-3 sm:py-4 gap-2">
        <!-- Esquerda -->
        <div class="flex items-center gap-2 sm:gap-3">
          <button type="button" data-open-mobile-menu aria-controls="mobile-menu-drawer" aria-expanded="false" aria-label="Abrir menu de navegação" class="lg:hidden p-1.5 -ml-1.5 text-preto hover:opacity-70 transition-opacity">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke-linecap="round"/>
            </svg>
          </button>
          <a href="${link("public/pages/lojas.html")}" class="hidden md:inline-flex items-center gap-1.5 text-[11px] text-cinza hover:text-preto transition-colors">
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z"/>
              <circle cx="12" cy="11" r="2.2"/>
            </svg>
            <span>São Paulo para todo o Brasil</span>
          </a>
        </div>

        <!-- Centro: Logotipo ampliado -->
        <div class="flex justify-center min-w-0">
          <a href="${link("index.html")}" class="inline-flex items-center gap-2 sm:gap-3.5 group" aria-label="Ellos Pratas — Página inicial">
            <img src="${link("src/assets/images/logo-ellos-pratas.webp")}" alt="Selo Ellos Pratas" width="56" height="56" class="w-9 h-9 min-[375px]:w-11 min-[375px]:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full object-cover border border-prata/60 shrink-0">
            <span class="font-serif text-[15px] min-[375px]:text-[18px] sm:text-2xl md:text-[26px] tracking-[0.11em] sm:tracking-brand uppercase text-preto whitespace-nowrap group-hover:opacity-80 transition-opacity">
              Ellos Pratas
            </span>
          </a>
        </div>

        <!-- Direita -->
        <div class="flex items-center justify-end gap-0.5 sm:gap-3">
          <button type="button" data-open-search aria-label="Buscar joias" class="p-1.5 text-preto hover:opacity-65 transition-opacity">
            <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <circle cx="11" cy="11" r="7"/>
              <path d="m20 20-3.5-3.5" stroke-linecap="round"/>
            </svg>
          </button>
          <a href="${link("public/pages/contato.html")}" aria-label="Atendimento ao cliente" title="Atendimento ao cliente" class="p-1.5 text-preto hover:opacity-65 transition-opacity hidden sm:inline-flex">
            <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <circle cx="12" cy="8" r="4"/>
              <path d="M5 20a7 7 0 0 1 14 0" stroke-linecap="round"/>
            </svg>
          </a>
          <a href="${instagramUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram oficial Ellos Pratas (${instagramHandle})" title="Instagram ${instagramHandle}" class="p-1.5 text-preto hover:opacity-65 transition-opacity">
            <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          <button type="button" data-open-bag aria-label="Abrir sacola de atendimento" class="relative p-1.5 text-preto hover:opacity-65 transition-opacity">
            <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M6 8h12l1 12H5L6 8Z"/>
              <path d="M9 8V6a3 3 0 0 1 6 0v2"/>
            </svg>
            <span data-bag-count class="hidden absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-preto text-branco text-[9px] font-medium flex items-center justify-center">0</span>
          </button>
        </div>
      </div>

      <!-- Menu Principal Desktop -->
      <nav aria-label="Navegação principal" class="hidden lg:block border-t border-areia/70">
        <ul class="flex items-center justify-center gap-9 py-2.5 text-[11px] font-normal uppercase tracking-editorial text-preto">
          <li>
            <a href="${link("public/pages/catalogo.html?ordem=lancamentos")}" class="py-1 hover:text-cinza transition-colors">Lançamentos</a>
          </li>
          <li class="relative nav-item-has-dropdown">
            <a href="${link("public/pages/catalogo.html")}" data-dropdown-trigger aria-expanded="false" class="inline-flex items-center gap-1 py-1 hover:text-cinza transition-colors">
              Joias
              <svg class="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[440px]">
              <div class="bg-branco border border-areia p-6 grid grid-cols-2 gap-6 rounded-subtle shadow-sm">
                <div>
                  <p class="text-[10px] uppercase tracking-editorial text-cinza mb-3">Por categoria</p>
                  <ul class="space-y-2.5 text-xs normal-case tracking-normal">
                    <li><a href="${link("public/pages/catalogo.html")}" class="text-preto font-medium hover:underline">Todas as joias</a></li>
                    <li><a href="${link("public/colares/index.html")}" class="text-cinza hover:text-preto transition-colors">Colares</a></li>
                    <li><a href="${link("public/pulseiras/index.html")}" class="text-cinza hover:text-preto transition-colors">Pulseiras</a></li>
                    <li><a href="${link("public/brincos/index.html")}" class="text-cinza hover:text-preto transition-colors">Brincos</a></li>
                    <li><a href="${link("public/chokers/index.html")}" class="text-cinza hover:text-preto transition-colors">Chokers</a></li>
                    <li><a href="${link("public/aneis/index.html")}" class="text-cinza hover:text-preto transition-colors">Anéis</a></li>
                  </ul>
                </div>
                <div class="border-l border-areia pl-6">
                  <p class="text-[10px] uppercase tracking-editorial text-cinza mb-3">Destaques</p>
                  <ul class="space-y-2.5 text-xs normal-case tracking-normal">
                    <li><a href="${link("public/produto/pulseira-trevo-malaquita/index.html")}" class="text-cinza hover:text-preto transition-colors">Linha Trevo Malaquita</a></li>
                    <li><a href="${link("public/produto/choker-fita-laminada/index.html")}" class="text-cinza hover:text-preto transition-colors">Choker Fita Laminada</a></li>
                    <li><a href="${link("public/produto/colar-ponto-de-luz-zirconia/index.html")}" class="text-cinza hover:text-preto transition-colors">Ponto de Luz Zircônia</a></li>
                    <li><a href="${link("public/pages/catalogo.html?ocasiao=essenciais")}" class="text-cinza hover:text-preto transition-colors">Joias Essenciais</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
          <li class="relative nav-item-has-dropdown">
            <a href="${link("public/chokers/index.html")}" data-dropdown-trigger aria-expanded="false" class="inline-flex items-center gap-1 py-1 hover:text-cinza transition-colors">
              Acessórios
              <svg class="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-64">
              <div class="bg-branco border border-areia p-5 rounded-subtle shadow-sm">
                <p class="text-[10px] uppercase tracking-editorial text-cinza mb-3">Complementos em Prata 925</p>
                <ul class="space-y-2.5 text-xs normal-case tracking-normal">
                  <li><a href="${link("public/chokers/index.html")}" class="text-cinza hover:text-preto transition-colors">Chokers &amp; Fitas</a></li>
                  <li><a href="${link("public/brincos/index.html")}" class="text-cinza hover:text-preto transition-colors">Argolas &amp; Brincos</a></li>
                  <li><a href="${link("public/pulseiras/index.html")}" class="text-cinza hover:text-preto transition-colors">Pulseiras Delicadas</a></li>
                  <li><a href="${link("public/pages/catalogo.html?ocasiao=essenciais")}" class="text-cinza hover:text-preto transition-colors">Peças para o dia a dia</a></li>
                </ul>
              </div>
            </div>
          </li>
          <li class="relative nav-item-has-dropdown">
            <a href="${link("public/pages/catalogo.html?genero=masculino")}" data-dropdown-trigger aria-expanded="false" class="inline-flex items-center gap-1 py-1 hover:text-cinza transition-colors">
              Masculino
              <svg class="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-64">
              <div class="bg-branco border border-areia p-5 rounded-subtle shadow-sm">
                <p class="text-[10px] uppercase tracking-editorial text-cinza mb-3">Joalheria Masculina</p>
                <ul class="space-y-2.5 text-xs normal-case tracking-normal">
                  <li><a href="${link("public/pages/catalogo.html?genero=masculino")}" class="text-preto font-medium hover:underline">Ver linha masculina</a></li>
                  <li><a href="${link("public/produto/conjunto-grumet-masculino/index.html")}" class="text-cinza hover:text-preto transition-colors">Conjunto Grumet</a></li>
                  <li><a href="${link("public/produto/pulseira-grumet-8mm/index.html")}" class="text-cinza hover:text-preto transition-colors">Pulseira Grumet 8mm</a></li>
                  <li><a href="${link("public/produto/pulseira-elo-portugues-masculina/index.html")}" class="text-cinza hover:text-preto transition-colors">Pulseira Elo Masculina</a></li>
                  <li><a href="${link("public/produto/anel-masculino-chapa/index.html")}" class="text-cinza hover:text-preto transition-colors">Anel Masculino Chapa</a></li>
                </ul>
              </div>
            </div>
          </li>
          <li class="relative nav-item-has-dropdown">
            <a href="${link("public/aliancas/index.html")}" data-dropdown-trigger aria-expanded="false" class="inline-flex items-center gap-1 py-1 hover:text-cinza transition-colors">
              Casamento
              <svg class="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-64">
              <div class="bg-branco border border-areia p-5 rounded-subtle shadow-sm">
                <p class="text-[10px] uppercase tracking-editorial text-cinza mb-3">Diga Ellos</p>
                <ul class="space-y-2.5 text-xs normal-case tracking-normal">
                  <li><a href="${link("public/aliancas/index.html")}" class="text-cinza hover:text-preto transition-colors">Alianças Clássicas</a></li>
                  <li><a href="${link("public/aliancas-personalizadas/index.html")}" class="text-preto font-medium hover:underline">Alianças Personalizadas</a></li>
                  <li><a href="${link("public/produto/anel-solitario-zirconia/index.html")}" class="text-cinza hover:text-preto transition-colors">Anel Solitário Zircônia</a></li>
                  <li><a href="${link("public/pages/lojas.html")}" class="text-cinza hover:text-preto transition-colors">Atendimento em São Paulo</a></li>
                </ul>
              </div>
            </div>
          </li>
          <li class="relative nav-item-has-dropdown">
            <a href="${link("public/pages/catalogo.html?ocasiao=presentes")}" data-dropdown-trigger aria-expanded="false" class="inline-flex items-center gap-1 py-1 hover:text-cinza transition-colors">
              Presentes
              <svg class="w-3 h-3 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown-panel absolute right-0 top-full pt-2.5 w-64">
              <div class="bg-branco border border-areia p-5 rounded-subtle shadow-sm">
                <p class="text-[10px] uppercase tracking-editorial text-cinza mb-3">Para celebrar quem você ama</p>
                <ul class="space-y-2.5 text-xs normal-case tracking-normal">
                  <li><a href="${link("public/pages/catalogo.html?ocasiao=presentes")}" class="text-preto font-medium hover:underline">Curadoria de Presentes</a></li>
                  <li><a href="${link("public/produto/colar-coracao-cravejado/index.html")}" class="text-cinza hover:text-preto transition-colors">Colar Coração Cravejado</a></li>
                  <li><a href="${link("public/produto/brinco-arvore-da-vida/index.html")}" class="text-cinza hover:text-preto transition-colors">Brinco Árvore da Vida</a></li>
                  <li><a href="${whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="text-cinza hover:text-preto transition-colors">Ajuda para escolher no WhatsApp</a></li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Barra de Busca Expansível -->
    <div id="search-overlay" class="hidden border-t border-areia bg-branco">
      <div class="container-editorial py-4">
        <form role="search" class="flex items-center gap-3 max-w-2xl mx-auto">
          <label for="global-search-input" class="sr-only">Buscar joias em prata 925</label>
          <svg class="w-4 h-4 text-cinza shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/>
          </svg>
          <input id="global-search-input" type="search" placeholder="Busque por colar, pulseira, aliança, trevo, grumet..." class="w-full bg-transparent text-sm text-preto placeholder:text-cinza focus:outline-none py-1.5">
          <button type="submit" class="text-[11px] uppercase tracking-editorial text-preto hover:opacity-70 px-2">Buscar</button>
          <button type="button" data-close-search aria-label="Fechar busca" class="p-1 text-cinza hover:text-preto">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </form>
        <div id="search-live-results" class="hidden max-w-2xl mx-auto mt-3 pt-3 border-t border-areia space-y-1"></div>
      </div>
    </div>
  </header>

  <!-- Menu Mobile Drawer -->
  <div id="mobile-menu-drawer" class="hidden fixed inset-0 z-50 lg:hidden" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Menu de navegação">
    <div data-close-mobile-menu class="drawer-backdrop fixed inset-0 bg-preto/40 opacity-0"></div>
    <div class="drawer-panel relative z-10 w-[86%] max-w-sm h-full bg-offwhite border-r border-areia flex flex-col -translate-x-full">
      <div class="flex items-center justify-between px-5 py-4 border-b border-areia">
        <span class="font-serif text-lg tracking-brand uppercase text-preto">Ellos Pratas</span>
        <button type="button" data-close-mobile-menu aria-label="Fechar menu" class="p-1.5 text-preto">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <nav aria-label="Menu móvel" class="flex-1 overflow-y-auto px-5 py-4 space-y-1">
        <a href="${link("public/pages/catalogo.html?ordem=lancamentos")}" class="block py-3 border-b border-areia text-xs uppercase tracking-editorial text-preto">Lançamentos</a>
        <div class="border-b border-areia">
          <button type="button" data-mobile-accordion aria-expanded="false" aria-controls="mob-joias" class="w-full flex items-center justify-between py-3 text-xs uppercase tracking-editorial text-preto">
            <span>Joias</span>
            <svg class="w-4 h-4 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div id="mob-joias" class="hidden pb-3 pl-3 space-y-2.5 text-sm text-cinza">
            <a href="${link("public/pages/catalogo.html")}" class="block text-preto font-medium">Todas as joias</a>
            <a href="${link("public/colares/index.html")}" class="block">Colares</a>
            <a href="${link("public/pulseiras/index.html")}" class="block">Pulseiras</a>
            <a href="${link("public/brincos/index.html")}" class="block">Brincos</a>
            <a href="${link("public/chokers/index.html")}" class="block">Chokers</a>
            <a href="${link("public/aneis/index.html")}" class="block">Anéis</a>
          </div>
        </div>
        <a href="${link("public/chokers/index.html")}" class="block py-3 border-b border-areia text-xs uppercase tracking-editorial text-preto">Acessórios</a>
        <a href="${link("public/pages/catalogo.html?genero=masculino")}" class="block py-3 border-b border-areia text-xs uppercase tracking-editorial text-preto">Masculino</a>
        <div class="border-b border-areia">
          <button type="button" data-mobile-accordion aria-expanded="false" aria-controls="mob-casamento" class="w-full flex items-center justify-between py-3 text-xs uppercase tracking-editorial text-preto">
            <span>Casamento</span>
            <svg class="w-4 h-4 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div id="mob-casamento" class="hidden pb-3 pl-3 space-y-2.5 text-sm text-cinza">
            <a href="${link("public/aliancas/index.html")}" class="block">Alianças</a>
            <a href="${link("public/aliancas-personalizadas/index.html")}" class="block text-preto font-medium">Alianças Personalizadas</a>
          </div>
        </div>
        <a href="${link("public/pages/catalogo.html?ocasiao=presentes")}" class="block py-3 border-b border-areia text-xs uppercase tracking-editorial text-preto">Presentes</a>
        <a href="${link("public/pages/lojas.html")}" class="block py-3 border-b border-areia text-xs uppercase tracking-editorial text-cinza">Nossas Lojas</a>
        <a href="${link("public/pages/contato.html")}" class="block py-3 text-xs uppercase tracking-editorial text-cinza">Atendimento</a>
      </nav>
      <div class="p-5 border-t border-areia bg-areia/40 space-y-3">
        <p class="text-[11px] text-cinza">De São Paulo para todo o Brasil</p>
        <a href="${whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary w-full">Atendimento WhatsApp</a>
      </div>
    </div>
  </div>

  <!-- Sacola de Atendimento (WhatsApp Drawer) -->
  <div id="bag-drawer" class="hidden fixed inset-0 z-50" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Sacola de atendimento">
    <div data-close-bag class="drawer-backdrop fixed inset-0 bg-preto/40 opacity-0"></div>
    <div class="drawer-panel fixed right-0 top-0 bottom-0 z-10 w-full max-w-md bg-offwhite border-l border-areia flex flex-col translate-x-full">
      <div class="flex items-center justify-between px-6 py-5 border-b border-areia">
        <div>
          <h2 class="font-serif text-2xl text-preto leading-none">Sua seleção</h2>
          <p class="text-[11px] text-cinza mt-1">Atendimento consultivo via WhatsApp</p>
        </div>
        <button type="button" data-close-bag aria-label="Fechar sacola" class="p-1.5 text-preto hover:opacity-65">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="flex-1 overflow-y-auto px-6">
        <div id="bag-empty-state" class="py-16 text-center">
          <p class="font-serif text-xl text-preto mb-2">Sua sacola está vazia</p>
          <p class="text-xs text-cinza leading-relaxed max-w-xs mx-auto mb-6">
            Selecione as joias que chamaram sua atenção para consultar disponibilidade, medidas e condições diretamente com nossa equipe.
          </p>
          <a href="${link("public/pages/catalogo.html")}" data-close-bag class="btn-outline">Explorar joias</a>
        </div>
        <ul id="bag-items-list" class="divide-y divide-areia"></ul>
      </div>
      <div id="bag-footer" class="hidden p-6 border-t border-areia bg-branco space-y-4">
        <div class="flex items-center justify-between text-sm">
          <span class="text-cinza">Estimativa das peças</span>
          <span id="bag-subtotal" class="font-medium text-preto text-base">R$ 0,00</span>
        </div>
        <p class="text-[11px] text-cinza leading-relaxed">
          Sem cobrança online neste ambiente. Ao clicar abaixo, nossa equipe confirma medidas, estoque e formas de pagamento no WhatsApp oficial.
        </p>
        <a id="bag-whatsapp-cta" href="${whatsappCatalogUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary w-full">
          Enviar seleção pelo WhatsApp
        </a>
      </div>
    </div>
  </div>`;
}
