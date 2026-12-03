/* ==========================================================================
   CONFIGURAÇÃO: preencha aqui os dados da Sandra e da Roberta
   ========================================================================== */
const CONFIG = {
  // WhatsApp com DDI + DDD, só números. Ex.: 5511999998888  (PENDENTE: definir canal)
  whatsapp: "5511991114735",
  instagram: "",                 // ex.: https://www.instagram.com/perfil/
  endereco: "",                  // ex.: "Rua X, 123 · São Paulo/SP · Atendimento online e presencial"

  gtmId: "GTM-NZN99WKX",         // carregado no <head> (src/index.template.html), SÓ depois do aceite no aviso de cookies (LGPD)
  metaPixelId: "",               // NÃO preencher: o Pixel (1470345208372047) é carregado pelo GTM; preencher aqui duplicaria PageView/Lead

  // false = o botão leva direto ao WhatsApp, com mensagem pronta sobre o assunto (o formulário fica oculto, mas o código e o HTML seguem aqui).
  // true  = volta a abrir o formulário (nome, telefone, serviço) antes do WhatsApp.
  usarFormulario: false,

  // Opcional: webhook próprio (JSON via POST) além do Cadê o Lead.
  leadEndpoint: "",
};

/* Mensagem pré-preenchida por tema. Serviço sugerido no formulário por tema. */
const TEMAS = {
  obra: {
    servico: "Atraso na entrega de obra / imóvel na planta",
    mensagem: "Olá! Vim pela página de atraso de obra. A data de entrega prevista no contrato era __/__/____. Gostaria de saber como funciona o atendimento.",
    // RASCUNHO aguardando as advogadas (só prévia; sem lacunas, sem pedir CPF ou documentos): substitui a mensagem acima nos endereços de prévia
    mensagemAdv: "Olá! Vim pelo site e a entrega do meu imóvel está atrasada. Posso informar a data prevista no contrato? Gostaria de saber como funciona a análise.",
    eyebrow: "Atraso na entrega da obra",
    h1: "A construtora atrasou a obra? <em>Você tem direitos.</em>",
    lead: "Analisamos o seu contrato e as circunstâncias do atraso, da recusa na entrega das chaves ou dos vícios construtivos, e orientamos sobre as medidas cabíveis, inclusive a busca por indenização.",
    cta: "Falar sobre o atraso da obra no WhatsApp",
    // TEXTOS NOVOS (aguardam validação das advogadas): aviso abaixo do botão, bloco "O que ter em mãos" e variante de prévia
    micro: "Não precisa enviar documentos agora. Se for necessário, o escritório orienta como enviar o contrato.",
    maos: {
      eyebrow: "Para o primeiro contato",
      titulo: "O que ter em mãos",
      lead: "Ajuda na primeira conversa. Se faltar alguma coisa, você pode chamar mesmo assim.",
      itens: ["O contrato de compra do imóvel", "O prazo de entrega previsto no contrato", "Os comunicados da construtora sobre a obra e as novas datas"],
    },
    // variante de prévia (só localhost e endereços de prévia, com ?cta=contrato): fora do ar até as advogadas validarem a redação e o canal de documentos
    ctaVariante: "Envie seu contrato para analisarmos",
    mensagemVariante: "Olá! Vim pela página de atraso de obra e gostaria de enviar meu contrato para análise. Como devo enviar?",
  },
  contratos: {
    servico: "Contrato de compra e venda / distrato",
    mensagem: "Olá! Vim pela página de contratos imobiliários. Meu contrato é de ____ (tipo de contrato) e ____ (já foi assinado ou não). A dúvida é sobre a cláusula ____. Gostaria de saber como funciona o atendimento.",
    // RASCUNHO aguardando as advogadas (só prévia): não pede CPF nem documentos; o envio do contrato é combinado depois com a equipe
    mensagemAdv: "Olá! Vim pelo site e gostaria de enviar o meu contrato imobiliário para análise. Como devo fazer o envio com segurança?",
    eyebrow: "Contratos imobiliários",
    h1: "Vai assinar ou precisa desfazer um contrato de imóvel? <em>Fale antes de decidir.</em>",
    lead: "Elaboramos, analisamos e revisamos contratos de compra e venda e de locação, e atuamos em distratos, rescisões e conflitos para prevenir prejuízos e proteger seus direitos.",
    cta: "Falar sobre meu contrato no WhatsApp",
    // TEXTOS NOVOS (aguardam validação das advogadas): aviso abaixo do botão, bloco "O que ter em mãos" e variante de prévia
    micro: "Não precisa enviar documentos agora. Se for necessário, o escritório orienta como enviar o contrato.",
    maos: {
      eyebrow: "Para o primeiro contato",
      titulo: "O que ter em mãos",
      lead: "Ajuda na primeira conversa. Se faltar alguma coisa, você pode chamar mesmo assim.",
      itens: ["O tipo de contrato (compra e venda, locação, distrato…)", "Se o contrato já foi assinado ou ainda está em negociação", "Qual cláusula gerou a dúvida"],
    },
    ctaVariante: "Envie seu contrato para analisarmos",
    mensagemVariante: "Olá! Vim pela página de contratos imobiliários e gostaria de enviar meu contrato para análise. Como devo enviar?",
  },
  inventario: {
    servico: "Inventário e partilha de imóveis",
    mensagem: "Olá! Vim pelo site e preciso de orientação sobre inventário e partilha de imóveis.",
    mensagemAdv: "Olá! Vim pelo site e preciso de orientação sobre inventário ou regularização de imóvel. Posso contar em que etapa está? Gostaria de saber como funciona a análise.",
    eyebrow: "Inventário e regularização",
    h1: "Inventário parado ou imóvel que não está no seu nome? <em>Regularize com segurança.</em>",
    lead: "Inventário parado, contrato de gaveta, usucapião ou documentação irregular. Analisamos o seu caso e indicamos como regularizar a propriedade com segurança.",
    cta: "Fale com nossa equipe",
  },
  usucapiao: {
    servico: "Usucapião",
    mensagem: "Olá! Vim pelo site e gostaria de saber se a usucapião cabe no meu caso.",
    mensagemAdv: "Olá! Vim pelo site e ocupo um imóvel há anos sem escritura. Posso contar há quanto tempo? Gostaria de saber como funciona a análise.",
    eyebrow: "Usucapião",
    h1: "Mora há anos no imóvel sem escritura? <em>Veja a usucapião.</em>",
    lead: "A usucapião reconhece a propriedade de quem exerce a posse do imóvel há anos, quando os requisitos legais são atendidos. Analisamos o seu caso e orientamos sobre o procedimento adequado.",
    cta: "Fale com nossa equipe",
  },
  // [ADV] RASCUNHO: página só de prévia (/adjudicacao-compulsoria); o texto da página está em src/paginas.js
  adjudicacao: {
    servico: "Adjudicação compulsória",
    mensagem: "Olá! Vim pelo site e comprei um imóvel, mas a escritura não saiu. Posso contar como foi a compra? Gostaria de saber como funciona a análise.",
    eyebrow: "Adjudicação compulsória",
    h1: "Pagou o imóvel e não consegue a escritura? Veja a adjudicação compulsória.",
    lead: "[ADV] Rascunho aguardando validação das advogadas.",
    cta: "Fale com nossa equipe",
  },
  gaveta: {
    servico: "Regularização de imóvel",
    mensagem: "Olá! Vim pelo site e preciso de orientação para regularizar um imóvel comprado por contrato de gaveta.",
    mensagemAdv: "Olá! Vim pelo site e comprei um imóvel por contrato de gaveta. Posso contar como foi feita a compra? Gostaria de saber como funciona a análise.",
    eyebrow: "Contrato de gaveta",
    h1: "Comprou o imóvel por contrato de gaveta? <em>Regularize no seu nome.</em>",
    lead: "“Quem não registra não é dono.” A falta de registro dificulta vender, financiar e transferir o imóvel. Analisamos o seu caso e indicamos o caminho para regularizar a propriedade.",
    cta: "Fale com nossa equipe",
  },
};
/* ========================================================================== */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const MENSAGEM_GERAL = "Olá! Vim pelo site e gostaria de falar com as advogadas sobre um assunto do meu imóvel.";
const waUrl = (t) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
window.dataLayer = window.dataLayer || [];

