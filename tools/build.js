#!/usr/bin/env node
/**
 * Build estático da landing page (sem dependências).
 *
 *   node tools/build.js
 *
 * Entrada (edite estes):
 *   src/index.template.html   modelo do HTML
 *   styles.css                CSS completo (fonte)
 *   script.js                 JS (contém TEMAS: texto de cada página de tema)
 *
 * Saída (gerada, é o que vai ao ar, NÃO edite à mão):
 *   index.html                página principal
 *   tema-<nome>.html          uma página por tema, com o texto do topo já no HTML
 *                             (evita a troca de texto por JavaScript depois da 1ª pintura = CLS)
 *   assets/styles.min.css     CSS completo minificado, carregado sem bloquear a renderização
 *
 * A /usucapiao (Fase 2) é uma LP própria: src/usucapiao.template.html + src/usucapiao.css -> tema-usucapiao.html e assets/lp-usucapiao.min.css.
 *   Do modelo da home ela reaproveita (injetado, sem cópia) rastreamento, noscript do GTM, sprite, rodapé, botão fixo e modal.
 *   A home e as demais LPs não mudam (CSS e HTML gerados continuam idênticos).
 *
 * Em cada página: CSS crítico inline, fontes próprias (assets/fonts) com preload e a foto do topo pré-carregada.
 * Os scripts do GTM, Clarity e Cadê o Lead ficam exatamente como estão no modelo.
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, c) => fs.writeFileSync(path.join(root, f), c);

/* ---------- TEMAS (fonte única: script.js) ---------- */
const js = read("script.js");
const m = js.match(/const TEMAS = (\{[\s\S]*?\n\});/);
if (!m) throw new Error("TEMAS não encontrado em script.js");
const TEMAS = new Function("return " + m[1])();
const CTAS = require("../src/ctas.js"); // rótulos e avisos dos CTAs de atendimento

/* ---------- CSS ---------- */
const css = read("styles.css");
const minify = (c) =>
  c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/;}/g, "}").trim();

