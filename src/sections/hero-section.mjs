export function renderHeroSection(root = "./") {
  return `
    <!-- Banner Principal Editorial -->
    <section aria-label="Destaque principal" class="relative bg-[#E4DFD8] overflow-hidden">
      <div class="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[640px] flex items-center">
        <picture class="absolute inset-0 w-full h-full">
          <img
            src="${root}src/assets/images/hero-ellos-pratas-joias-prata-925.webp"
            alt="Mulher utilizando anel, colar ponto de luz e pulseira em prata 925 da Ellos Pratas sob luz natural suave"
            width="1600"
            height="1008"
            fetchpriority="high"
            decoding="async"
            class="w-full h-full object-cover object-[72%_25%] sm:object-[65%_25%] lg:object-right"
          >
        </picture>
        <div class="absolute inset-0 bg-gradient-to-r from-[#E6E1DA]/95 via-[#E6E1DA]/75 to-transparent sm:from-[#E6E1DA]/85 sm:via-[#E6E1DA]/35 sm:to-transparent lg:from-[#E6E1DA]/55 lg:via-transparent lg:to-transparent"></div>

        <div class="container-editorial relative z-10 py-14 sm:py-20">
          <div class="max-w-md lg:max-w-lg">
            <img
              src="${root}src/assets/images/logo-ellos-pratas.webp"
              alt="Emblema Ellos Pratas"
              width="112"
              height="112"
              class="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full object-cover border border-preto/20 mb-6 sm:mb-7 shadow-sm"
            >
            <h1 class="font-serif text-[42px] sm:text-[54px] lg:text-[64px] font-normal text-preto leading-[1.04] tracking-[-0.01em]">
              Joias que te<br>fazem brilhar.
            </h1>
            <p class="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm text-preto/75 tracking-wide">
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>
              </svg>
              <span>De São Paulo para todo o Brasil.</span>
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a href="${root}public/pages/catalogo.html" class="btn-primary">
                <span>Comprar agora</span>
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
              </a>
              <a href="${root}public/aliancas-personalizadas/index.html" class="btn-ghost-editorial">
                Alianças personalizadas
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}