/* ---------- Meta: event_id (deduplicação navegador x servidor) e API de Conversões ---------- */
const META_CAPI_URL = "/.netlify/functions/meta-capi";
const novoEventId = (p) => `${p}_${window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12)}`;
const lerCookie = (n) => { const m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? m[1] : ""; };
// ?meta_test=TEST12345 (código do "Testar eventos"): vale só na sessão e só para teste; sem o parâmetro, nada muda
function metaTesteCodigo() {
  try {
    const q = new URLSearchParams(location.search).get("meta_test");
    if (q && /^TEST\d{3,10}$/.test(q)) sessionStorage.setItem("meta_test", q);
    return sessionStorage.getItem("meta_test") || "";
  } catch (e) { return ""; }
}
function enviarCapi(payload) { // não bloqueia: beacon/keepalive, o redirecionamento ao WhatsApp segue normal
  try {
    const corpo = JSON.stringify(payload);
    if (navigator.sendBeacon && navigator.sendBeacon(META_CAPI_URL, new Blob([corpo], { type: "text/plain" }))) return;
    fetch(META_CAPI_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: corpo, keepalive: true }).catch(() => {});
  } catch (e) {}
}

/* ---------- Tema da visita: ?tema=obra | /atraso-de-obra | #obra ---------- */
const PATH_TEMA = { "atraso-de-obra": "obra", contratos: "contratos", inventario: "inventario", usucapiao: "usucapiao", "contrato-de-gaveta": "gaveta", "adjudicacao-compulsoria": "adjudicacao" };
const PAGINA = location.pathname.replace(/\/index\.html$/, "/") || "/"; // identifica a página nos eventos do funil (ex.: "/usucapiao")
function temaAtual() {
  const q = new URLSearchParams(location.search).get("tema");
  if (TEMAS[q]) return q;
  const seg = location.pathname.replace(/^\/|\/$/g, "").replace(/\.html$/, "");
  if (PATH_TEMA[seg]) return PATH_TEMA[seg];
  const h = location.hash.replace("#", "");
  return TEMAS[h] ? h : "";
}
const TEMA = document.body.dataset.tema || temaAtual();

