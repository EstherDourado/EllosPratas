/**
 * src/services/site-config.js
 * Configurações centrais consumidas no cliente (espelho de src/data/site-config.json).
 * Altere valores promocionais ou canais oficiais em um único lugar.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  Ellos.config = {
    brandName: "Ellos Pratas",
    slogan: "Joias que te fazem brilhar.",
    positioning: "De São Paulo para todo o Brasil.",
    siteUrl: "https://ellospratas.com.br",
    channels: {
      whatsappNumber: "5511920581143",
      whatsappCatalogUrl: "https://wa.me/c/5511920581143",
      instagramHandle: "@ellospratas_",
      instagramUrl: "https://www.instagram.com/ellospratas_/"
    },
    promo: {
      freeShippingThreshold: 299,
      pixDiscountPercent: 5,
      customMessage: null
    }
  };
})(window);
