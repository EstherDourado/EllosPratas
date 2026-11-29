# Ellos Pratas — E-commerce Editorial em Prata 925

> **"Joias que te fazem brilhar."** — De São Paulo para todo o Brasil.

E-commerce estático / JAMstack desenvolvido com **HTML5 semântico, CSS3 + Tailwind CSS compilado, JavaScript puro (Vanilla JS), JSON-LD estático e imagens otimizadas em WebP**, organizado por domínio e responsabilidade.

## Arquitetura do Projeto

Raiz limpa contendo apenas arquivos de entrada e configuração, com todo o código-fonte isolado em `src/` e os arquivos estáticos públicos em `public/`:

```text
/
├── .gitignore
├── index.html                        # Ponto de entrada principal (Home)
├── package.json
├── tailwind.config.js
├── README.md
├── public/                           # Arquivos servidos diretamente e páginas estáticas geradas
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── site.webmanifest
│   ├── google-merchant-feed.xml
│   ├── styles/
│   │   └── main.css                  # Tailwind CSS compilado e minificado
│   ├── pages/                        # Catálogo, lojas, contato e páginas institucionais/LGPD
│   ├── produto/<slug>/index.html     # 16 páginas individuais estáticas com JSON-LD Product
│   └── <categoria>/index.html        # Páginas dedicadas por categoria (colares, pulseiras, etc.)
└── src/                              # Código-fonte organizado por domínio/responsabilidade
    ├── assets/
    │   ├── images/                   # Fotografias WebP otimizadas (kebab-case)
    │   └── icons/                    # Ícones PNG/PWA
    ├── build/
    │   └── build-site.mjs            # Orquestrador de geração das páginas e SEO
    ├── components/                   # Blocos reutilizáveis de interface
    │   ├── document-head.mjs
    │   ├── site-header.mjs
    │   ├── site-footer.mjs
    │   ├── product-card.mjs
    │   └── index.mjs
    ├── sections/                     # Seções modulares da landing page
    │   ├── hero-section.mjs
    │   ├── benefits-section.mjs
    │   ├── categories-section.mjs
    │   ├── featured-products-section.mjs
    │   ├── occasions-section.mjs
    │   ├── collections-section.mjs
    │   ├── connection-banner-section.mjs
    │   ├── faq-section.mjs
    │   └── index.mjs
    ├── pages/                        # Construtores das páginas completas
    │   ├── home-page.mjs
    │   ├── catalog-page.mjs
    │   ├── product-detail-page.mjs
    │   ├── product-template-page.mjs
    │   ├── stores-page.mjs
    │   ├── contact-page.mjs
    │   ├── legal-pages.mjs
    │   └── index.mjs
    ├── data/                         # Dados estruturados (substituem banco simples)
    │   ├── site-config.json          # Marca, promo bar, domínio, canais e lojas físicas
    │   ├── categories.json           # Categorias e SEO
    │   ├── products.json             # Base de 16 joias em Prata 925
    │   └── faq.json                  # Perguntas frequentes (Home e Produto)
    ├── services/                     # Integrações externas isoladas
    │   ├── site-config.js            # Configuração de runtime no navegador
    │   ├── whatsapp-service.js       # Geração de links e mensagens WhatsApp
    │   ├── catalog-service.js        # Acesso aos dados do catálogo (pronto p/ CMS/API)
    │   ├── storage-service.js        # Persistência local (sacola e LGPD)
    │   ├── analytics-service.js      # Ponto único de integração GA4 / eventos
    │   └── seo-schemas.mjs           # JSON-LD, robots.txt, sitemap.xml, llms.txt e Merchant feed
    ├── styles/                       # Tokens e estilos por responsabilidade
    │   ├── tokens.css                # Variáveis globais de cor, tipografia e easing
    │   ├── base.css                  # Reset, tipografia editorial, foco e seleção
    │   ├── components.css            # Botões, cards, badges, filtros e scrollbars
    │   ├── animations.css            # Reveal suave, drawers, FAQ e prefers-reduced-motion
    │   └── main.css                  # Ponto de entrada Tailwind
    ├── utils/                        # Funções auxiliares reutilizáveis
    │   ├── formatters.js             # Formatação BRL, sanitização e prefixo de rota
    │   ├── ui-feedback.js            # Toast discreto
    │   └── html-helpers.mjs          # Utilitários puros de build
    └── scripts/                      # Comportamento de UI por funcionalidade
        ├── app-init.js               # Barra promocional, scroll reveal e aviso LGPD
        ├── site-navigation.js        # Dropdowns desktop e menu mobile
        ├── bag-drawer.js             # Sacola de atendimento WhatsApp
        ├── global-search.js          # Busca instantânea no cabeçalho
        ├── catalog-filters.js        # Filtros, busca local, ordenação e paginação
        ├── product-gallery.js        # Galeria de produto e template dinâmico
        └── contact-form.js           # Validação e envio do formulário de contato
```

## Personalização Rápida

1. **Domínio, promoções e dados pendentes das lojas**: edite `src/data/site-config.json` e `src/services/site-config.js`, depois rode `npm run build`.
2. **Produtos e categorias**: edite `src/data/products.json` ou `src/data/categories.json` e rode `npm run build` para regenerar automaticamente todas as páginas estáticas, o `sitemap.xml`, o `llms.txt` e o feed do Google Merchant Center.
3. **Integrações externas (WhatsApp, Analytics ou CMS headless)**: basta alterar o arquivo correspondente dentro de `src/services/`.

## Comandos

```bash
# Gerar todas as páginas estáticas e compilar o Tailwind CSS minificado
npm run build

# Observar alterações de estilo durante o desenvolvimento
npm run watch:css
```
