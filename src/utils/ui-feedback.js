/**
 * src/utils/ui-feedback.js
 * Notificações discretas (toast) e aviso de privacidade LGPD.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});
  let toastTimer = null;

  function showToast(message) {
    let toast = document.getElementById("ellos-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ellos-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.className =
        "fixed bottom-5 right-5 z-50 bg-preto text-branco px-5 py-3.5 text-xs tracking-wide rounded-subtle border border-prata/30 opacity-0 translate-y-2 pointer-events-none transition-all duration-300";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    requestAnimationFrame(() => {
      toast.classList.remove("opacity-0", "translate-y-2");
      toast.classList.add("opacity-100", "translate-y-0");
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      toast.classList.remove("opacity-100", "translate-y-0");
    }, 2800);
  }

  Ellos.uiFeedback = {
    showToast
  };
})(window);
