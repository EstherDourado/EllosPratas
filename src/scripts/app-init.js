/**
 * src/scripts/app-init.js
 * Inicialização global: barra promocional configurável, reveal suave ao rolar e aviso LGPD.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  function initPromoBar() {
    const promoEls = document.querySelectorAll("[data-promo-text]");
    const promo = Ellos.config?.promo;
    if (!promoEls.length || !promo) return;

    const formattedValue = promo.freeShippingThreshold.toLocaleString("pt-BR");
    const text =
      promo.customMessage ||
      `Frete grátis acima de R$ ${formattedValue} · ${promo.pixDiscountPercent}% OFF no Pix`;
    promoEls.forEach((el) => {
      el.textContent = text;
    });
  }

  function initScrollReveal() {
    const prefersReduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (!targets.length) return;

    if (prefersReduced || !("IntersectionObserver" in global)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-enabled");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "100px 0px 80px 0px", threshold: 0.01 }
    );

    const revealVisible = () => {
      let remaining = 0;
      targets.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < global.innerHeight + 120) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        } else {
          remaining++;
        }
      });
      if (remaining === 0) {
        global.removeEventListener("scroll", revealVisible);
      }
    };

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < global.innerHeight + 60) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    global.addEventListener("scroll", revealVisible, { passive: true });
    global.addEventListener("hashchange", revealVisible);
  }

  function initPrivacyNotice() {
    const key = "ellos_lgpd_notice_v1";
    const storage = Ellos.storageService;
    if (storage?.getFlag(key)) return;

    const root = Ellos.formatters?.getRootPrefix() || "./";
    const banner = document.createElement("aside");
    banner.setAttribute("aria-label", "Aviso de privacidade");
    banner.className =
      "fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-40 bg-branco border border-prata p-4 sm:p-5 rounded-subtle";
    banner.innerHTML = `
      <p class="text-xs text-cinza leading-relaxed">
        Utilizamos armazenamento local apenas para manter sua sacola de atendimento e preferências de navegação, em conformidade com a LGPD. Consulte nossa
        <a href="${root}public/pages/politica-de-privacidade.html" class="text-preto underline hover:opacity-75">Política de Privacidade</a>.
      </p>
      <div class="mt-3 flex items-center gap-3">
        <button type="button" id="accept-lgpd-notice" class="bg-preto text-branco px-4 py-2 text-[10px] uppercase tracking-editorial rounded-subtle hover:opacity-85 transition-opacity">
          Entendi
        </button>
      </div>
    `;
    document.body.appendChild(banner);
    banner.querySelector("#accept-lgpd-notice")?.addEventListener("click", () => {
      storage?.setFlag(key);
      banner.remove();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPromoBar();
    initScrollReveal();
    initPrivacyNotice();
  });
})(window);