/* Variante de prévia: só em localhost e nos endereços de prévia da Netlify, com ?cta=contrato. Troca o texto do botão e a mensagem.
   Em produção nunca vale (o endereço não passa no teste), até as advogadas validarem a redação e o canal para receber documentos. */
const EM_PREVIA = /^(localhost|127\.0\.0\.1)$|(^|[.-])adv-roesandra-preview\.netlify\.app$/.test(location.hostname);
const VARIANTE = !!(EM_PREVIA && TEMAS[TEMA]?.ctaVariante && new URLSearchParams(location.search).get("cta") === "contrato");
// RASCUNHOS (aguardam as advogadas) para páginas sem assunto e para a home; valem só em endereço de prévia, sem [ADV] no texto enviado
const MENSAGEM_GERAL_ADV = "Olá! Vim pelo site e gostaria de contar a minha situação imobiliária. Como funciona a análise do caso?";
const MENSAGEM_PAGINA_ADV = {
  privacidade: "Olá! Vim pelo site e tenho uma dúvida sobre privacidade e dados pessoais. Como devo proceder?",
  "404": "Olá! Vim pelo site, mas não encontrei a página que procurava. Podem me indicar o caminho?",
};
const mensagemPara = (a) => (VARIANTE && a === TEMA && TEMAS[a]?.mensagemVariante) || (EM_PREVIA && TEMAS[a]?.mensagemAdv) || TEMAS[a]?.mensagem
  || (EM_PREVIA && (MENSAGEM_PAGINA_ADV[document.body.dataset.pagina] || MENSAGEM_GERAL_ADV)) || MENSAGEM_GERAL;
