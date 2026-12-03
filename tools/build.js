#!/usr/bin/env node
/**
 * Build estático do site (sem dependências).
 *
 *   node tools/build.js                       build de PRÉVIA (padrão): rascunhos [ADV] visíveis e páginas só de prévia
 *   ADV_MARCAS=0 node tools/build.js          sem as marcas [ADV] (só depois do aval das advogadas)
 *   PREVIA=0 node tools/build.js              sem as páginas só de prévia (/adjudicacao-compulsoria e /privacidade) e sem links para elas
 *
 * Entrada (edite estes):
 *   src/index.template.html   página inicial (institucional)
 *   src/paginas.js            conteúdo das LPs por assunto, rascunhos [ADV], privacidade (rascunho) e 404
 *   src/lp.css                CSS extra das LPs (somado a styles.css)
 *   styles.css                CSS completo (fonte)
 *   script.js                 JS (TEMAS: mensagem do WhatsApp por assunto etc.)
 *   src/fonts/*.woff2         fontes (o build copia com hash no nome)
 *
 * Saída (gerada, é o que vai ao ar, NÃO edite à mão):
 *   index.html, tema-<assunto>.html, tema-privacidade.html (prévia), 404.html
 *   assets/styles.<hash>.css  CSS da página inicial   |  assets/lp.<hash>.css  CSS das LPs, privacidade e 404
 *   assets/fonts/<nome>.<hash>.woff2
 *   _redirects (rotas curtas) e _headers (cache longo SÓ nos arquivos com hash no nome)
 *
 * Em cada página: CSS crítico inline, fontes próprias com preload e a foto do topo pré-carregada.
 * Os scripts do GTM, Clarity e Cadê o Lead ficam exatamente como estão no modelo da home.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, c) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), c); };
const PREVIA = process.env.PREVIA !== "0";
const ADV_MARCAS = process.env.ADV_MARCAS !== "0";
const SITE = "https://adv-roesandra.netlify.app"; // domínio atual; a imagem de prévia social precisa de endereço absoluto
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);

/* ---------- Marcação de rascunho [ADV] ---------- */
const A = (t, original) => ({ __adv: true, t, original });
const semTags = (s) => String(s).replace(/<[^>]+>/g, "");
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// R: texto para o corpo da página (aceita HTML nos textos); T: texto puro, para atributos e <title>
const R = (x) => {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (!x.__adv) return "";
  const span = ADV_MARCAS ? `<span class="adv" data-adv>${x.t}</span>` : x.t;
  const ref = ADV_MARCAS && x.original ? `<!-- [ADV] texto original de referência: ${semTags(x.original).replace(/--/g, "—")} -->` : "";
  return span + ref;
};
const T = (x) => semTags(typeof x === "string" ? x : x.t);
// texto de botão: texto puro dentro do botão; a marca [ADV] vira um anel amarelo + selo no próprio botão (não alarga o botão no celular)
const advBtn = (x) => (ADV_MARCAS && x && x.__adv ? " adv-btn" : "");
const botao = (wa, label, extra = "btn btn--wa btn--lg", area = "") => `<a class="${extra}${advBtn(label)}" href="#" data-wa="${wa}"${area ? ` data-area="${area}"` : ""}>${ICO} ${esc(T(label))}</a>`;
const micro = (x, cls = "cta-micro") => `<p class="${cls}">${R(x)}</p>`;

const PAG = require("../src/paginas.js")(A, { PREVIA });

/* ---------- TEMAS (fonte única: script.js) ---------- */
const js = read("script.js");
const m = js.match(/const TEMAS = (\{[\s\S]*?\n\});/);
if (!m) throw new Error("TEMAS não encontrado em script.js");
const TEMAS = new Function("return " + m[1])();
for (const lp of PAG.LPS) if (!TEMAS[lp.tema]) throw new Error("TEMAS sem o assunto " + lp.tema + " (script.js)");

