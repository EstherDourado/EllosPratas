/**
 * src/utils/formatters.js
 * Funções auxiliares puras para formatação, sanitização e resolução de caminhos.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  function getRootPrefix() {
    return document.documentElement.getAttribute("data-root") || "./";
  }

  function formatBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function escapeText(value) {
    return String(value || "").replace(/[<>&"]/g, "");
  }

  Ellos.formatters = {
    getRootPrefix,
    formatBRL,
    escapeText
  };
})(window);
