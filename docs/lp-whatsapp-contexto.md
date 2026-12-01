# Atraso de Obra e Contratos: CTA do assunto, "O que ter em mãos" e WhatsApp com contexto

Rodada de 01/12/2026. Só deploy preview, na branch `claude/lp-whatsapp-contexto-8llbvl`. Não vai a produção sem o OK.

## O que mudou (só `/atraso-de-obra` e `/contratos`)
1. **CTA da primeira tela diz o assunto** (no lugar de "Fale com nossa equipe"):
   - Atraso de Obra: "Falar sobre o atraso da obra no WhatsApp"
   - Contratos: "Falar sobre meu contrato no WhatsApp"
2. **Aviso logo abaixo do botão**: "Não precisa enviar documentos agora. Se for necessário, o escritório orienta como enviar o contrato."
3. **Bloco curto "O que ter em mãos"**, logo depois do topo e antes das demais seções (nada foi removido nem reordenado), com o mesmo CTA e o mesmo aviso abaixo:
   - Atraso de Obra: o contrato de compra do imóvel; o prazo de entrega previsto no contrato; os comunicados da construtora sobre a obra e as novas datas.
   - Contratos: o tipo de contrato (compra e venda, locação, distrato…); se já foi assinado ou ainda está em negociação; qual cláusula gerou a dúvida.
4. **Mensagem do WhatsApp diferente por página** (a pessoa completa os espaços antes de enviar):
   - Atraso de Obra: "Olá! Vim pela página de atraso de obra. A data de entrega prevista no contrato era __/__/____. Gostaria de saber como funciona o atendimento."
   - Contratos: "Olá! Vim pela página de contratos imobiliários. Meu contrato é de ____ (tipo de contrato) e ____ (já foi assinado ou não). A dúvida é sobre a cláusula ____. Gostaria de saber como funciona o atendimento."
5. **Não pede anexos, CPF nem dados sensíveis** no primeiro contato. Sem promessa de resultado, sem sugestão de gratuidade (Provimento 205/2021 da OAB).

Onde ficam os textos: `TEMAS.obra` e `TEMAS.contratos` em `script.js` (`cta`, `mensagem`, `micro`, `maos`). O `tools/build.js` gera o HTML a partir deles.

## Todos os textos acima são novos e aguardam validação das advogadas
Inclui o aviso sobre o envio do contrato. Nada disto vai a produção antes disso.

## Variante de prévia: "Envie seu contrato para analisarmos"
- Só funciona em `localhost` e nos endereços de prévia da Netlify, abrindo a página com `?cta=contrato`. Em produção o endereço não passa no teste, então a variante nunca aparece.
- Troca o texto dos dois botões e a mensagem ("…gostaria de enviar meu contrato para análise. Como devo enviar?"). Continua sem anexar nada pelo site.
- Fica assim até as advogadas validarem a redação e o canal para receber documentos.
- Exemplo: `<link da prévia>/atraso-de-obra?cta=contrato`

## Rastreamento (não mudou)
- Cada clique, com aceite no aviso de cookies, dispara uma vez `whatsapp_open_form`, `generate_lead` (`event_id`) e `whatsapp_click`, e um Lead na API de Conversões com o mesmo `event_id`. Sem aceite, nada disso sai.
- Os eventos não levam nome, telefone nem texto digitado: só `servico`, `local`, `area`, `pagina`, `event_id` e `origem`.
- **Novo valor de `local`: `em-maos`**, o botão do bloco "O que ter em mãos". Os demais (`topo`, `hero`, `foto`, `indice`, `pilar`, `como-funciona`, `cta-final`, `rodape`, `flutuante`) seguem iguais.
- **Clique no WhatsApp não é conversa iniciada.** O `generate_lead` (que alimenta a conversão do Google Ads) conta cliques no botão. Nos relatórios, chame de "cliques no WhatsApp", e não de conversas ou contatos qualificados. Conversa iniciada só se confirma no próprio WhatsApp.

## O que ficou como estava
Identidade visual, URLs, as demais seções, os outros temas (`/`, `/inventario`, `/contrato-de-gaveta`, `/usucapiao`: HTML idêntico), GTM, Clarity, Cadê o Lead, banner de cookies, Google Ads. O botão fixo ("Fale com nossa equipe") e o botão sobre a foto continuam genéricos, porque são compartilhados entre todas as páginas.

## Próxima rodada (não feita)
- Inventário: perguntar sobre o imóvel e a etapa da sucessão.
- Usucapião: perguntar como e há quanto tempo começou a posse.
- Não replicar o pedido de contrato nessas páginas.
- Adaptar o botão fixo ao assunto, se fizer sentido.
- Domínio próprio e Search Console: depois que a Sandra enviar o acesso.
