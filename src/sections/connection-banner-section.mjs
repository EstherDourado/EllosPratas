export function renderConnectionBannerSection(root = "./") {
  return `
    <!-- Banner de Conexão (Masculino | Centro Preto | Feminino) -->
    <section aria-labelledby="heading-conexao" class="my-6 reveal-on-scroll">
      <div class="grid grid-cols-1 lg:grid-cols-3">
        <a href="${root}public/pages/catalogo.html?genero=masculino" class="group relative block min-h-[300px] sm:min-h-[380px] overflow-hidden bg-preto">
          <img
            src="${root}src/assets/images/pulseira-prata-925-grumet-8mm.webp"
            alt="Pulseira masculina Grumet 8mm em prata 925 sobre pedra escura"
            width="800"
            height="1001"
            loading="lazy"
            class="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
          >
          <span class="absolute bottom-4 left-4 bg-branco/95 text-preto px-3 py-1 text-[10px] uppercase tracking-editorial rounded-subtle">
            Masculino
          </span>
        </a>

        <div class="bg-preto text-branco px-8 sm:px-12 py-14 sm:py-16 flex flex-col justify-center items-start">
          <p class="text-[10px] uppercase tracking-[0.2em] text-prata mb-3">Diga Ellos · Sob medida</p>
          <h2 id="heading-conexao" class="font-serif text-3xl sm:text-4xl font-normal text-branco leading-tight">
            Mais que joias, é sobre conexões.
          </h2>
          <p class="text-xs sm:text-sm text-prata/90 leading-relaxed mt-4 max-w-sm">
            Personalize alianças em prata 925 com gravações especiais e acompanhamento consultivo da nossa equipe em São Paulo para todo o Brasil.
          </p>
          <a href="${root}public/aliancas-personalizadas/index.html" class="inline-flex items-center gap-2.5 mt-8 text-[11px] uppercase tracking-editorial text-branco border-b border-branco/60 pb-1.5 hover:border-branco hover:gap-3.5 transition-all">
            <span>Crie sua aliança</span>
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
          </a>
        </div>

        <a href="${root}public/pages/catalogo.html?genero=feminino" class="group relative block min-h-[300px] sm:min-h-[380px] overflow-hidden bg-areia">
          <img
            src="${root}src/assets/images/editorial-feminino-joias-prata-925.webp"
            alt="Modelo feminina utilizando choker e bracelete em prata 925 em iluminação suave"
            width="1200"
            height="800"
            loading="lazy"
            class="w-full h-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-105"
          >
          <span class="absolute bottom-4 left-4 bg-branco/95 text-preto px-3 py-1 text-[10px] uppercase tracking-editorial rounded-subtle">
            Feminino
          </span>
        </a>
      </div>
    </section>`;
}