if (VARIANTE) $$("[data-wa=hero], [data-wa=em-maos]").forEach((el) => { if (el.lastChild) el.lastChild.textContent = " " + TEMAS[TEMA].ctaVariante; });
(function aplicarTema() {
  // as páginas de tema (/usucapiao etc.) já vêm com o texto no HTML (tools/build.js): não reescrever, evita deslocamento de layout
  if (!TEMA || document.body.hasAttribute("data-static")) return;
  const t = TEMAS[TEMA];
  $(".hero .eyebrow").textContent = t.eyebrow;
  $(".hero h1").innerHTML = t.h1;
  $(".hero .lead").textContent = t.lead;
  const cta = $(".hero [data-wa=hero]");
  cta.lastChild.textContent = " " + t.cta;
  document.body.dataset.tema = TEMA;
  document.title = `${t.eyebrow} | Roberta Moreira e Sandra Quaresma`;
  const alvo = $("#" + TEMA);
  if (alvo && location.hash === "#" + TEMA) addEventListener("load", () => alvo.scrollIntoView());
})();

/* ---------- Consentimento (LGPD) ---------- */
// O aviso de cookies é o do Cadê o Lead (data-consent="banner"); a escolha dele fica em lh_consent.
// GTM: só é carregado depois do aceite (bloco no <head>, src/index.template.html, função srLiberarRastreio).
// Clarity: carrega sempre, em modo sem cookies; os cookies só valem depois do aceite (API Consent v2: srLiberarRastreio / srRecusarRastreio).
const consentido = () => { try { return localStorage.getItem("lh_consent") === "granted" || localStorage.getItem("sr_consent") === "granted"; } catch (e) { return false; } };
// Eventos para o GTM só entram no dataLayer com consentimento: sem aceite o GTM nem existe, e um evento guardado na fila
// seria entregue a ele se a pessoa aceitar mais tarde.
const pushDL = (obj) => { if (consentido()) dataLayer.push(obj); };
function aplicarConsent(v) { // usado só pelo formulário (CONFIG.usarFormulario)
  try { localStorage.setItem("sr_consent", v ? "granted" : "denied"); } catch (e) {}
  window.lhConsent = v;
  try { window.LeadHub && window.LeadHub.consent && window.LeadHub.consent(v); } catch (e) {}
  if (v && window.srLiberarRastreio) window.srLiberarRastreio();
  if (!v && window.srRecusarRastreio) window.srRecusarRastreio(); // Clarity: consentv2 "denied" (sem cookies); o GTM segue sem carregar
}

/* ---------- Rodapé / fotos ---------- */
if (CONFIG.instagram) { const i = $("#fInsta"); i.href = CONFIG.instagram; i.hidden = false; i.target = "_blank"; i.rel = "noopener"; }
if (CONFIG.endereco) $("#fAddr").textContent = CONFIG.endereco;

const carregarImg = (src, alt) => new Promise((ok) => {
  const i = new Image(); i.alt = alt || ""; i.decoding = "async";
  i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src;
});
$$(".photo").forEach(async (fig) => {
  fig.style.aspectRatio = fig.dataset.ratio || "4/5";
  if (fig.querySelector("img")) return; // foto do topo já vem no HTML (WebP, com width/height e fetchpriority)
  const img = await carregarImg(fig.dataset.photo, fig.dataset.alt);
  if (img) { fig.classList.add("has-img"); fig.prepend(img); return; }
  // Sem foto da dupla: usa as fotos individuais lado a lado, se existirem
  if (fig.classList.contains("hero__photo")) {
    const [a, b] = await Promise.all([carregarImg("/assets/img/roberta.jpg", "Dra. Roberta Moreira"), carregarImg("/assets/img/sandra.jpg", "Dra. Sandra Quaresma")]);
    if (a && b) {
      fig.classList.add("has-img", "is-duo");
      [a, b].reverse().forEach((i) => fig.prepend(i));
    } else if (a || b) {
      // só uma foto disponível: ocupa o espaço todo e a legenda cita só essa advogada
      const unica = a || b;
      fig.classList.add("has-img");
      fig.prepend(unica);
      const cap = fig.querySelector("figcaption");
      if (cap) cap.innerHTML = `<b>${unica.alt}</b><br>Advogada de Direito Imobiliário`;
    }
  }
});

/* ---------- Formulário de contato (Cadê o Lead) ---------- */
const modal = $("#leadModal"), form = $("#leadForm"), err = $("#leadErr");
let ctx = { local: "geral", area: "" };

