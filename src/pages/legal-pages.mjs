import { escapeHtml, writeOut } from "../utils/html-helpers.mjs";
import { getBreadcrumbSchema, getOrganizationSchema } from "../services/seo-schemas.mjs";
import {
  renderDocumentHead,
  renderSiteHeader,
  renderSiteFooter,
  renderScripts
} from "../components/index.mjs";

function renderLegalDocument({ siteConfig, outPath, canonicalPath, title, description, eyebrow, h1, sections }) {
  const root = "../../";
  const schemas = [
    getOrganizationSchema(siteConfig),
    getBreadcrumbSchema(siteConfig, [
      { name: "Início", path: "/" },
      { name: h1, path: canonicalPath }
    ])
  ];

  const html = `${renderDocumentHead({
    siteConfig,
    title,
    description,
    canonicalPath,
    root,
    schemas
  })}
<body class="min-h-screen flex flex-col bg-offwhite text-preto">
${renderSiteHeader(siteConfig, root)}

  <main id="conteudo-principal" class="flex-1 py-10 sm:py-16">
    <article class="container-editorial max-w-3xl">
      <nav aria-label="Breadcrumb" class="mb-6 text-[10px] uppercase tracking-[0.14em] text-cinza flex items-center gap-2">
        <a href="${root}index.html" class="hover:text-preto">Início</a>
        <span aria-hidden="true">/</span>
        <span class="text-preto" aria-current="page">${escapeHtml(h1)}</span>
      </nav>

      <header class="pb-8 border-b border-areia mb-10">
        <p class="text-[10px] uppercase tracking-[0.18em] text-cinza mb-2">${escapeHtml(eyebrow)}</p>
        <h1 class="font-serif text-4xl sm:text-5xl font-normal text-preto leading-tight">${escapeHtml(h1)}</h1>
        <p class="text-xs text-cinza mt-3">Última atualização: novembro de 2026 · Documento institucional sujeito à revisão operacional da Ellos Pratas.</p>
      </header>

      <div class="space-y-9 text-sm text-cinza leading-relaxed">
        ${sections
          .map(
            (s) => `
        <section${s.id ? ` id="${s.id}"` : ""} class="space-y-3">
          <h2 class="font-serif text-2xl text-preto font-normal">${escapeHtml(s.heading)}</h2>
          ${s.paragraphs.map((p) => `<p>${p}</p>`).join("\n")}
        </section>`
          )
          .join("\n")}
      </div>
    </article>
  </main>

${renderSiteFooter(siteConfig, root)}
${renderScripts(root)}
</body>
</html>`;

  writeOut(outPath, html);
}

