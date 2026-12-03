# Rodada de correções (prévia): o que mudou e o que aguarda as advogadas

Tudo desta rodada está **só na prévia** (branch `claude/preview-correcoes-8llbvl`). Produção segue em `f7977a8`. Nada foi publicado nem mesclado.
Produção só com novo OK expresso do Robson, e com o build `ADV_MARCAS=0 PREVIA=0 node tools/build.js` depois da aprovação dos textos.

## Rascunhos marcados [ADV] (aguardam aval das advogadas; o texto original fica em comentário HTML ao lado)
- Home: "assessoria jurídica especializada" → "orientação jurídica em Direito Imobiliário"; "Cada dia de espera…" → "Entender a sua situação com clareza ajuda a decidir os próximos passos."
- Rótulos "Veja a página sobre:" e nomes dos links da interligação (home e "Também atuamos em")
- `/atraso-de-obra`: título ("Você tem direitos" substituído), lead (sem "inclusive a busca por indenização")
- `/contratos`: título ("Fale antes de decidir" substituído)
- `/adjudicacao-compulsoria` (página inteira, só prévia), `/privacidade` (rascunho; controlador, contato e descrição das ferramentas **PENDENTES**), 404 de marca, link "Pular para o conteúdo"
- Mensagens de WhatsApp curtas e sem lacunas de obra/contratos (`mensagemAdv`, só em endereço de prévia; produção mantém as atuais)

## Outras correções (sem texto novo)
Contraste do verde (#15803d, 5,0:1) e cobre de texto; foco visível; alvos de toque de 44 px; fontes de interface ≥ 14 px; reserva de espaço
real para botão fixo + barra do Cadê o Lead (medida por ResizeObserver, respeita área segura); favicon (**não existia**: derivado do monograma R&S), prévia social com a foto já usada no site;
cache imutável só para arquivos com hash no nome; sem CSP.

## Intocado
GTM-NZN99WKX/v5, Consent Mode, Clarity Consent v2, srLiberarRastreio/srRecusarRastreio, pushDL e eventos, Cadê o Lead (script e banner), número do WhatsApp, Instagram, noindex, domínio, Google Ads.

## CTAs de atendimento (ajuste prioritário do Robson, só prévia)
Cada CTA diz a ação concreta no WhatsApp e há um texto junto dele: abre o WhatsApp com a mensagem do tema pronta, a pessoa conta o básico e a equipe explica como funciona a análise e orienta o próximo passo.
Sem promessa de gratuidade, prazo, indenização ou resultado; sem pedir CPF/documentos na primeira mensagem. Em Contratos, o aviso diz que a equipe confirma como enviar antes de anexar qualquer documento.
Rótulos (principal / cabeçalho e foto / botão fixo): Home "Conte sua situação imobiliária" / "Conte seu caso" / "Conte sua situação"; Atraso de obra "Informe a data prevista da entrega"; Contratos "Envie seu contrato para analisarmos";
Contrato de gaveta "Conte como foi feita a compra"; Inventário "Conte em que etapa está o inventário"; Usucapião "Conte há quanto tempo ocupa o imóvel"; Adjudicação "Conte como comprou o imóvel";
card de regularização da home "Conte sua situação de regularização"; Privacidade "Tirar uma dúvida sobre privacidade"; 404 "Pedir ajuda no WhatsApp". Fonte: `CTAS` em `src/paginas.js`.
Botões novos aparecem com anel amarelo e selo ADV na prévia; textos explicativos, com a marca [ADV]. As **mensagens pré-preenchidas** (`mensagemAdv` e `MENSAGEM_*_ADV` em `script.js`) valem só em endereço de prévia, não levam [ADV] e também aguardam o aval das advogadas; produção segue com as mensagens atuais.
Destino, parâmetros do Cadê o Lead, eventos (whatsapp_open_form, generate_lead, whatsapp_click) e consentimento não mudaram.