const mascara = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}-${d.slice(d.length > 10 ? 7 : 6)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
};
form.telefone.addEventListener("input", (e) => (e.target.value = mascara(e.target.value)));

function abrirForm(local, area) {
  ctx = { local, area: area || TEMA || "" };
  const alvo = TEMAS[ctx.area]?.servico;
  if (alvo) form.servico.value = alvo;
  else if (!form.servico.value) form.servico.value = "";
  $("#leadConsentBox").hidden = consentido();
  err.hidden = true;
  pushDL({ event: "whatsapp_open_form", local, area: ctx.area || "geral" });
  pushDL({ event: "modal_open", pagina: PAGINA });
  modal.showModal ? modal.showModal() : modal.setAttribute("open", "");
  setTimeout(() => form.nome.focus(), 50);
}
/* Estado do botão depois de validar: "Abrindo o WhatsApp…" (TEXTO NOVO, aguarda aprovação das advogadas) */
const btnGo = $(".lead__go", form), fallback = $("#leadFallback"), fallbackLink = $("#leadFallbackLink");
const rotuloGo = btnGo.lastChild.textContent;
let enviando = false, fimTimer = null;
function resetarModal() {
  clearTimeout(fimTimer); enviando = false;
  btnGo.disabled = false; btnGo.removeAttribute("aria-busy"); form.removeAttribute("aria-busy");
  btnGo.lastChild.textContent = rotuloGo;
  fallback.hidden = true;
}
const fechar = () => { modal.close ? modal.close() : modal.removeAttribute("open"); resetarModal(); };
modal.addEventListener("close", resetarModal);
$("#leadClose").onclick = fechar;
modal.addEventListener("click", (e) => { if (e.target === modal) fechar(); });

/* ---------- Contato direto: o botão abre o WhatsApp com a mensagem pronta (CONFIG.usarFormulario = false) ---------- */
// A conversão continua a mesma: generate_lead (Google Ads / GTM) com event_id + Lead server-side (API de Conversões) com o MESMO event_id,
// além do clique registrado no Cadê o Lead (LeadHub.whatsappUrl). Tudo isso só com consentimento, exceto o registro anônimo do Cadê o Lead.
function contatoDireto(local, area) {
  const a = area || TEMA || "";
  const servico = TEMAS[a]?.servico || "Geral";
  const url = waUrl(mensagemPara(a));
  let destino = url;
  try {
    if (window.LeadHub) {
      window.LeadHub.set({ "Serviço": servico, "Botão clicado": local, "Tema da página": a || "geral" });
      destino = window.LeadHub.whatsappUrl(url);
    }
  } catch (x) { console.warn("Cadê o Lead indisponível", x); }
  const leadEventId = novoEventId("lead");
  pushDL({ event: "whatsapp_open_form", local, area: a || "geral" }); // mantido: é o "clique no botão" dos relatórios antigos
  pushDL({ event: "generate_lead", servico, local, area: a || "geral", pagina: PAGINA, event_id: leadEventId });
  if (consentido()) enviarCapi({ event_name: "Lead", event_id: leadEventId, event_source_url: location.href, fbp: lerCookie("_fbp"), fbc: lerCookie("_fbc"), fbclid: new URLSearchParams(location.search).get("fbclid") || "", servico, area: a || "geral", test_event_code: metaTesteCodigo() });
  pushDL({ event: "whatsapp_click", pagina: PAGINA, origem: local === "flutuante" ? "flutuante" : "direto" });
  if (CONFIG.leadEndpoint) {
    try { fetch(CONFIG.leadEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ servico, local, pagina: location.href }), keepalive: true }); } catch (x) {}
  }
  // sem "noopener" na lista de recursos o window.open devolve a janela (com noopener devolveria sempre null e não dá para saber se foi bloqueado)
  let aba = null;
  try { aba = window.open(destino, "_blank"); if (aba) aba.opener = null; } catch (x) {}
  if (!aba || aba.closed) location.href = destino; // bloqueado: abre na mesma aba
}