/* ---------- Fontes com hash no nome ---------- */
const FONTS = [
  { file: "cormorant-garamond-normal.woff2", family: "Cormorant Garamond", style: "normal", weight: "500 700" },
  { file: "cormorant-garamond-italic.woff2", family: "Cormorant Garamond", style: "italic", weight: "500 700" },
  { file: "manrope.woff2", family: "Manrope", style: "normal", weight: "400 700" },
];
const fontesVivas = new Set();
for (const f of FONTS) {
  const buf = fs.readFileSync(path.join(root, "src/fonts", f.file));
  f.url = `/assets/fonts/${f.file.replace(/\.woff2$/, "")}.${hash(buf)}.woff2`;
  write(f.url.slice(1), buf);
  fontesVivas.add(path.basename(f.url));
}
const fontFaces = FONTS.map((f) => `@font-face{font-family:"${f.family}";font-style:${f.style};font-weight:${f.weight};font-display:swap;src:url(${f.url}) format("woff2")}`).join("");

/* ---------- CSS ---------- */
const css = read("styles.css");
const minify = (c) =>
  c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/;}/g, "}").trim();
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
const CRIT = [".cta-micro", ".adv-btn", ".shell", ".eyebrow", ".btn", ".ico", ".topbar", ".brand", ".nav", ".hero", ".lead", ".photo", ".topics", ".situ__other", ".linkbtn", ".tico", ".cap__", ".fab", "data-leadhub-consent", ":focus-visible", ".skip", ".adv"];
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
let fallbackCss = "";
try { fallbackCss = read("tools/fallbacks.css").trim(); } catch (e) {}

// página inicial
const cssHome = minify(css);
const homeFile = `assets/styles.${hash(cssHome)}.css`;
write(homeFile, cssHome + "\n");
const criticalHome = minify(fontFaces + fallbackCss + critical(css, [], ["maos"]));
// LPs, privacidade e 404 (o bloco "O que ter em mãos" e a seção "Situações" já aparecem logo abaixo do topo: o CSS deles também é crítico, evita CLS)
const cssLpFonte = css + "\n" + read("src/lp.css");
const cssLp = minify(cssLpFonte);
const lpFile = `assets/lp.${hash(cssLp)}.css`;
write(lpFile, cssLp + "\n");
const criticalLp = minify(fontFaces + fallbackCss + critical(cssLpFonte, [".section", ".sec-head", ".lp-", ".maos", ".legal", ".pend"]));
// remove CSS e fontes antigos (nomes com hash de versões anteriores e os nomes sem hash)
for (const f of fs.readdirSync(path.join(root, "assets"))) {
  if (/^(styles|lp)\..*\.css$|^(styles|lp-usucapiao)\.min\.css$/.test(f) && !`assets/${f}`.match(new RegExp(`^(${homeFile}|${lpFile})$`))) fs.unlinkSync(path.join(root, "assets", f));
}
for (const f of fs.readdirSync(path.join(root, "assets/fonts"))) if (!fontesVivas.has(f)) fs.unlinkSync(path.join(root, "assets/fonts", f));

/* ---------- Cabeça das páginas ---------- */
const IMG_SRCSET = "/assets/img/roberta-e-sandra-768.webp 768w, /assets/img/roberta-e-sandra-1536.webp 1536w";
const IMG_SIZES = "(max-width: 960px) calc(100vw - 40px), 472px";
const preloads = [
  `<link rel="preload" as="image" type="image/webp" href="/assets/img/roberta-e-sandra-768.webp" imagesrcset="${IMG_SRCSET}" imagesizes="${IMG_SIZES}" fetchpriority="high">`,
  ...FONTS.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${f.url}" crossorigin>`),
].join("\n  ");
const reservaCookies = `<script>try{if(localStorage.getItem("lh_consent")===null)document.documentElement.classList.add("pede-cookies")}catch(e){document.documentElement.classList.add("pede-cookies")}</script>`;
const montaStyles = (crit, href) => [
  reservaCookies,
  `<style>${crit}</style>`,
  `<link rel="stylesheet" href="/${href}" media="print" onload="this.media='all';this.onload=null">`,
  `<noscript><link rel="stylesheet" href="/${href}"></noscript>`,
].join("\n  ");
const stylesHome = montaStyles(criticalHome, homeFile);
const stylesLp = montaStyles(criticalLp, lpFile);

// ícone (o projeto não tinha favicon; este é derivado do monograma do cabeçalho) e prévia social (foto da dupla, já usada no topo do site)
const metaExtra = (urlPath, titulo, desc) => `  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
  <meta property="og:site_name" content="Roberta Moreira e Sandra Quaresma">
  <meta property="og:url" content="${SITE}${urlPath}">
  <meta property="og:image" content="${SITE}/assets/img/roberta-e-sandra.jpg">
  <meta property="og:image:width" content="1536">
  <meta property="og:image:height" content="1024">
  <meta property="og:image:alt" content="Dra. Roberta Moreira e Dra. Sandra Quaresma">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(titulo)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${SITE}/assets/img/roberta-e-sandra.jpg">`;

