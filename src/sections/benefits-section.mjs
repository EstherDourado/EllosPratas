export function renderBenefitsSection() {
  return `
    <!-- Benefícios -->
    <section aria-label="Diferenciais Ellos Pratas" class="bg-areia/60 border-y border-areia">
      <div class="container-editorial py-8 sm:py-9">
        <ul class="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          <li class="flex flex-col items-center gap-2">
            <svg class="w-5 h-5 text-preto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
              <path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20"/>
            </svg>
            <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto">Prata 925</h2>
            <p class="text-[11px] text-cinza max-w-[200px]">Qualidade e autenticidade em cada peça</p>
          </li>
          <li class="flex flex-col items-center gap-2">
            <svg class="w-5 h-5 text-preto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
              <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7v-7Z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/>
            </svg>
            <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto">Envio seguro</h2>
            <p class="text-[11px] text-cinza max-w-[200px]">Entregas de São Paulo para todo o Brasil</p>
          </li>
          <li class="flex flex-col items-center gap-2">
            <svg class="w-5 h-5 text-preto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
              <path d="M12 3 4 6v6c0 5 3.4 8.2 8 9 4.6-.8 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>
            </svg>
            <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto">Produtos garantidos</h2>
            <p class="text-[11px] text-cinza max-w-[200px]">Informações transparentes sobre os produtos</p>
          </li>
          <li class="flex flex-col items-center gap-2">
            <svg class="w-5 h-5 text-preto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
              <path d="M12 20.5s-7-4.5-9-9.2C1.6 7.8 4.2 4.5 7.5 4.5c2 0 3.5 1.1 4.5 2.5 1-1.4 2.5-2.5 4.5-2.5 3.3 0 5.9 3.3 4.5 6.8-2 4.7-9 9.2-9 9.2Z"/>
            </svg>
            <h2 class="font-sans text-[11px] font-medium uppercase tracking-editorial text-preto">Atendimento especializado</h2>
            <p class="text-[11px] text-cinza max-w-[200px]">Suporte consultivo no WhatsApp e lojas físicas</p>
          </li>
        </ul>
      </div>
    </section>`;
}