const contato = (el) => (CONFIG.usarFormulario ? abrirForm(el.dataset.wa, el.dataset.area) : contatoDireto(el.dataset.wa, el.dataset.area));
$$("[data-wa]").forEach((el) => {
  if (el.tagName === "A") el.setAttribute("href", CONFIG.usarFormulario ? "#contato-whatsapp" : waUrl(mensagemPara(el.dataset.area || TEMA)));
  if (el.tagName === "A" && !CONFIG.usarFormulario) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
  el.addEventListener("click", (e) => { e.preventDefault(); contato(el); });
  // elementos que não são link/botão (ex.: a foto do topo) também respondem ao teclado
  if (el.tagName !== "A" && el.tagName !== "BUTTON") {
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); contato(el); } });
  }
});
// formulário ocultado por enquanto (o HTML e o código ficam; ligue CONFIG.usarFormulario para voltar)
modal.hidden = !CONFIG.usarFormulario;

/* ---------- Abre o modal quando a URL chega em #contato-whatsapp ou #leadModal (ex.: CTA aberto em nova aba) ---------- */
// O id está dentro do <dialog> fechado, então o navegador não mostra nada sozinho: abrimos o modal no carregamento e a cada hashchange.
const HASHES_MODAL = ["#contato-whatsapp", "#leadModal"];
function abrirPeloHash() { if (CONFIG.usarFormulario && HASHES_MODAL.includes(location.hash) && !modal.open) abrirForm("hash"); }
abrirPeloHash();
addEventListener("hashchange", abrirPeloHash);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (enviando) return; // evita enviar duas vezes (e disparar dois generate_lead) enquanto o WhatsApp abre
  const nome = form.nome.value.trim(), tel = form.telefone.value.replace(/\D/g, ""), servico = form.servico.value;
  const falha = nome.split(/\s+/).filter(Boolean).length < 1 || nome.length < 2 ? "Informe seu nome."
    : tel.length < 10 ? "Informe um telefone com DDD."
    : !servico ? "Escolha o tipo de serviço que você precisa."
    : (!consentido() && !form.aceite.checked) ? "Marque a caixa de concordância para continuar."
    : "";
  if (falha) { err.textContent = falha; err.hidden = false; return; }
  if (!consentido()) aplicarConsent(true);
  enviando = true;
  btnGo.disabled = true; btnGo.setAttribute("aria-busy", "true"); form.setAttribute("aria-busy", "true");
  btnGo.lastChild.textContent = " Abrindo o WhatsApp…";

  const texto = [`Olá! Sou ${nome}.`, `Preciso de ajuda com: ${servico}.`, "Vim pela página e gostaria de falar com as advogadas."].join("\n");
  const url = waUrl(texto);
  let destino = url;
  try {
    if (window.LeadHub) {
      window.LeadHub.identify({ name: nome, phone: tel });
      window.LeadHub.set({ "Serviço": servico, "Botão clicado": ctx.local, "Tema da página": ctx.area || TEMA || "geral" });
      destino = window.LeadHub.whatsappUrl(url);
    }
  } catch (x) { console.warn("Cadê o Lead indisponível", x); }

  // o Lead do Pixel sai pelo GTM (tag "Meta Pixel - Lead", lê event_id do dataLayer); o do servidor sai daqui, com o MESMO event_id
  const leadEventId = novoEventId("lead");
  pushDL({ event: "generate_lead", servico, local: ctx.local, area: ctx.area || "geral", pagina: PAGINA, event_id: leadEventId });
  if (consentido()) enviarCapi({ event_name: "Lead", event_id: leadEventId, event_source_url: location.href, fbp: lerCookie("_fbp"), fbc: lerCookie("_fbc"), fbclid: new URLSearchParams(location.search).get("fbclid") || "", nome, telefone: tel, servico, area: ctx.area || "geral", test_event_code: metaTesteCodigo() });
  if (CONFIG.leadEndpoint) {
    try { fetch(CONFIG.leadEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nome, telefone: tel, servico, local: ctx.local, pagina: location.href }), keepalive: true }); } catch (x) {}
  }
  // clique que abre o wa.me: origem "flutuante" se o formulário foi aberto pelo botão fixo; senão "modal"
  pushDL({ event: "whatsapp_click", pagina: PAGINA, origem: ctx.local === "flutuante" ? "flutuante" : "modal" });
  // sem "noopener" na lista de recursos o window.open devolve a janela (com noopener devolveria sempre null e não dá para saber se foi bloqueado)
  let aba = null;
  try { aba = window.open(destino, "_blank"); if (aba) aba.opener = null; } catch (x) {}
  if (!aba || aba.closed) {
    // bloqueado: mostra o link com a mesma URL já montada (inclui o código do Cadê o Lead) e mantém o modal aberto
    fallbackLink.href = destino; fallback.hidden = false;
    return;
  }
  fimTimer = setTimeout(fechar, 1200); // não fecha na hora: mostra "Abrindo o WhatsApp…" enquanto a conversa abre
});

