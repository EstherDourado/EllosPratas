/**
 * src/services/whatsapp-service.js
 * Integração isolada com o WhatsApp oficial da Ellos Pratas.
 * Centraliza geração de URLs e mensagens contextualizadas (produto, sacola, contato).
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  function getNumber() {
    return Ellos.config?.channels?.whatsappNumber || "5511920581143";
  }

  function getCatalogUrl() {
    return Ellos.config?.channels?.whatsappCatalogUrl || "https://wa.me/c/5511920581143";
  }

  function buildDirectUrl(message) {
    return "https://wa.me/" + getNumber() + "?text=" + encodeURIComponent(message);
  }

  function buildProductInquiryUrl(product) {
    const siteUrl = Ellos.config?.siteUrl || "https://ellospratas.com.br";
    const productUrl = `${siteUrl}/public/produto/${product.slug}/`;
    const message = `Olá! Tenho interesse na peça ${product.name}. Poderia me passar mais informações? Link: ${productUrl}`;
    return buildDirectUrl(message);
  }

  function buildBagInquiryUrl(items, subtotal) {
    const siteUrl = Ellos.config?.siteUrl || "https://ellospratas.com.br";
    const formatBRL = Ellos.formatters?.formatBRL || ((v) => "R$ " + Number(v).toFixed(2).replace(".", ","));
    const lines = items.map((item) => {
      const priceText =
        item.price !== null && item.price !== undefined && Number.isFinite(Number(item.price))
          ? formatBRL(item.price)
          : "sob consulta";
      return `• ${item.qty}x ${item.name} (${priceText}) — ${siteUrl}/public/produto/${item.slug}/`;
    });
    const hasUnpriced = items.some((i) => i.price === null || i.price === undefined);
    const totalLine =
      subtotal > 0
        ? `\n\nTotal estimado: ${formatBRL(subtotal)}${hasUnpriced ? " (+ peças sob consulta)" : ""}`
        : "";
    const message =
      "Olá, Ellos Pratas! Gostaria de consultar disponibilidade e valores para as seguintes peças:\n\n" +
      lines.join("\n") +
      totalLine +
      "\nPoderia me passar mais informações?";
    return buildDirectUrl(message);
  }

  function buildContactInquiryUrl({ nome, email, assunto, mensagem }) {
    const fullMsg = `Olá, Ellos Pratas! Meu nome é ${nome} (${email}).\nAssunto: ${assunto}\n\nMensagem:\n${mensagem}`;
    return buildDirectUrl(fullMsg);
  }

  Ellos.whatsappService = {
    getCatalogUrl,
    buildDirectUrl,
    buildProductInquiryUrl,
    buildBagInquiryUrl,
    buildContactInquiryUrl
  };
})(window);
