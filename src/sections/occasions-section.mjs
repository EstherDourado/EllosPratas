export function renderOccasionsSection(root = "./") {
  const blocks = [
    {
      href: `${root}public/pages/catalogo.html?ocasiao=presentes`,
      img: `${root}src/assets/images/colar-prata-925-coracao-cravejado.webp`,
      alt: "Colar Coração Cravejado em prata 925 ideal para presentear",
      width: 437,
      height: 547,
      title: "Presentes",
      desc: "Joias para celebrar quem você ama.",
      cta: "Ver presentes"
    },
    {
      href: `${root}public/aliancas/index.html`,
      img: `${root}src/assets/images/alianca-prata-925-personalizada-gravacao.webp`,
      alt: "Alianças personalizadas em prata 925 da linha Diga Ellos",
      width: 800,
      height: 1000,
      title: "Diga Ellos",
      desc: "Alianças e joias para celebrar conexões.",
      cta: "Ver alianças"
    },
    {
      href: `${root}public/pages/catalogo.html?ocasiao=essenciais`,
      img: `${root}src/assets/images/colar-prata-925-circulo-torcido.webp`,
      alt: "Colar minimalista em prata 925 da seleção Joias Essenciais",
      width: 480,
      height: 600,
      title: "Joias essenciais",
      desc: "Peças versáteis para todos os dias.",
      cta: "Ver essenciais"
    }
  ];

  return `
    <!-- Coleções e Ocasiões -->
    <section aria-label="Coleções e ocasiões" class="py-8 sm:py-16 reveal-on-scroll">
      <div class="container-editorial">
        <div class="grid grid-cols-3 border border-areia bg-branco divide-x divide-areia rounded-subtle overflow-hidden">
          ${blocks
            .map(
              (b) => `
          <article class="group flex flex-col">
            <a href="${b.href}" class="block aspect-square sm:aspect-[4/3] overflow-hidden bg-areia/60">
              <img src="${b.img}" alt="${b.alt}" width="${b.width}" height="${b.height}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]">
            </a>
            <div class="p-2.5 sm:p-7 lg:p-8 text-center flex-1 flex flex-col items-center justify-between">
              <div>
                <h2 class="font-serif text-sm sm:text-2xl text-preto leading-tight">${b.title}</h2>
                <p class="text-[10px] sm:text-xs text-cinza mt-1 sm:mt-2 leading-snug sm:leading-relaxed">${b.desc}</p>
              </div>
              <a href="${b.href}" class="inline-flex items-center text-[8.5px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-editorial text-preto border-b border-preto/60 pb-0.5 mt-3 sm:mt-5 hover:border-preto transition-colors">
                ${b.cta}
              </a>
            </div>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </section>`;
}
