/**
 * src/services/analytics-service.js
 * Ponto único para integração futura com Google Analytics 4 (gtag) ou Tag Manager.
 * Nenhum dado pessoal sensível é coletado; dispara eventos apenas se gtag estiver ativo.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  function trackEvent(eventName, params = {}) {
    if (typeof global.gtag === "function") {
      global.gtag("event", eventName, params);
    }
  }

  Ellos.analyticsService = {
    trackEvent
  };
})(window);
