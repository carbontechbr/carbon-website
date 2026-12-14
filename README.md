# Carbon Tech · site

Site institucional estático (HTML, CSS e JS puros), publicado no Netlify. **Não há build**: o Netlify publica a pasta `site/` como está (`netlify.toml`).

## Estrutura

```text
site/
├── index.html          # página em português  →  /
├── en/index.html       # página em inglês     →  /en/
├── privacidade.html    # política de privacidade (só PT) → /privacidade
├── 404.html            # 404 em PT   (en/404.html = 404 em EN, servido em /en/*)
├── styles.css  main.js  analytics.js
├── assets/             # logos, fotos do time, og-image, favicons
├── _headers            # cabeçalhos de segurança e cache (Netlify)
├── sitemap.xml  robots.txt
└── favicon.ico, site.webmanifest, browserconfig.xml, ícones (raiz)
netlify.toml            # publish = "site"
docs/                   # orientações para quem gera/edita o site
```

## Rodar localmente

Qualquer servidor estático serve, por exemplo: `cd site && python3 -m http.server 8000` (http://localhost:8000).
Para simular o Netlify por completo (URLs sem `.html`, headers, redirects): `npx netlify-cli dev --dir site`.

## Pontos de atenção

- **Dois idiomas = dois arquivos.** Todo ajuste de conteúdo em `site/index.html` deve ser repetido (traduzido) em `site/en/index.html`.
- **Formulário Netlify `frmContact`**: campos `name`, `email`, `company`, `interest`, `subject`, `message` (+ `form-name` e honeypot `bot-field`). Deve ser idêntico nas duas páginas. As notificações de e-mail são configuradas no painel do Netlify (Forms).
- Links internos sem `.html` (`/privacidade`) e caminhos absolutos (`/assets/...`).
- Analytics: GA4 `G-ZS5SEC966K` com Consent Mode (só mede após aceitar o banner de cookies).

Mais detalhes em [docs/orientacoes-claude-design.md](docs/orientacoes-claude-design.md).