// separa regras de primeiro nível; @media é processado por dentro
function splitRules(src) {
  const out = []; let i = 0;
  while (i < src.length) {
    const open = src.indexOf("{", i);
    if (open < 0) break;
    let depth = 1, j = open + 1;
    while (j < src.length && depth) { if (src[j] === "{") depth++; else if (src[j] === "}") depth--; j++; }
    out.push({ head: src.slice(i, open).trim(), body: src.slice(open + 1, j - 1) });
    i = j;
  }
  return out;
}
const CRIT = [".cta-micro", ".shell", ".eyebrow", ".btn", ".ico", ".topbar", ".brand", ".nav", ".hero", ".lead", ".photo", ".topics", ".situ__other", ".linkbtn", ".tico", ".cap__", ".fab", "data-leadhub-consent", ":focus-visible"];
const BASE = /^(html|body|h1|h2|h3|ul|ol|img|:root|\[hidden\]|\*|a)(?![\w-])/;
const isCrit = (sel, extra = [], skip = []) => sel.split(",").some((s) => { s = s.trim(); return !skip.some((k) => s.includes(k)) && (BASE.test(s) || CRIT.some((k) => s.includes(k)) || extra.some((k) => s.includes(k))); });
function critical(src, extra = [], skip = []) {
  let out = "";
  for (const r of splitRules(src.replace(/\/\*[\s\S]*?\*\//g, ""))) {
    if (r.head.startsWith("@media")) {
      const inner = critical(r.body, extra, skip);
      if (inner) out += `${r.head}{${inner}}`;
    } else if (isCrit(r.head, extra, skip)) out += `${r.head}{${r.body}}`;
  }
  return out;
}

const FONTS = [
  { file: "cormorant-garamond-normal.woff2", family: "Cormorant Garamond", style: "normal", weight: "500 700" },
  { file: "cormorant-garamond-italic.woff2", family: "Cormorant Garamond", style: "italic", weight: "500 700" },
  { file: "manrope.woff2", family: "Manrope", style: "normal", weight: "400 700" },
];
const fontFaces = FONTS.map((f) => `@font-face{font-family:"${f.family}";font-style:${f.style};font-weight:${f.weight};font-display:swap;src:url(/assets/fonts/${f.file}) format("woff2")}`).join("");
// fontes reserva com métricas ajustadas (reduz o deslocamento quando a fonte final chega); ver FALLBACKS em tools/fallbacks.json
let fallbackCss = "";
try { fallbackCss = read("tools/fallbacks.css").trim(); } catch (e) {}

// regras do bloco "O que ter em mãos" (".maos", ".hero--maos") só entram no CSS crítico das páginas que usam o bloco
const criticalCss = minify(fontFaces + fallbackCss + critical(css, [], ["maos"]));
// páginas com o bloco "O que ter em mãos" (TEMAS[].maos): o bloco fica logo abaixo do topo, então o CSS dele (e do .section) também é crítico (evita CLS)
const criticalCssMaos = minify(fontFaces + fallbackCss + critical(css, ["maos", ".section", ".sec-head"]));
const fullCssMin = minify(css);
write("assets/styles.min.css", fullCssMin + "\n");

/* ---------- LP própria (/usucapiao): CSS combinado só dela ---------- */
const LPS = { usucapiao: { template: "src/usucapiao.template.html", css: "src/usucapiao.css", out: "assets/lp-usucapiao.min.css" } };
for (const lp of Object.values(LPS)) {
  const lpCss = css + "\n" + read(lp.css);
  // na LP a seção "Situações" já aparece na 1ª tela (não há índice nem cards), então o espaçamento dela também é crítico (evita CLS)
  lp.criticalCss = minify(fontFaces + fallbackCss + critical(lpCss, [".section", ".sec-head", ".lp-situ", ".lp-cta-row"], ["maos"]));
  lp.fullMin = minify(lpCss);
  write(lp.out, lp.fullMin + "\n");
}

/* ---------- Imagem do topo (preload) ---------- */
const IMG_SRCSET = "/assets/img/roberta-e-sandra-768.webp 768w, /assets/img/roberta-e-sandra-1536.webp 1536w";
const IMG_SIZES = "(max-width: 960px) calc(100vw - 40px), 472px";
const preloads = [
  `<link rel="preload" as="image" type="image/webp" href="/assets/img/roberta-e-sandra-768.webp" imagesrcset="${IMG_SRCSET}" imagesizes="${IMG_SIZES}" fetchpriority="high">`,
  ...FONTS.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/${f.file}" crossorigin>`),
].join("\n  ");
const reservaCookies = `<script>try{if(localStorage.getItem("lh_consent")===null)document.documentElement.classList.add("pede-cookies")}catch(e){document.documentElement.classList.add("pede-cookies")}</script>`;
const montaStyles = (crit) => [
  reservaCookies,
  `<style>${crit}</style>`,
  `<link rel="stylesheet" href="/assets/styles.min.css" media="print" onload="this.media='all';this.onload=null">`,
  `<noscript><link rel="stylesheet" href="/assets/styles.min.css"></noscript>`,
].join("\n  ");
const styles = montaStyles(criticalCss);
const stylesMaos = montaStyles(criticalCssMaos);
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- CTAs de atendimento: ação concreta no WhatsApp + o que vem depois ---------- */
const ICO_WA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
const microP = (txt, cls = "cta-micro") => `<p class="${cls}">${esc(txt)}</p>`;
// rodapé e botão fixo (iguais na home e nas LPs): só o rótulo muda
function ctasRodapeFab(h, c) {
  const sub = (a, b) => { if (!h.includes(a)) throw new Error("trecho não encontrado (rodapé/fixo): " + a.slice(0, 60)); h = h.replace(a, b); };
  const f = c.fab;
  sub('<a href="#" data-wa="rodape">WhatsApp</a>', `<a href="#" data-wa="rodape">WhatsApp: ${esc(f.charAt(0).toLowerCase() + f.slice(1))}</a>`);
  sub('aria-label="Fale com nossa equipe pelo WhatsApp">\n  <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg><span>Fale com nossa equipe</span>', `aria-label="${esc(f)} (abre o WhatsApp)">\n  ${ICO_WA}<span>${esc(f)}</span>`);
  return h;
}
// páginas feitas a partir do modelo da home (home e páginas de tema)
function ctasHome(h, tema) {
  const c = CTAS[tema || "home"], t = tema ? TEMAS[tema] : null;
  const sub = (a, b) => { const ok = a instanceof RegExp ? a.test(h) : h.includes(a); if (!ok) throw new Error("trecho não encontrado (CTAs): " + String(a).slice(0, 70)); h = h.replace(a, b); };
  sub("</svg> Fale conosco", `</svg> ${esc(c.topo)}`);
  if (!tema) sub(/(data-wa="hero">\s*<svg[^>]*>.*?<\/svg>) Fale com nossa equipe/s, `$1 ${esc(c.label)}`);
  // aviso sob o botão do topo (obra e contratos já têm o próprio, em TEMAS.micro)
  if (!(t && t.micro)) sub(/(<div class="hero__cta">[\s\S]*?<\/div>)/, `$1\n      ${microP(c.micro, "cta-micro hero__micro")}`);
  sub('aria-label="Fale com nossa equipe pelo WhatsApp">\n      <picture>', `aria-label="${esc(c.label)} (abre o WhatsApp)">\n      <picture>`);
  sub('</svg> Fale com nossa equipe</span>\n      <figcaption>', `</svg> ${esc(c.topo)}</span>\n      <figcaption>`);
  const pilar = (area, x) => sub(`data-wa="pilar" data-area="${area}">${ICO_WA} Converse sobre o seu caso</a>`, `data-wa="pilar" data-area="${area}">${ICO_WA} ${esc(x.label)}</a>\n      ${microP(x.micro)}`);
  pilar("obra", CTAS.obra); pilar("contratos", CTAS.contratos); pilar("inventario", CTAS.regularizacao);
  sub(`${ICO_WA} FALE CONOSCO!</a></div>`, `${ICO_WA} ${esc(c.label)}</a>${microP(c.curto)}</div>`);
  sub("<p>Conte seu caso e receba uma orientação clara sobre os próximos passos.</p>", `<p>${esc(c.finalP)}</p>`);
  sub(`data-wa="cta-final">${ICO_WA} Fale com nossa equipe</a>`, `data-wa="cta-final">${ICO_WA} ${esc(c.label)}</a>`);
  return ctasRodapeFab(h, c);
}

/* ---------- HTML ---------- */
let tpl = read("src/index.template.html");
const rootAbs = (h) => h.replace(/(=")assets\//g, '$1/assets/').replace(/(, )assets\//g, "$1/assets/");

function montar({ tema }) {
  let h = tpl
    .replace("<!--BUILD:preloads-->", preloads)
    .replace("<!--BUILD:styles-->", tema && TEMAS[tema].maos ? stylesMaos : styles)
    .replace("<!--BUILD:script-->", '<script src="/script.js" defer></script>')
    .replace("<!--BUILD:body-->", tema ? `<body data-tema="${tema}" data-static>` : "<body>");
  h = rootAbs(h);
  h = ctasHome(h, tema);
  if (!tema) return h;
  const t = TEMAS[tema];
  const sub = (a, b) => { const achou = a instanceof RegExp ? a.test(h) : h.includes(a); if (!achou) throw new Error("trecho não encontrado: " + String(a).slice(0, 60)); h = h.replace(a, b); };
  const titulo = `${t.eyebrow} | Roberta Moreira e Sandra Quaresma`;
  sub(/<title>.*?<\/title>/, `<title>${titulo}</title>`);
  sub(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${t.lead.replace(/"/g, "&quot;")}">`);
  sub(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${titulo}">`);
  sub('<p class="eyebrow">Advocacia imobiliária</p>', `<p class="eyebrow">${t.eyebrow}</p>`);
  sub(/<h1>.*?<\/h1>/, `<h1>${t.h1}</h1>`);
  sub(/<p class="lead">.*?<\/p>/, `<p class="lead">${t.lead}</p>`);
  sub(/(data-wa="hero">\s*<svg[^>]*>.*?<\/svg>) Fale com nossa equipe/s, `$1 ${t.cta}`);
  if (t.micro) sub('<section class="hero">', '<section class="hero hero--maos">');
  if (t.micro) sub(/(<div class="hero__cta">[\s\S]*?<\/div>)/, `$1\n      <p class="maos__micro maos__micro--hero">${esc(t.micro)}</p>`);
  if (t.maos) {
    const ico = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
    const bloco = `<!-- ============ O QUE TER EM MÃOS (texto aguardando validação das advogadas) ============ -->
<section class="section maos" id="em-maos">
  <div class="shell">
    <header class="sec-head maos__head">
      <p class="eyebrow">${esc(t.maos.eyebrow)}</p>
      <h2>${esc(t.maos.titulo)}</h2>
      <p>${esc(t.maos.lead)}</p>
    </header>
    <ul class="maos__list">
${t.maos.itens.map((i) => `      <li>${esc(i)}</li>`).join("\n")}
    </ul>
    <div class="maos__cta">
      <a class="btn btn--wa btn--lg" href="#" data-wa="em-maos">${ico} ${esc(t.cta)}</a>
      <p class="maos__micro">${esc(t.micro)}</p>
    </div>
  </div>
</section>

`;
    sub("<!-- ============ RECONHECE A SITUAÇÃO ============ -->", bloco + "<!-- ============ RECONHECE A SITUAÇÃO ============ -->");
  }
  return h;
}

// Blocos da home reaproveitados pela LP (extraídos do modelo, nunca copiados à mão)
const pega = (re, nome) => { const m = tpl.match(re); if (!m) throw new Error("bloco não encontrado no modelo da home: " + nome); return m[0]; };
const COMPARTILHADO = {
  trackers: pega(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Cadê o Lead -->/, "trackers"),
  "gtm-noscript": pega(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/, "noscript"),
  sprite: pega(/<svg width="0" height="0" style="position:absolute" aria-hidden="true">[\s\S]*?<\/svg>/, "sprite"),
  footer: pega(/<footer class="footer">[\s\S]*?<\/footer>/, "rodapé"),
  fab: pega(/<!-- WhatsApp flutuante -->\s*<a class="fab"[\s\S]*?<\/a>/, "botão fixo"),
  modal: pega(/<!-- Formulário de contato[\s\S]*?<\/dialog>/, "modal"),
};
function montarLP(tema) {
  const lp = LPS[tema];
  let h = read(lp.template);
  const link = `/assets/lp-${tema}.min.css`;
  const stylesLP = [reservaCookies, `<style>${lp.criticalCss}</style>`, `<link rel="stylesheet" href="${link}" media="print" onload="this.media='all';this.onload=null">`, `<noscript><link rel="stylesheet" href="${link}"></noscript>`].join("\n  ");
  // texto do modal só nesta LP (Fase 2): título e subtítulo
  let modal = COMPARTILHADO.modal;
  const subModal = (a, b) => { if (!modal.includes(a)) throw new Error("trecho do modal não encontrado: " + a.slice(0, 40)); modal = modal.replace(a, b); };
  subModal("Antes de abrir a conversa", "Para as advogadas falarem com você.");
  subModal("Preencha para as advogadas já saberem quem é você e o que precisa.", "Informe nome, telefone e o assunto. Em seguida, abrimos a conversa no WhatsApp.");
  // endereço do rodapé ainda não definido: o parágrafo fica no HTML (id fAddr) mas oculto e vazio nesta LP
  let footer = COMPARTILHADO.footer;
  const fa = '<p class="muted" id="fAddr">Endereço e modalidade de atendimento a confirmar.</p>';
  if (!footer.includes(fa)) throw new Error("#fAddr não encontrado no rodapé");
  footer = footer.replace(fa, '<p class="muted" id="fAddr" hidden></p>');
  const mapa = { preloads, styles: stylesLP, trackers: COMPARTILHADO.trackers, "gtm-noscript": COMPARTILHADO["gtm-noscript"], sprite: COMPARTILHADO.sprite, footer, fab: COMPARTILHADO.fab, modal,
    script: '<script src="/script.js" defer></script>', body: `<body data-tema="${tema}" data-static>` };
  for (const [k, v] of Object.entries(mapa)) {
    const marca = `<!--BUILD:${k}-->`;
    if (!h.includes(marca)) throw new Error("marcador ausente no modelo da LP: " + marca);
    h = h.split(marca).join(v);
  }
  const cu = CTAS.usucapiao;
  const sl = (a, b) => { if (!h.includes(a)) throw new Error("trecho não encontrado na LP: " + a.slice(0, 60)); h = h.replace(a, b); };
  sl("</svg> Fale conosco", `</svg> ${esc(cu.topo)}`);
  sl("</svg> Quero saber se o meu caso se encaixa</a>", `</svg> ${esc(cu.label)}</a>`);
  sl('<p class="hero__micro">Atendimento direto das advogadas, pelo WhatsApp.</p>', `<p class="hero__micro">${esc(cu.micro)}</p>`);
  sl('aria-label="Falar com as advogadas pelo WhatsApp"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> Falar com as advogadas</button>', `aria-label="${esc(cu.label)} (abre o WhatsApp)">${ICO_WA} ${esc(cu.topo)}</button>`);
  sl(`data-wa="indice">${ICO_WA} Falar com as advogadas no WhatsApp</a>`, `data-wa="indice">${ICO_WA} ${esc(cu.label)}</a>\n      ${microP(cu.curto)}`);
  sl(`data-wa="como-funciona">${ICO_WA} Quero essa orientação</a>`, `data-wa="como-funciona">${ICO_WA} ${esc(cu.label)}</a>\n      ${microP(cu.curto)}`);
  sl("<p>Fale com as advogadas e receba uma orientação clara sobre os próximos passos. Cada caso é analisado individualmente; isso não é promessa de resultado.</p>", `<p>${esc(cu.finalP)}</p>`);
  sl(`data-wa="cta-final">${ICO_WA} Quero uma orientação sobre o meu caso</a>`, `data-wa="cta-final">${ICO_WA} ${esc(cu.label)}</a>`);
  h = ctasRodapeFab(h, cu);
  return rootAbs(h);
}

write("index.html", montar({ tema: "" }));
const gerados = ["index.html", "assets/styles.min.css"];
for (const tema of Object.keys(TEMAS)) {
  write(`tema-${tema}.html`, LPS[tema] ? montarLP(tema) : montar({ tema }));
  gerados.push(`tema-${tema}.html`);
}
for (const lp of Object.values(LPS)) gerados.push(lp.out);
const kb = (f) => (fs.statSync(path.join(root, f)).size / 1024).toFixed(1) + " KB";
console.log("Gerado:", gerados.map((f) => `${f} (${kb(f)})`).join("\n        "));
console.log(`CSS crítico inline: ${(criticalCss.length / 1024).toFixed(1)} KB | CSS completo minificado: ${(fullCssMin.length / 1024).toFixed(1)} KB (original ${(css.length / 1024).toFixed(1)} KB)`);
