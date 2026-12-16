# Orientações para o Claude Design

Este repositório é a **fonte da verdade** do site. Ao gerar ou atualizar páginas, o resultado precisa seguir as regras abaixo para continuar funcionando no Netlify sem ajustes manuais.

## Entrega
- Site 100% estático: HTML, CSS e JS puros. Sem build, sem framework, sem dependências de npm.
- Arquivos entram na pasta `site/` (é a pasta publicada).

## Arquivos que já foram ajustados no repositório (não regenerar do zero)
- `site/main.js` e `site/styles.css` foram **editados depois da geração original** (o dicionário PT→EN saiu do JS, o seletor de idioma virou link, os campos do formulário mudaram de nome). Se precisar mudar o comportamento ou o visual, **partir dos arquivos atuais do repositório** e entregar só o que mudou. Se o Claude Design devolver um `main.js`/`styles.css` completo gerado do zero, essas correções se perdem.
- O `main.js` depende destes `id`s no HTML: `ct-form`, `ct-name`, `ct-email`, `ct-company`, `ct-message`, `ct-interest`, `ct-subject`, `ct-ok`, `ct-fail`, `ct-name-err`, `ct-email-err`, `ct-company-err`, além de `ct-header`, `ct-burger`, `ct-mmenu`, `ct-prod-bt`, `ct-prod-dd`, `back-top`, `cookie-banner` e `cookie-accept`. Não renomear. Os ids antigos em português (`ct-nome`, `ct-empresa`, `ct-msg`, `ct-interesse`) **não existem mais**.
- O `main.js` lê o idioma de `<html lang>`: as mensagens de erro do formulário saem em PT ou EN conforme a página.

## Páginas e idiomas
- Português em `site/index.html` (URL `/`), inglês em `site/en/index.html` (URL `/en/`). **São dois arquivos HTML completos e separados**, cada um já com o texto final no idioma. Não usar JS para traduzir.
- `<html lang="pt-BR">` e `<html lang="en">`; `og:locale` e `og:locale:alternate` coerentes com o idioma.
- Em cada página: `canonical` próprio e as três tags `hreflang` (`pt-BR`, `en`, `x-default` → versão PT).
- O seletor PT/EN são **links** (`<a href="/" class="ct-lang">` e `<a href="/en/" class="ct-lang">`), com `aria-current="true"` no idioma atual.
- Título, meta description, Open Graph e Twitter precisam estar traduzidos na página em inglês.
- Política de privacidade existe só em português (`/privacidade`); as duas páginas apontam para ela.
- Páginas de erro: `404.html` (PT) e `en/404.html` (EN).

## Caminhos e URLs
- Todos os recursos com caminho **absoluto**: `/styles.css`, `/main.js`, `/assets/...` (senão quebram em `/en/`).
- Links internos **sem `.html`**: `/`, `/en/`, `/privacidade`.
- Ao criar uma página nova, adicionar ao `sitemap.xml`.
- Imagens e logos em `site/assets/`, com nome em minúsculas. Os arquivos de `assets/` ficam em cache por 1 semana (ver `_headers`): ao trocar uma imagem, **use um nome de arquivo novo**.

## Formulário de contato (Netlify Forms)
- `<form name="frmContact" method="post" action="/" data-netlify="true" netlify-honeypot="bot-field">`.
- Campos (todos com nome em inglês, não misturar idiomas): `form-name` (hidden, valor `frmContact`), `bot-field` (honeypot), `name`, `email`, `company`, `interest`, `subject` (hidden), `message`.
- `interest` ∈ `consulting`, `carbonzap`, `carbonmarketplace`, `suite`; `subject` = `Website contact: <interest>` (o Netlify usa `subject` como assunto do e-mail).
- O formulário deve ter **exatamente os mesmos campos** nas duas páginas (o Netlify une os dois em um único formulário).
- O envio é feito por `fetch('/', POST urlencoded)` no `main.js`. Não trocar o nome do formulário nem renomear campos sem avisar: notificações e integrações configuradas no painel do Netlify dependem deles.

## Links externos oficiais (não alterar)
- LinkedIn: `https://www.linkedin.com/company/carbon-tech-digital/`
- WhatsApp: `https://wa.me/5511976742145`
- CarbonZap: `https://zap.carbontech.digital/`
- CarbonMarketplace: `https://marketplace.carbontech.digital/` (botão temporariamente oculto, comentado no HTML, enquanto o subdomínio não está no ar; manter oculto até avisarem)
- E-mails: `contato@carbontech.digital` e `privacidade@carbontech.digital`

## Analytics e cookies
- `analytics.js` usa o GA4 `G-ZS5SEC966K` com Consent Mode: tudo negado até o clique em "Ok, entendi" no banner (LGPD). Manter.
- Eventos usados: `generate_lead` (envio do formulário), `contact_whatsapp`, `contact_email`.

## Cabeçalhos, cache e segurança
- `_headers` define segurança (`nosniff`, `X-Frame-Options: DENY`, etc.) e cache. `styles.css`, `main.js` e `analytics.js` não têm hash no nome, por isso o navegador os revalida sempre.
- Não usar `<iframe>` de outros sites que precisem incorporar esta página (bloqueado por `X-Frame-Options`).
- Não incluir CSP restritiva sem testar: o site usa estilos inline, Google Fonts e GA.

## Antes de entregar
1. Abrir `/` e `/en/`: sem texto em português na página em inglês.
2. Enviar o formulário nas duas páginas: aparece em Netlify > Forms > `frmContact`.
3. Nenhum link com `.html` ou caminho relativo.