export function buildLegalPages({ siteConfig }) {
  renderLegalDocument({
    siteConfig,
    outPath: "public/pages/trocas-e-devolucoes.html",
    canonicalPath: "/public/pages/trocas-e-devolucoes.html",
    title: "Informações de Entrega, Trocas e Devoluções | Ellos Pratas",
    description:
      "Saiba como funcionam os envios de São Paulo para todo o Brasil e as orientações de troca e devolução na Ellos Pratas.",
    eyebrow: "Transparência e atendimento",
    h1: "Entrega, Trocas e Devoluções",
    sections: [
      {
        id: "entregas",
        heading: "1. Informações de entrega",
        paragraphs: [
          "A Ellos Pratas realiza envios a partir de São Paulo (SP) para todo o Brasil. O prazo estimado de postagem, a transportadora disponível e o valor do frete são informados com clareza pela nossa equipe durante o atendimento pelo WhatsApp oficial, conforme o CEP de destino.",
          "Condições promocionais de frete — como faixas de frete grátis exibidas na barra superior — podem ser atualizadas periodicamente e são sempre confirmadas antes da conclusão do pedido."
        ]
      },
      {
        id: "arrependimento",
        heading: "2. Direito de arrependimento em compras à distância",
        paragraphs: [
          "Em conformidade com o artigo 49 do Código de Defesa do Consumidor, em compras realizadas fora do estabelecimento comercial (como atendimento online), o cliente pode solicitar a desistência em até 7 (sete) dias corridos após o recebimento da joia.",
          "Para análise, a peça deve ser devolvida sem sinais de uso inadequado, preservando sua embalagem e eventuais itens que a acompanhem."
        ]
      },
      {
        id: "trocas",
        heading: "3. Solicitação de troca e peças personalizadas",
        paragraphs: [
          "Para solicitar troca por numeração ou esclarecer dúvidas sobre defeitos de fabricação, entre em contato pelo nosso WhatsApp oficial informando os dados do pedido e fotos da peça.",
          "No caso de alianças personalizadas com gravação ou encomendas sob medida, as condições específicas de ajuste e troca são informadas previamente durante o atendimento consultivo antes do início da produção."
        ]
      },
      {
        id: "cuidados",
        heading: "4. Características naturais da Prata 925",
        paragraphs: [
          "A oxidação superficial é uma reação natural da prata 925 em contato com o ar, umidade, suor ou produtos cosméticos, não caracterizando defeito do metal. A limpeza adequada restaura facilmente o brilho original da joia.",
          "<em>Nota operacional: prazos internos adicionais ou políticas comerciais complementares devem ser confirmados pela administração da Ellos Pratas antes da publicação definitiva.</em>"
        ]
      }
    ]
  });

  renderLegalDocument({
    siteConfig,
    outPath: "public/pages/politica-de-privacidade.html",
    canonicalPath: "/public/pages/politica-de-privacidade.html",
    title: "Política de Privacidade e LGPD | Ellos Pratas",
    description:
      "Entenda como a Ellos Pratas trata dados pessoais, armazenamento local e privacidade em conformidade com a LGPD (Lei nº 13.709/2018).",
    eyebrow: "Segurança e LGPD",
    h1: "Política de Privacidade",
    sections: [
      {
        id: "compromisso",
        heading: "1. Compromisso com a proteção de dados",
        paragraphs: [
          "A Ellos Pratas valoriza a privacidade de seus clientes e visitantes e atua em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).",
          "Este site institucional e catálogo digital não coleta nem armazena dados sensíveis de cartões de crédito, senhas bancárias ou informações financeiras."
        ]
      },
      {
        id: "dados-coletados",
        heading: "2. Dados fornecidos voluntariamente",
        paragraphs: [
          "Quando você entra em contato pelo WhatsApp oficial ou preenche o formulário de atendimento, os dados informados (como nome, e-mail e mensagem) são utilizados exclusivamente para responder à sua solicitação, informar disponibilidade de joias, calcular entregas e conduzir o atendimento comercial."
        ]
      },
      {
        id: "armazenamento-local",
        heading: "3. Cookies e armazenamento local",
        paragraphs: [
          "Utilizamos o armazenamento local do navegador (<code>localStorage</code>) estritamente para funcionalidades essenciais, como manter os itens adicionados à sua sacola de atendimento e registrar sua ciência sobre este aviso de privacidade.",
          "Ferramentas de análise de tráfego (como Google Analytics 4 ou Google Search Console), quando ativadas na hospedagem final, deverão respeitar as configurações de privacidade e consentimento aplicáveis."
        ]
      },
      {
        id: "direitos",
        heading: "4. Direitos do titular",
        paragraphs: [
          "Você pode solicitar, a qualquer momento, informações sobre o tratamento de seus dados, correção de informações incompletas ou exclusão de registros mantidos em nossos canais de atendimento, entrando em contato pelo canal oficial de atendimento da Ellos Pratas."
        ]
      }
    ]
  });

  renderLegalDocument({
    siteConfig,
    outPath: "public/pages/termos-de-uso.html",
    canonicalPath: "/public/pages/termos-de-uso.html",
    title: "Termos de Uso | Ellos Pratas",
    description:
      "Termos e condições gerais de navegação e utilização do catálogo online da Ellos Pratas.",
    eyebrow: "Institucional",
    h1: "Termos de Uso",
    sections: [
      {
        id: "aceitacao",
        heading: "1. Objeto e aceitação",
        paragraphs: [
          "Ao acessar e navegar pelo site da Ellos Pratas, você concorda com estes Termos de Uso. O site tem como objetivo apresentar nossas coleções de joias em prata 925, informações sobre nossas lojas físicas em São Paulo e facilitar o contato com nossa equipe de atendimento."
        ]
      },
      {
        id: "produtos-precos",
        heading: "2. Informações sobre produtos, preços e disponibilidade",
        paragraphs: [
          "Buscamos manter fotografias, descrições, especificações e valores sempre atualizados e fiéis às peças. Por se tratar de atendimento consultivo via WhatsApp e lojas físicas, a disponibilidade imediata de estoque, numerações e condições vigentes de pagamento são confirmadas pela equipe antes da conclusão de qualquer pedido."
        ]
      },
      {
        id: "propriedade-intelectual",
        heading: "3. Propriedade intelectual",
        paragraphs: [
          "A marca Ellos Pratas, o logotipo, o slogan 'Joias que te fazem brilhar.', os textos editoriais e o layout deste site são protegidos pela legislação aplicável, sendo vedada a reprodução comercial não autorizada."
        ]
      },
      {
        id: "links-externos",
        heading: "4. Links para canais oficiais e terceiros",
        paragraphs: [
          "Este site contém links diretos para nossos canais oficiais no WhatsApp, Instagram e serviços de mapas. Ao acessar plataformas externas, aplicam-se também os termos e políticas de privacidade dos respectivos provedores."
        ]
      }
    ]
  });
}
