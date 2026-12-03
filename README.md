# Sandra & Roberta: Landing Page (Direito Imobiliário)

LP estática (HTML/CSS/JS), mesmo formato da página da Ludmilla. Foco: levar o lead ao WhatsApp.

## Pendências para ir ao ar (`script.js`, bloco `CONFIG`)
- `whatsapp`: número definitivo (hoje é placeholder)
- `regioesAtendidas`, `endereco`, `instagram`
- `gtmId` / `metaPixelId`: rastreamento (só carrega após aceite de cookies)
- OAB das duas (index.html, seção "Quem somos" e rodapé)
- Fotos em `assets/img/`: `roberta-e-sandra.jpg`, `sandra.jpg`, `roberta.jpg` (vertical 4:5). Se o arquivo existir, substitui o espaço reservado
- Links por tema: `/atraso-de-obra`, `/contratos`, `/inventario` (ou `?tema=obra|contratos|inventario`)
- `leadhubKey`: chave pk_ do Cadê o Lead
- Remover `<meta name="robots" content="noindex">` ao publicar

## Eventos
`whatsapp_click` (local, área) e `lead_quiz` no dataLayer; `Contact`/`Lead` no Pixel. UTMs/gclid/fbclid guardados após consentimento.

Teste local: `python3 -m http.server 8000`

## Textos por tema (aguardando aprovação das advogadas)
Os títulos e parágrafos das LPs ficam em `src/paginas.js` (e `TEMAS` no `script.js` para a mensagem do WhatsApp). A página principal usa só o texto já aprovado.

## Como editar (build)
O HTML que vai ao ar é **gerado**. Edite só estes arquivos e rode `node tools/build.js`:
- `src/index.template.html`: modelo da página inicial (não edite `index.html`, `tema-*.html` nem `404.html`, são gerados)
- `src/paginas.js`: conteúdo de todas as LPs por assunto (obra, contratos, gaveta, inventário, usucapião, adjudicação), rascunho de privacidade e 404. Texto novo/revisado entra com `A("texto novo", "texto original")` e aparece marcado **[ADV]** na prévia
- `styles.css` (CSS completo) e `src/lp.css` (extra das LPs, privacidade e 404)
- `script.js`: JS e `TEMAS` (mensagem do WhatsApp por assunto; `mensagemAdv` só vale em endereço de prévia)
- `src/fonts/*.woff2` e `tools/fallbacks.css`

Flags de build: `node tools/build.js` = **prévia** (rascunhos [ADV] visíveis, `/adjudicacao-compulsoria` e `/privacidade`). `ADV_MARCAS=0` tira as marcas [ADV];
`PREVIA=0` não gera as páginas só de prévia nem os links para elas. Nada disso vai à produção sem novo OK expresso (ver `docs/correcoes-previa-adv.md`).
Arquivos com hash no nome (`assets/styles.<hash>.css`, `assets/lp.<hash>.css`, `assets/fonts/*.<hash>.woff2`) são os únicos com cache `immutable` (`_headers`, gerado).
`_redirects` também é gerado. Teste local com as mesmas regras (404 de marca e `_headers`): `node tools/serve.js` (porta 8765).
GTM, Clarity e Cadê o Lead ficam no modelo da home, sem alteração; as demais páginas recebem o mesmo bloco injetado pelo build.

## LGPD e contato direto
O GTM e o Clarity só carregam depois do aceite no aviso de cookies, e o botão de WhatsApp abre a conversa direto, com mensagem pronta
(`CONFIG.usarFormulario = false` em `script.js`; o formulário fica oculto, não apagado). A conversão (`generate_lead` + API de Conversões, mesmo `event_id`)
continua. Detalhes, mensagens e pendências em `docs/lgpd-e-contato-direto.md`.

## Atraso de Obra e Contratos: CTA do assunto e "O que ter em mãos"
Só `/atraso-de-obra` e `/contratos`: CTA com o assunto, aviso sob o botão, bloco "O que ter em mãos" e mensagem do WhatsApp por página
(`TEMAS.obra` / `TEMAS.contratos` em `script.js`; HTML gerado por `tools/build.js`). Textos novos aguardam as advogadas. Detalhes em `docs/lp-whatsapp-contexto.md`.
