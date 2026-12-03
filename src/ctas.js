/* Rótulos e textos dos CTAs de atendimento (fonte única; usada por tools/build.js).
   Cada CTA diz a ação concreta no WhatsApp; o texto ao lado explica o que acontece depois.
   Sem promessa de prazo, gratuidade, indenização ou resultado. As mensagens pré-preenchidas ficam em script.js (TEMAS.<assunto>.mensagem). */
const SEM_DADOS = "Não é preciso enviar CPF nem documentos na primeira mensagem.";
const aviso = (assunto, extra) => `Abre o WhatsApp com uma mensagem sobre ${assunto} já pronta. Você conta o básico e a equipe explica como funciona a análise e orienta o próximo passo. ${extra || SEM_DADOS}`;
const curto = (assunto) => `Abre o WhatsApp com a mensagem sobre ${assunto} pronta. A equipe explica como funciona a análise e orienta o próximo passo.`;
const finalP = (assunto, extra) => `${aviso(assunto, extra)} Cada caso é analisado individualmente; isso não é promessa de resultado.`;
const CTAS = {
  home: { label: "Conte sua situação imobiliária", topo: "Conte seu caso", fab: "Conte sua situação", assunto: "a sua situação imobiliária" },
  obra: { label: "Falar sobre o atraso da obra no WhatsApp", topo: "Informe a data", fab: "Informe a data da entrega", assunto: "atraso de obra" },
  contratos: { label: "Envie seu contrato para analisarmos", topo: "Envie seu contrato", fab: "Envie seu contrato", assunto: "o seu contrato imobiliário",
    extra: "Antes de anexar qualquer documento, a equipe confirma com você como enviá-lo. Não é preciso enviar CPF nem documentos na primeira mensagem." },
  gaveta: { label: "Conte como foi feita a compra", topo: "Conte a compra", fab: "Conte como comprou", assunto: "contrato de gaveta" },
  inventario: { label: "Conte em que etapa está o inventário", topo: "Conte a etapa", fab: "Conte a etapa do inventário", assunto: "inventário" },
  usucapiao: { label: "Conte há quanto tempo ocupa o imóvel", topo: "Conte o tempo", fab: "Conte há quanto ocupa", assunto: "usucapião" },
  // card de regularização da página inicial (inventário, contrato de gaveta, usucapião, escritura)
  regularizacao: { label: "Conte sua situação de regularização", topo: "Conte seu caso", fab: "Conte sua situação", assunto: "inventário ou regularização de imóvel" },
};
CTAS.obra.label = "Informe a data prevista da entrega";
for (const k of Object.keys(CTAS)) { const x = CTAS[k]; x.micro = aviso(x.assunto, x.extra); x.curto = curto(x.assunto); x.finalP = finalP(x.assunto, x.extra); }
module.exports = CTAS;
