/**
 * src/scripts/site-navigation.js
 * Navegação desktop (dropdowns acessíveis), menu mobile deslizante e borda dinâmica do cabeçalho.
 */
(function () {
  "use strict";

  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("border-prata", window.scrollY > 12);
      header.classList.toggle("border-areia", window.scrollY <= 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initDesktopDropdowns() {
    const dropdownItems = document.querySelectorAll(".nav-item-has-dropdown");
    if (!dropdownItems.length) return;

    const closeAll = () => {
      dropdownItems.forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector("[data-dropdown-trigger]")?.setAttribute("aria-expanded", "false");
      });
    };

    dropdownItems.forEach((item) => {
      const trigger = item.querySelector("[data-dropdown-trigger]");
      if (!trigger) return;

      trigger.addEventListener("click", (e) => {
        if (trigger.tagName === "BUTTON") {
          e.preventDefault();
          const isOpen = item.classList.contains("is-open");
          closeAll();
          if (!isOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
          }
        }
      });

      item.addEventListener("mouseenter", () => trigger.setAttribute("aria-expanded", "true"));
      item.addEventListener("mouseleave", () => {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-item-has-dropdown")) closeAll();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });
  }

  function initMobileMenu() {
    const drawer = document.getElementById("mobile-menu-drawer");
    const openButtons = document.querySelectorAll("[data-open-mobile-menu]");
    const closeButtons = document.querySelectorAll("[data-close-mobile-menu]");
    if (!drawer) return;

    function openMenu() {
      drawer.classList.remove("hidden");
      requestAnimationFrame(() => {
        drawer.querySelector(".drawer-backdrop")?.classList.remove("opacity-0");
        drawer.querySelector(".drawer-panel")?.classList.remove("-translate-x-full");
      });
      document.body.style.overflow = "hidden";
      drawer.setAttribute("aria-hidden", "false");
      openButtons.forEach((btn) => btn.setAttribute("aria-expanded", "true"));
    }

    function closeMenu() {
      drawer.querySelector(".drawer-backdrop")?.classList.add("opacity-0");
      drawer.querySelector(".drawer-panel")?.classList.add("-translate-x-full");
      document.body.style.overflow = "";
      drawer.setAttribute("aria-hidden", "true");
      openButtons.forEach((btn) => btn.setAttribute("aria-expanded", "false"));
      setTimeout(() => drawer.classList.add("hidden"), 320);
    }

    openButtons.forEach((btn) => btn.addEventListener("click", openMenu));
    closeButtons.forEach((btn) => btn.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.classList.contains("hidden")) closeMenu();
    });

    drawer.querySelectorAll("[data-mobile-accordion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("hidden", expanded);
        btn.querySelector("svg")?.classList.toggle("rotate-180", !expanded);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initDesktopDropdowns();
    initMobileMenu();
  });
})();
