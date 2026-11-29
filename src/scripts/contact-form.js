/**
 * src/scripts/contact-form.js
 * Validação do formulário de contato e encaminhamento estruturado via WhatsAppService.
 */
(function (global) {
  "use strict";

  const Ellos = (global.Ellos = global.Ellos || {});

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("ellos-contact-form");
    if (!form) return;

    const statusBox = document.getElementById("contact-form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = form.querySelector("#contato-nome")?.value.trim() || "";
      const email = form.querySelector("#contato-email")?.value.trim() || "";
      const assunto = form.querySelector("#contato-assunto")?.value.trim() || "Atendimento";
      const mensagem = form.querySelector("#contato-mensagem")?.value.trim() || "";
      const consent = form.querySelector("#contato-lgpd")?.checked;

      const errors = [];
      if (nome.length < 2) errors.push("Informe seu nome completo.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Informe um e-mail válido.");
      if (mensagem.length < 10) errors.push("Escreva uma mensagem com pelo menos 10 caracteres.");
      if (!consent) errors.push("Confirme a ciência da Política de Privacidade.");

      if (errors.length) {
        if (statusBox) {
          statusBox.className = "mt-4 p-4 border border-preto bg-areia/60 text-xs text-preto";
          statusBox.innerHTML =
            "<strong class='block mb-1 uppercase tracking-wider'>Verifique os campos:</strong>" +
            errors.map((err) => `<div>• ${err}</div>`).join("");
          statusBox.classList.remove("hidden");
        }
        return;
      }

      const url = Ellos.whatsappService.buildContactInquiryUrl({
        nome,
        email,
        assunto,
        mensagem
      });

      if (statusBox) {
        statusBox.className = "mt-4 p-4 border border-prata bg-branco text-xs text-preto";
        statusBox.innerHTML = `
          <p class="font-medium uppercase tracking-wider mb-1">Mensagem pronta para envio</p>
          <p class="text-cinza mb-3">Para garantir atendimento ágil e seguro, sua solicitação será aberta no WhatsApp oficial da Ellos Pratas.</p>
          <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-primary">Abrir conversa no WhatsApp</a>
        `;
        statusBox.classList.remove("hidden");
      }

      Ellos.analyticsService?.trackEvent("contact_form_whatsapp", { subject: assunto });
      global.open(url, "_blank", "noopener,noreferrer");
    });
  });
})(window);