/* ---------- Blocos da home reaproveitados pelas demais páginas (extraídos do modelo, nunca copiados à mão) ---------- */
const tpl = read("src/index.template.html");
const pega = (re, nome) => { const mm = tpl.match(re); if (!mm) throw new Error("bloco não encontrado no modelo da home: " + nome); return mm[0]; };
const COMPARTILHADO = {
  trackers: pega(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Cadê o Lead -->/, "trackers"),
  "gtm-noscript": pega(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/, "noscript"),
  sprite: pega(/<svg width="0" height="0" style="position:absolute" aria-hidden="true">[\s\S]*?<\/svg>/, "sprite"),
  footer: pega(/<footer class="footer">[\s\S]*?<\/footer>/, "rodapé"),
  fab: pega(/<!-- WhatsApp flutuante -->\s*<a class="fab"[\s\S]*?<\/a>/, "botão fixo"),
  modal: pega(/<!-- Formulário de contato[\s\S]*?<\/dialog>/, "modal"),
};
const rootAbs = (h) => h.replace(/(=")assets\//g, '$1/assets/').replace(/(, )assets\//g, "$1/assets/");
const ICO = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
const PULAR = `<a class="skip" href="#conteudo">${R(PAG.PULAR)}</a>`;

/* ---------- Página inicial ---------- */
function montarHome() {
  let h = tpl
    .replace("<!--BUILD:preloads-->", preloads)
    .replace("<!--BUILD:styles-->", stylesHome)
    .replace("<!--BUILD:script-->", '<script src="/script.js" defer></script>')
    .replace("<!--BUILD:body-->", "<body>");
  h = rootAbs(h);
  const sub = (a, b) => { if (!h.includes(a)) throw new Error("trecho não encontrado na home: " + a.slice(0, 70)); h = h.replace(a, b); };
  const titulo = "Roberta Moreira e Sandra Quaresma | Direito Imobiliário";
  sub('<meta property="og:locale" content="pt_BR">', `<meta property="og:locale" content="pt_BR">\n${metaExtra("/", titulo, "Problema com seu imóvel? Analisamos seu caso e orientamos o melhor caminho.")}`);
  // link de salto e destino do salto
  sub("<!-- End Google Tag Manager (noscript) -->", `<!-- End Google Tag Manager (noscript) -->\n${PULAR}`);
  sub("<main>", '<main id="conteudo" tabindex="-1">');
  // frases apontadas (rascunho [ADV]; o texto original fica de referência no comentário)
  sub("oferecendo assessoria jurídica especializada em todas as etapas", `oferecendo ${R(A("orientação jurídica em Direito Imobiliário", "assessoria jurídica especializada"))} em todas as etapas`);
  sub("<h2>Cada dia de espera pode custar caro ao seu patrimônio.</h2>", `<h2>${R(A("Entender a sua situação com clareza ajuda a decidir os próximos passos.", "Cada dia de espera pode custar caro ao seu patrimônio."))}</h2>`);
  // CTAs de atendimento: ação concreta no WhatsApp + o que vem depois (rascunho [ADV]); fonte: PAG.CTAS
  const H = PAG.CTAS.home;
  sub(`<a class="btn btn--sm btn--wa" href="#" data-wa="topo">
      <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> Fale conosco
    </a>`, botao("topo", H.topo, "btn btn--sm btn--wa"));
  sub(`<a class="btn btn--wa btn--lg" href="#" data-wa="hero">
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> Fale com nossa equipe
        </a>
      </div>`, `${botao("hero", H.label)}
      </div>
      ${micro(H.micro, "cta-micro hero__micro")}`);
  sub('<button type="button" class="linkbtn" data-wa="indice">Conte seu caso →</button>', `<button type="button" class="linkbtn" data-wa="indice">${R(A("Conte sua situação no WhatsApp →", "Conte seu caso →"))}</button>`);
  sub('aria-label="Fale com nossa equipe pelo WhatsApp">\n      <picture>', `aria-label="${esc(T(H.label))} (abre o WhatsApp)">\n      <picture>`);
  sub('<span class="photo__tap" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24"><use href="#i-wa"/></svg> Fale com nossa equipe</span>', `<span class="photo__tap${advBtn(H.topo)}" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24"><use href="#i-wa"/></svg> ${esc(T(H.topo))}</span>`);
  const pilar = (area, b) => sub(`<a class="btn btn--wa" href="#" data-wa="pilar" data-area="${area}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> Converse sobre o seu caso</a>`, `${botao("pilar", b.label, "btn btn--wa", area)}\n      ${micro(b.micro)}`);
  pilar("obra", PAG.CTAS.obra); pilar("contratos", PAG.CTAS.contratos); pilar("inventario", PAG.CTAS.regularizacao);
  sub('<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> FALE CONOSCO!</a></div>', `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> ${esc(T(H.label))}</a>${micro(H.curto)}</div>`);
  sub('<a class="btn btn--wa btn--lg" href="#" data-wa="como-funciona">', `<a class="btn btn--wa btn--lg${advBtn(H.label)}" href="#" data-wa="como-funciona">`);
  sub('<p>Conte seu caso e receba uma orientação clara sobre os próximos passos.</p>', `<p>${R(A(H.finalP.t, "Conte seu caso e receba uma orientação clara sobre os próximos passos."))}</p>`);
  sub('<a class="btn btn--wa btn--lg" href="#" data-wa="cta-final"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg> Fale com nossa equipe</a>', botao("cta-final", H.label));
  sub('<a href="#" data-wa="rodape">WhatsApp</a>', `<a href="#" data-wa="rodape">${R(A("WhatsApp: conte sua situação", "WhatsApp"))}</a>`);
  h = fabDe(H, h);
  // interligação por assunto
  const links = (...ks) => ks.filter((k) => PREVIA || !PAG.ROTAS[k].previa).map((k) => `<a href="${PAG.ROTAS[k].href}">${R(PAG.ROTAS[k].nome)}</a>`).join("\n          ");
  const bloco = (rotulo, ...ks) => `      <p class="pillar__links"><span>${R(A(rotulo))}</span>\n          ${links(...ks)}</p>\n      `;
  sub(`<a class="btn btn--wa${advBtn(PAG.CTAS.obra.label)}" href="#" data-wa="pilar" data-area="obra">`, bloco("Veja a página sobre:", "obra") + `<a class="btn btn--wa${advBtn(PAG.CTAS.obra.label)}" href="#" data-wa="pilar" data-area="obra">`);
  sub(`<a class="btn btn--wa${advBtn(PAG.CTAS.contratos.label)}" href="#" data-wa="pilar" data-area="contratos">`, bloco("Veja a página sobre:", "contratos") + `<a class="btn btn--wa${advBtn(PAG.CTAS.contratos.label)}" href="#" data-wa="pilar" data-area="contratos">`);
  sub(`<a class="btn btn--wa${advBtn(PAG.CTAS.regularizacao.label)}" href="#" data-wa="pilar" data-area="inventario">`, bloco("Veja as páginas sobre:", "inventario", "gaveta", "usucapiao", "adjudicacao") + `<a class="btn btn--wa${advBtn(PAG.CTAS.regularizacao.label)}" href="#" data-wa="pilar" data-area="inventario">`);
  return h;
}

/* ---------- Estrutura comum das demais páginas ---------- */
const HEADER = (b) => `<header class="topbar" id="topo">
  <div class="shell topbar__in">
    <a class="brand" href="/" aria-label="Roberta Moreira e Sandra Quaresma, página inicial">
      <span class="brand__mark">R<i>&amp;</i>S</span>
      <span class="brand__txt">Roberta Moreira <i>e</i> Sandra Quaresma<small>Direito Imobiliário</small></span>
    </a>
    ${botao("topo", b.topo, "btn btn--sm btn--wa")}
  </div>
</header>`;
const FOTO = (b) => `<figure class="hero__photo photo has-img" data-ratio="5/4">
      <picture>
        <source type="image/webp" srcset="/assets/img/roberta-e-sandra-768.webp 768w, /assets/img/roberta-e-sandra-1536.webp 1536w" sizes="${IMG_SIZES}">
        <img src="/assets/img/roberta-e-sandra.jpg" width="1536" height="1024" alt="Dra. Roberta Moreira e Dra. Sandra Quaresma" fetchpriority="high" decoding="async">
      </picture>
      <button type="button" class="photo__tap${advBtn(b.topo)}" data-wa="foto" aria-label="${esc(T(b.label))} (abre o WhatsApp)">${ICO} ${esc(T(b.topo))}</button>
      <figcaption><b>Dra. Roberta Moreira</b> e <b>Dra. Sandra Quaresma</b><span class="cap__sub"><br>Advogadas de Direito Imobiliário</span></figcaption>
    </figure>`;
const SOBRE = `<section class="section about" id="sobre">
  <div class="shell">
    <header class="sec-head">
      <p class="eyebrow">Quem vai atender você</p>
      <h2>Duas advogadas, atendimento direto.</h2>
      <p>Você fala com quem vai analisar o caso.</p>
    </header>
    <div class="people">
      <article class="person">
        <figure class="photo has-img" data-ratio="4/5"><img src="/assets/img/roberta.webp" width="600" height="1067" alt="Dra. Roberta Moreira" loading="lazy" decoding="async"></figure>
        <div class="person__txt">
          <h3>Dra. Roberta Moreira</h3>
          <p class="role">OAB/SP 200.284 · Advogada desde 2002</p>
        </div>
      </article>
      <article class="person">
        <figure class="photo has-img" data-ratio="4/5"><img src="/assets/img/sandra-2.webp" width="800" height="1200" alt="Dra. Sandra Quaresma" loading="lazy" decoding="async"></figure>
        <div class="person__txt">
          <h3>Dra. Sandra Quaresma</h3>
          <p class="role">OAB/SP 240.075 · Advogada desde 2005</p>
        </div>
      </article>
    </div>
    <!-- CITAÇÃO: só entra com o OK das advogadas. Para ativar, tirar o comentário:
    <blockquote class="quote">“Mais do que conhecer a lei, é preciso compreender a realidade de cada cliente.”<cite>Dra. Sandra Quaresma</cite></blockquote>
    -->
  </div>
</section>`;

// "Também atuamos em": todas as outras páginas por assunto (nunca a própria, nunca uma página que não exista no build)
function tambem(selfTema) {
  const ks = PAG.ORDEM.filter((k) => k !== selfTema && (PREVIA || !PAG.ROTAS[k].previa));
  const itens = ks.map((k) => `      <li><a href="${PAG.ROTAS[k].href}">${R(PAG.ROTAS[k].nome)}</a></li>`);
  itens.push(`      <li><a href="${PAG.TAMBEM.todas.href}">${R(PAG.TAMBEM.todas.nome)}</a></li>`);
  return `<section class="lp-also" aria-label="Outras áreas de atuação">
  <div class="shell lp-also__in">
    <p class="lp-also__t">${PAG.TAMBEM.titulo}</p>
    <ul class="lp-also__list">
${itens.join("\n")}
    </ul>
  </div>
</section>`;
}

function cabecaLP({ titulo, desc, ogDesc, urlPath }) {
  const t = `${T(titulo)} | Roberta Moreira e Sandra Quaresma`;
  return `<meta name="theme-color" content="#0b1220">
  <title>${esc(t)}</title>
  <meta name="description" content="${esc(T(desc))}">
  <meta property="og:title" content="${esc(t)}">
  <meta property="og:description" content="${esc(T(ogDesc || desc))}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
${metaExtra(urlPath, t, T(ogDesc || desc))}
  <meta name="robots" content="noindex"><!-- remover quando a página for ao ar no domínio definitivo -->`;
}

function modalLP() {
  let modal = COMPARTILHADO.modal;
  const sub = (a, b) => { if (!modal.includes(a)) throw new Error("trecho do modal não encontrado: " + a.slice(0, 40)); modal = modal.replace(a, b); };
  sub("Antes de abrir a conversa", "Para as advogadas falarem com você.");
  sub("Preencha para as advogadas já saberem quem é você e o que precisa.", "Informe nome, telefone e o assunto. Em seguida, abrimos a conversa no WhatsApp.");
  return modal;
}
const fabDe = (b, html) => {
  const a = '<a class="fab" href="#" data-wa="flutuante" aria-label="Fale com nossa equipe pelo WhatsApp">';
  const s = "<span>Fale com nossa equipe</span>";
  if (!html.includes(a) || !html.includes(s)) throw new Error("botão fixo não encontrado");
  return html.replace(a, `<a class="fab${advBtn(b.fab)}" href="#" data-wa="flutuante" aria-label="${esc(T(b.fab))} (abre o WhatsApp)">`).replace(s, `<span>${esc(T(b.fab))}</span>`);
};
function footerLP(b) {
  // endereço do rodapé ainda não definido: o parágrafo fica no HTML (id fAddr) mas oculto e vazio nestas páginas
  const fa = '<p class="muted" id="fAddr">Endereço e modalidade de atendimento a confirmar.</p>';
  if (!COMPARTILHADO.footer.includes(fa)) throw new Error("#fAddr não encontrado no rodapé");
  const lk = '<a href="#" data-wa="rodape">WhatsApp</a>';
  if (!COMPARTILHADO.footer.includes(lk)) throw new Error("link de WhatsApp do rodapé não encontrado");
  const f = T(b.fab); const rot = A(`WhatsApp: ${f.charAt(0).toLowerCase()}${f.slice(1)}`, "WhatsApp");
  return COMPARTILHADO.footer.replace(fa, '<p class="muted" id="fAddr" hidden></p>').replace(lk, `<a href="#" data-wa="rodape">${R(rot)}</a>`);
}

function montarPagina({ cabeca, bodyAttr, main, botoes }) {
  return `<!doctype html>
<!--
  Gerada por tools/build.js (dados em src/paginas.js). Não edite o arquivo gerado.
  Reaproveitado do modelo da home (injetado pelo build, sem cópia): bloco GTM/Clarity/Cadê o Lead, sprite de ícones, rodapé, botão fixo e modal.
-->
<html lang="pt-BR" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${preloads}
  ${COMPARTILHADO.trackers}
  ${cabeca}
  ${stylesLp}
  <script>document.documentElement.classList.remove("no-js");</script>
</head>
<body${bodyAttr}>
${COMPARTILHADO["gtm-noscript"]}
${PULAR}

${HEADER(botoes)}

<main id="conteudo" tabindex="-1">
${main}
</main>

${footerLP(botoes)}

${fabDe(botoes, COMPARTILHADO.fab)}

${modalLP()}

${COMPARTILHADO.sprite}

<script src="/script.js" defer></script>
</body>
</html>
`;
}

/* ---------- LP por assunto ---------- */
function montarLP(lp) {
  const h = lp.hero;
  const maos = lp.maos ? `<!-- ============ O QUE TER EM MÃOS ============ -->
<section class="section maos" id="em-maos">
  <div class="shell">
    <header class="sec-head maos__head">
      <p class="eyebrow">${R(lp.maos.eyebrow)}</p>
      <h2>${R(lp.maos.titulo)}</h2>
      <p>${R(lp.maos.lead)}</p>
    </header>
    <ul class="maos__list">
${lp.maos.itens.map((i) => `      <li>${R(i)}</li>`).join("\n")}
    </ul>
    <div class="maos__cta">
      ${botao("em-maos", h.cta)}
      ${micro(h.micro, "maos__micro")}
    </div>
  </div>
</section>
` : "";
  const s = lp.situacoes, p = lp.passos, f = lp.faq, c = lp.cta;
  const main = `<!-- ============ TOPO ============ -->
<section class="hero lp-hero${lp.maos ? " hero--maos" : ""}" id="${lp.heroId}">
  <div class="shell hero__in">
    <div class="hero__copy">
      <p class="eyebrow">${R(h.eyebrow)}</p>
      <h1>${R(h.h1)}</h1>
      <p class="lead">${R(h.lead)}</p>
      <div class="hero__cta">
        ${botao("hero", h.cta)}
      </div>
      <p class="hero__micro">${R(h.micro)}</p>
    </div>

    <!-- foto visível; a figure NÃO é clicável. O controle data-wa="foto" é o botão sobre a foto -->
    ${FOTO(lp.botoes)}
  </div>
</section>

${maos}<!-- ============ SITUAÇÕES (não são links) ============ -->
<section class="section lp-situ" id="situacao">
  <div class="shell">
    <header class="sec-head">
      <p class="eyebrow">${R(s.eyebrow)}</p>
      <h2>${R(s.h2)}</h2>
      <p>${R(s.lead)}</p>
    </header>
    <ul class="lp-situ__list">
${s.itens.map((i) => `      <li class="lp-situ__item">
        <h3>${R(i.t)}</h3>${i.p ? `\n        <p>${R(i.p)}</p>` : ""}
      </li>`).join("\n")}
    </ul>
    <div class="lp-cta-row">
      ${botao("indice", s.cta)}
      ${micro(s.micro)}
    </div>
  </div>
</section>

<!-- ============ COMO FUNCIONA ============ -->
<section class="section section--soft steps lp-steps-sec" id="atendimento">
  <div class="shell">
    <header class="sec-head">
      <p class="eyebrow">${R(p.eyebrow)}</p>
      <h2>${R(p.h2)}</h2>
      <p>${R(p.lead)}</p>
    </header>
    <ol class="steps__list lp-steps">
${p.itens.map((i, n) => `      <li><span>${n + 1}</span><h3>${R(i.t)}</h3><p>${R(i.p)}</p></li>`).join("\n")}
    </ol>
    <div class="lp-cta-row">
      ${botao("como-funciona", p.cta)}
      ${micro(p.micro)}
    </div>
  </div>
</section>

<!-- ============ DÚVIDAS FREQUENTES ============ -->
<section class="section faq" id="faq">
  <div class="shell faq__in">
    <header class="sec-head">
      <p class="eyebrow">${R(f.eyebrow)}</p>
      <h2>${R(f.h2)}</h2>
    </header>
    <div class="faq__list">
${f.itens.map((i) => `      <details><summary>${R(i.q)}</summary>
        <p>${R(i.a)}</p></details>`).join("\n")}
    </div>
  </div>
</section>

<!-- ============ QUEM VAI ATENDER VOCÊ ============ -->
${SOBRE}

<!-- ============ CTA FINAL ============ -->
<section class="cta">
  <div class="shell cta__in">
    <h2>${R(c.h2)}</h2>
    <p>${R(c.p)}</p>
    ${botao("cta-final", c.label)}
  </div>
</section>

<!-- ============ TAMBÉM ATUAMOS EM (links simples; não usa a classe .topics) ============ -->
${tambem(lp.tema)}`;
  return montarPagina({
    cabeca: cabecaLP({ titulo: lp.titulo, desc: lp.metaDesc, ogDesc: lp.ogDesc, urlPath: PAG.ROTAS[lp.tema].href }),
    bodyAttr: ` data-tema="${lp.tema}" data-static`,
    main, botoes: lp.botoes,
  });
}

/* ---------- Privacidade (rascunho, só na prévia) ---------- */
function montarPrivacidade() {
  const pg = PAG.PRIVACIDADE;
  const item = (x) => {
    if (x && x.pend && !x.ferramenta) return `<p><span class="pend">[PENDENTE] ${esc(x.pend)}</span></p>`;
    return `<p>${R(x)}</p>`;
  };
  const secao = (s) => {
    const ferr = s.itens.filter((x) => x && x.ferramenta);
    const outros = s.itens.filter((x) => !(x && x.ferramenta));
    return `    <h2>${R(s.h)}</h2>
${outros.map(item).join("\n")}${ferr.length ? `\n    <ul class="legal__list">\n${ferr.map((x) => `      <li><strong>${esc(x.ferramenta)}</strong>: <span class="pend">[PENDENTE] ${esc(x.pend)}</span></li>`).join("\n")}\n    </ul>` : ""}`;
  };
  const main = `<section class="section legal">
  <div class="shell legal__in">
    <p class="eyebrow">${R(pg.eyebrow)}</p>
    <h1>${R(pg.h1)}</h1>
    <p class="legal__aviso">${R(pg.aviso)}</p>
${pg.secoes.map(secao).join("\n")}
    <div class="legal__cta">
      ${botao("hero", PAG.CTAS.privacidade.label)}
      ${micro(PAG.CTAS.privacidade.micro)}
    </div>
  </div>
</section>
${tambem("")}`;
  return montarPagina({ cabeca: cabecaLP({ titulo: pg.titulo, desc: pg.metaDesc, urlPath: "/privacidade" }), bodyAttr: ` data-static data-pagina="privacidade"`, main, botoes: PAG.CTAS.privacidade });
}

/* ---------- 404 ---------- */
function montar404() {
  const n = PAG.NAO_ENCONTRADA;
  const ks = PAG.ORDEM.filter((k) => PREVIA || !PAG.ROTAS[k].previa);
  const main = `<section class="section nf">
  <div class="shell nf__in">
    <p class="eyebrow">${R(n.eyebrow)}</p>
    <h1>${R(n.h1)}</h1>
    <p class="lead">${R(n.lead)}</p>
    <div class="hero__cta">
      ${botao("hero", PAG.CTAS.nf.label)}
    </div>
    ${micro(PAG.CTAS.nf.micro)}
    <ul class="nf__list">
      <li><a href="${n.voltar.href}">${R(n.voltar.nome)}</a></li>
${ks.map((k) => `      <li><a href="${PAG.ROTAS[k].href}">${R(PAG.ROTAS[k].nome)}</a></li>`).join("\n")}
    </ul>
  </div>
</section>`;
  return montarPagina({ cabeca: cabecaLP({ titulo: n.titulo, desc: n.metaDesc, urlPath: "/" }), bodyAttr: ` data-static data-pagina="404"`, main, botoes: PAG.CTAS.nf });
}

/* ---------- Escrita ---------- */
const gerados = ["index.html"];
write("index.html", montarHome());
for (const lp of PAG.LPS) {
  if (lp.previa && !PREVIA) { try { fs.unlinkSync(path.join(root, lp.arquivo)); } catch (e) {} continue; }
  write(lp.arquivo, montarLP(lp));
  gerados.push(lp.arquivo);
}
if (PREVIA) { write(PAG.PRIVACIDADE.arquivo, montarPrivacidade()); gerados.push(PAG.PRIVACIDADE.arquivo); }
else { try { fs.unlinkSync(path.join(root, PAG.PRIVACIDADE.arquivo)); } catch (e) {} }
write("404.html", montar404());
gerados.push("404.html");

// rotas curtas (o endereço do navegador continua o curto)
const rotas = PAG.LPS.filter((lp) => PREVIA || !lp.previa && lp.tema !== "adjudicacao");
write("_redirects", `# Páginas por assunto (geradas por tools/build.js). O endereço do navegador continua o curto.
${rotas.filter((lp) => !lp.previa).map((lp) => `/${lp.slug.padEnd(19)}/${lp.arquivo}`.replace(/(\/\S+)\s+(\/\S+)/, "$1 $2")).join("\n")}
${PREVIA ? `# PRÉVIA: rascunhos [ADV], sem link em produção (ver README: build com PREVIA=0 não gera estas rotas)
/${PAG.LPS.find((l) => l.tema === "adjudicacao").slug} /${PAG.LPS.find((l) => l.tema === "adjudicacao").arquivo} 200
/${PAG.PRIVACIDADE.slug} /${PAG.PRIVACIDADE.arquivo} 200
` : ""}# /gaveta (usado em anúncios) -> URL final
/gaveta              /contrato-de-gaveta     301

# Atenção: /.netlify/functions/* (API de Conversões) NÃO pode ser reescrito. Não adicionar regra "/*" acima das funções;
# as regras acima são todas de caminho exato, então nenhuma captura /.netlify/functions/meta-capi.
`.replace(/\n{3,}/g, "\n\n"));
// rotas com status 200 precisam do número: garante o formato "origem destino 200"
write("_redirects", read("_redirects").split("\n").map((l) => (/^\/\S+\s+\/tema-[\w-]+\.html$/.test(l.trim()) ? l.trim().replace(/\s+/, " ") + " 200" : l)).join("\n"));

// cache longo e imutável SÓ para arquivos com hash no nome (gerados acima). HTML, script.js e imagens NÃO entram.
write("_headers", `# Gerado por tools/build.js. Cache longo e "immutable" somente para arquivos com hash no nome.
# Qualquer arquivo novo nestas pastas precisa ter hash no nome (ver tools/build.js); HTML e arquivos sem hash ficam fora.
/assets/styles.*.css
  Cache-Control: public, max-age=31536000, immutable
/assets/lp.*.css
  Cache-Control: public, max-age=31536000, immutable
/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);

const kb = (f) => (fs.statSync(path.join(root, f)).size / 1024).toFixed(1) + " KB";
gerados.push(homeFile, lpFile, ...FONTS.map((f) => f.url.slice(1)), "_redirects", "_headers");
console.log(`Build ${PREVIA ? "de PRÉVIA" : "sem páginas de prévia"}${ADV_MARCAS ? " (marcas [ADV] ligadas)" : " (sem marcas [ADV])"}`);
console.log("Gerado:", gerados.map((f) => `${f} (${kb(f)})`).join("\n        "));
console.log(`CSS crítico inline: home ${(criticalHome.length / 1024).toFixed(1)} KB, LPs ${(criticalLp.length / 1024).toFixed(1)} KB`);