/* ---------- Só na página inicial: o cartão inteiro rola até o bloco (#obra, #contratos, #inventario) ---------- */
// Sem <a> dentro de <a>: o clique no cartão usa o href do "Saiba mais" que já existe dentro dele
if (!TEMA) {
  $$(".situ__card").forEach((card) => {
    const link = $("a.more", card);
    if (!link) return;
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return; // o próprio link/botão já tem o seu comportamento
      const alvo = $(link.getAttribute("href"));
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* ---------- Medição: qual assunto a pessoa clicou ---------- */
// Cada botão rola (suave, descontando o header fixo via scroll-padding-top) até o TÍTULO do bloco do tema
// (ex.: "01 Imóvel na planta e atraso na entrega da obra") e destaca o item correspondente na lista
$$(".topics a").forEach((a) => a.addEventListener("click", (e) => {
  pushDL({ event: "topic_click", tema: a.textContent.trim() });
  const bloco = $(a.getAttribute("href")), item = $("#" + a.dataset.item);
  if (!bloco) return;
  e.preventDefault();
  bloco.scrollIntoView({ behavior: "smooth", block: "start" });
  $$(".ticks li.is-hl").forEach((x) => x.classList.remove("is-hl"));
  if (item) { item.classList.add("is-hl"); setTimeout(() => item.classList.remove("is-hl"), 6000); }
}));

/* ---------- Barra de cookies do Cadê o Lead: mede a altura real para o botão fixo e o fim da página ficarem acima dela ---------- */
(function medirBarraDeCookies() {
  const raiz = document.documentElement;
  let visto = false, esgotou = false, ro = null, observada = null;
  const atualizar = () => {
    const b = document.querySelector("[data-leadhub-consent]");
    // enquanto a barra ainda vai chegar (classe "pede-cookies"), mantém o espaço reservado pelo CSS: o botão fixo não pula
    if (!b && raiz.classList.contains("pede-cookies") && !visto && !esgotou) return;
    if (b) visto = true; else raiz.classList.remove("pede-cookies");
    if (b && ro && observada !== b) { ro.disconnect(); ro.observe(b); observada = b; }
    // a barra é fixa no rodapé da janela visível; a altura vem da medida real (inclui a área segura do iPhone, que está no padding dela)
    const h = b && getComputedStyle(b).display !== "none" ? Math.ceil(b.getBoundingClientRect().height) : 0;
    raiz.style.setProperty("--cookie-h", h + "px");
    // área segura: o botão fixo só a soma quando é o último elemento do rodapé (a barra de cookies já a inclui)
    raiz.style.setProperty("--fab-safe", h ? "0px" : "env(safe-area-inset-bottom, 0px)");
  };
  if (window.ResizeObserver) ro = new ResizeObserver(atualizar);
  new MutationObserver(atualizar).observe(document.body, { childList: true });
  addEventListener("resize", atualizar);
  addEventListener("orientationchange", atualizar);
  if (window.visualViewport) visualViewport.addEventListener("resize", atualizar);
  setTimeout(() => { esgotou = true; atualizar(); }, 8000); // se a barra nunca vier (ex.: bloqueador), libera o espaço
  atualizar();
})();

/* ---------- Barra superior ao rolar ---------- */
const topbar = $(".topbar");
addEventListener("scroll", () => topbar.classList.toggle("is-scrolled", scrollY > 20), { passive: true });
