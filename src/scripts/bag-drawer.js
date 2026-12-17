/**
 * src/scripts/bag-drawer.js
 * Sacola de atendimento consultivo (sem simulação de checkout): gerencia peças selecionadas
 * e delega a montagem da mensagem ao WhatsAppService.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});
  const BAG_KEY = "ellos_pratas_bag_v1";

  function loadBag() {
    const items = Ellos.storageService?.getJson(BAG_KEY, []);
    return Array.isArray(items) ? items : [];
  }

  function saveBag(items) {
    Ellos.storageService?.setJson(BAG_KEY, items);
  }

  function updateBadges() {
    const count = loadBag().reduce((sum, item) => sum + (item.qty || 1), 0);
    document.querySelectorAll("[data-bag-count]").forEach((badge) => {
      badge.textContent = String(count);
      badge.classList.toggle("hidden", count === 0);
    });
  }

  function renderDrawer() {
    const listEl = document.getElementById("bag-items-list");
    const emptyEl = document.getElementById("bag-empty-state");
    const footerEl = document.getElementById("bag-footer");
    const subtotalEl = document.getElementById("bag-subtotal");
    const whatsappBtn = document.getElementById("bag-whatsapp-cta");
    if (!listEl || !emptyEl || !footerEl) return;

    const items = loadBag();
    const root = Ellos.formatters?.getRootPrefix() || "./";
    const formatBRL = Ellos.formatters?.formatBRL || ((v) => "R$ " + Number(v).toFixed(2).replace(".", ","));

    if (!items.length) {
      listEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
      footerEl.classList.add("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    footerEl.classList.remove("hidden");

    let subtotal = 0;
    let hasUnpriced = false;
    listEl.innerHTML = items
      .map((item) => {
        const hasPrice = item.price !== null && item.price !== undefined && Number.isFinite(Number(item.price));
        if (hasPrice) {
          subtotal += Number(item.price) * Number(item.qty || 1);
        } else {
          hasUnpriced = true;
        }
        const imgSrc = item.image.startsWith("http") ? item.image : root + item.image;
        const productHref = root + "public/produto/" + item.slug + "/index.html";
        return `
          <li class="flex gap-4 py-4 border-b border-areia" data-bag-slug="${item.slug}">
            <a href="${productHref}" class="shrink-0 w-16 h-20 bg-areia/60 overflow-hidden rounded-subtle">
              <img src="${imgSrc}" alt="${item.name}" class="w-full h-full object-cover" width="64" height="80" loading="lazy">
            </a>
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <a href="${productHref}" class="font-serif text-base text-preto leading-snug hover:underline truncate">${item.name}</a>
                <button type="button" data-bag-remove="${item.slug}" aria-label="Remover ${item.name}" class="text-cinza hover:text-preto p-1 transition-colors">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
              </div>
              <p class="text-xs text-cinza mt-1">${hasPrice ? formatBRL(item.price) : "Valor sob consulta"}</p>
              <div class="flex items-center gap-3 mt-2.5">
                <div class="inline-flex items-center border border-prata rounded-subtle">
                  <button type="button" data-bag-dec="${item.slug}" aria-label="Diminuir quantidade de ${item.name}" class="px-2.5 py-1 text-xs text-preto hover:bg-areia transition-colors">−</button>
                  <span class="px-2 text-xs text-preto min-w-[1.5rem] text-center">${item.qty}</span>
                  <button type="button" data-bag-inc="${item.slug}" aria-label="Aumentar quantidade de ${item.name}" class="px-2.5 py-1 text-xs text-preto hover:bg-areia transition-colors">+</button>
                </div>
              </div>
            </div>
          </li>
        `;
      })
      .join("");

    if (subtotalEl) {
      if (subtotal > 0 && hasUnpriced) {
        subtotalEl.textContent = `${formatBRL(subtotal)} + sob consulta`;
      } else if (subtotal > 0) {
        subtotalEl.textContent = formatBRL(subtotal);
      } else {
        subtotalEl.textContent = "Sob consulta";
      }
    }
    if (whatsappBtn && Ellos.whatsappService) {
      whatsappBtn.href = Ellos.whatsappService.buildBagInquiryUrl(items, subtotal);
    }
  }

  function openDrawer() {
    const drawer = document.getElementById("bag-drawer");
    if (!drawer) return;
    renderDrawer();
    drawer.classList.remove("hidden");
    requestAnimationFrame(() => {
      drawer.querySelector(".drawer-backdrop")?.classList.remove("opacity-0");
      drawer.querySelector(".drawer-panel")?.classList.remove("translate-x-full");
    });
    document.body.style.overflow = "hidden";
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const drawer = document.getElementById("bag-drawer");
    if (!drawer) return;
    drawer.querySelector(".drawer-backdrop")?.classList.add("opacity-0");
    drawer.querySelector(".drawer-panel")?.classList.add("translate-x-full");
    document.body.style.overflow = "";
    drawer.setAttribute("aria-hidden", "true");
    setTimeout(() => drawer.classList.add("hidden"), 320);
  }

  const bagApi = {
    add(product) {
      const items = loadBag();
      const existing = items.find((i) => i.slug === product.slug);
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
      } else {
        const parsedPrice =
          product.price !== "" && product.price !== null && product.price !== undefined && Number.isFinite(Number(product.price))
            ? Number(product.price)
            : null;
        items.push({
          slug: product.slug,
          name: product.name,
          price: parsedPrice,
          image: product.image,
          qty: 1
        });
      }
      saveBag(items);
      updateBadges();
      renderDrawer();
      Ellos.uiFeedback?.showToast(`"${product.name}" adicionada à sacola de atendimento.`);
      Ellos.analyticsService?.trackEvent("add_to_bag", { item_name: product.name });
    },
    updateQty(slug, delta) {
      const updated = loadBag()
        .map((i) => (i.slug === slug ? { ...i, qty: (i.qty || 1) + delta } : i))
        .filter((i) => i.qty > 0);
      saveBag(updated);
      updateBadges();
      renderDrawer();
    },
    remove(slug) {
      saveBag(loadBag().filter((i) => i.slug !== slug));
      updateBadges();
      renderDrawer();
    },
    open: openDrawer,
    close: closeDrawer
  };

  Ellos.bag = bagApi;

  document.addEventListener("DOMContentLoaded", () => {
    updateBadges();

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-bag]")) {
        e.preventDefault();
        openDrawer();
      } else if (e.target.closest("[data-close-bag]")) {
        e.preventDefault();
        closeDrawer();
      } else if (e.target.closest("[data-add-to-bag]")) {
        e.preventDefault();
        const btn = e.target.closest("[data-add-to-bag]");
        bagApi.add({
          slug: btn.dataset.slug,
          name: btn.dataset.name,
          price: btn.dataset.price,
          image: btn.dataset.image
        });
      } else if (e.target.closest("[data-bag-remove]")) {
        bagApi.remove(e.target.closest("[data-bag-remove]").dataset.bagRemove);
      } else if (e.target.closest("[data-bag-inc]")) {
        bagApi.updateQty(e.target.closest("[data-bag-inc]").dataset.bagInc, 1);
      } else if (e.target.closest("[data-bag-dec]")) {
        bagApi.updateQty(e.target.closest("[data-bag-dec]").dataset.bagDec, -1);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  });
})(window);
