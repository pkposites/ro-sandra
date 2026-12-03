/**
 * Conteúdo das páginas por assunto (LPs), da página /adjudicacao-compulsoria (rascunho), de /privacidade (rascunho) e da 404.
 * Lido por tools/build.js. Não é carregado pelo navegador.
 *
 * Convenção de texto:
 *   "texto"               texto que já existia no site (aprovado e no ar): sai sem marca;
 *   A("texto", "original") texto novo ou revisado = rascunho [ADV], pendente do aval das advogadas.
 *                          O 2º argumento é o texto original, guardado como comentário no HTML como referência.
 *   Em build de prévia (padrão) o rascunho aparece com a marca [ADV] e fundo amarelo; com ADV_MARCAS=0 a marca some e o texto fica.
 */
module.exports = function criar(A, { PREVIA }) {
  /* ---------------- destinos e nomes dos links entre páginas ---------------- */
  const ROTAS = {
    obra: { href: "/atraso-de-obra", nome: "Atraso na entrega de obra" },
    contratos: { href: "/contratos", nome: "Contratos imobiliários" },
    gaveta: { href: "/contrato-de-gaveta", nome: "Contrato de gaveta" },
    inventario: { href: "/inventario", nome: "Inventário e regularização" },
    usucapiao: { href: "/usucapiao", nome: A("Usucapião") },
    adjudicacao: { href: "/adjudicacao-compulsoria", nome: A("Adjudicação compulsória"), previa: true },
  };
  const ORDEM = ["obra", "contratos", "gaveta", "inventario", "usucapiao", "adjudicacao"];
  const TAMBEM = {
    titulo: "Também atuamos em",
    todas: { href: "/#areas", nome: A("Todas as áreas de atuação") },
  };

  /* ---------------- textos que se repetem (existentes) ---------------- */
  const FAQ_BASE = {
    custo: { q: "Quanto custa?", a: "Honorários e forma de pagamento não são divulgados neste site. Depois de entender o caso, elas explicam o trabalho e as condições do atendimento." },
    tempo: { q: "Quanto tempo leva?", a: "Varia conforme o procedimento, os documentos e o caminho cabível. Não há prazo único; só pode ser estimado depois da análise." },
    escritorio: { q: "Preciso ir até o escritório?", a: "Pode ser online ou presencial, em São Paulo, com agendamento. O primeiro contato é pelo WhatsApp." },
    // existente na home (genérico, serve a qualquer assunto)
    documentos: { q: "Quais documentos eu preciso ter agora?", a: "No primeiro contato basta uma breve explicação do que aconteceu. Depois, indicamos os documentos necessários conforme o tipo de imóvel, negócio ou conflito." },
  };
  const FAQ_TEM_JEITO_ORIG = "Depende dos requisitos legais e das provas da posse. Nem toda ocupação se enquadra. Na conversa inicial, as advogadas dizem o que é possível — inclusive se este não for o caminho adequado.";
  const temJeito = { q: "O meu caso tem jeito?", a: A("Depende do contrato, dos documentos e das circunstâncias de cada situação. Na conversa inicial, as advogadas dizem o que é possível — inclusive se este não for o caminho adequado.", FAQ_TEM_JEITO_ORIG) };

  const SITUACOES_LEAD = A("Se alguma destas situações se parece com a sua, vale conversar para entender o seu caso.", "Se alguma destas situações se parece com a sua, vale conversar para entender se a usucapião pode se aplicar ao seu imóvel.");
  const PASSOS_LEAD = A("O objetivo da conversa inicial é entender a sua situação e indicar as medidas cabíveis.", "O objetivo da conversa inicial é entender a sua posse e indicar as medidas cabíveis.");
  const PASSO3 = (original) => ({ t: "Você recebe uma orientação clara.", p: A("Explicamos quais caminhos existem e quais seriam os próximos passos.", original) });
  const PASSO3_ORIG = "Explicamos se a usucapião parece cabível, quais caminhos existem e quais seriam os próximos passos.";
  const PASSO1_ORIG = "Pelo WhatsApp, em poucas linhas: há quanto tempo ocupa o imóvel e o que já tem de documento.";
  const PASSO2 = { t: "Uma das advogadas analisa o caso.", p: "O atendimento é feito diretamente pela Dra. Roberta ou pela Dra. Sandra, conforme a natureza da situação." };
  const CTA_P = "Fale com as advogadas e receba uma orientação clara sobre os próximos passos. Cada caso é analisado individualmente; isso não é promessa de resultado.";
  const passos = (p1) => ({
    eyebrow: "Como funciona",
    h2: "Do primeiro contato à orientação sobre o caminho.",
    lead: PASSOS_LEAD,
    itens: [{ t: "Você conta o que está acontecendo.", p: p1 }, PASSO2, PASSO3(PASSO3_ORIG)],
    cta: "Quero essa orientação",
  });
  const situacoes = (itens) => ({ eyebrow: "Situações comuns", h2: "Se isto descreve o que você vive, vale conversar.", lead: SITUACOES_LEAD, itens, cta: "Falar com as advogadas no WhatsApp" });
  const MICRO_PADRAO = "Atendimento direto das advogadas, pelo WhatsApp.";
  const MICRO_DOCS = "Não precisa enviar documentos agora. Se for necessário, o escritório orienta como enviar o contrato.";
  const ctaFinal = (h2) => ({ h2, p: CTA_P, label: "Quero uma orientação sobre o meu caso" });

  const LPS = [];

  /* ---------------- Atraso de obra ---------------- */
  LPS.push({
    tema: "obra", slug: "atraso-de-obra", arquivo: "tema-obra.html", heroId: "obra",
    titulo: "Atraso na entrega da obra",
    metaDesc: "Analisamos o seu contrato e as circunstâncias do atraso, da recusa na entrega das chaves ou dos vícios construtivos, e orientamos sobre as medidas cabíveis.",
    hero: {
      eyebrow: "Atraso na entrega da obra",
      h1: A("A construtora atrasou a obra? <em>Entenda o que o seu contrato prevê.</em>", "A construtora atrasou a obra? <em>Você tem direitos.</em>"),
      lead: A("Analisamos o seu contrato e as circunstâncias do atraso, da recusa na entrega das chaves ou dos vícios construtivos, e orientamos sobre as medidas cabíveis.", "Analisamos o seu contrato e as circunstâncias do atraso, da recusa na entrega das chaves ou dos vícios construtivos, e orientamos sobre as medidas cabíveis, inclusive a busca por indenização."),
      cta: "Falar sobre o atraso da obra no WhatsApp", micro: MICRO_DOCS,
    },
    maos: { eyebrow: "Para o primeiro contato", titulo: "O que ter em mãos", lead: "Ajuda na primeira conversa. Se faltar alguma coisa, você pode chamar mesmo assim.", itens: ["O contrato de compra do imóvel", "O prazo de entrega previsto no contrato", "Os comunicados da construtora sobre a obra e as novas datas"] },
    situacoes: situacoes([
      { t: "Atraso na entrega da obra" },
      { t: "Recusa injustificada na entrega da posse ou das chaves" },
      { t: "Defeitos e vícios construtivos após receber o imóvel" },
      { t: "Imóvel na planta: análise da documentação da construtora e do contrato" },
    ]),
    passos: passos(A("Pelo WhatsApp, em poucas linhas: o que aconteceu com a obra e qual era a data de entrega prevista.", PASSO1_ORIG)),
    faq: {
      eyebrow: "Dúvidas frequentes", h2: "O que as pessoas mais perguntam",
      itens: [
        { q: "A construtora atrasou a obra. O que posso fazer?", a: A("Cada contrato tem suas regras sobre prazo de entrega e tolerância. Analisamos o seu contrato e as circunstâncias do descumprimento e orientamos sobre as medidas cabíveis.", "Cada contrato tem suas regras sobre prazo de entrega e tolerância. Analisamos o seu contrato e as circunstâncias do descumprimento e orientamos sobre as medidas cabíveis, inclusive a possibilidade de buscar indenização pelos prejuízos sofridos.") },
        temJeito, FAQ_BASE.custo, FAQ_BASE.tempo, FAQ_BASE.documentos, FAQ_BASE.escritorio,
      ],
    },
    cta: ctaFinal(A("Se a obra atrasou, vale entender o que o seu contrato prevê.")),
  });

  /* ---------------- Contratos ---------------- */
  LPS.push({
    tema: "contratos", slug: "contratos", arquivo: "tema-contratos.html", heroId: "contratos",
    titulo: "Contratos imobiliários",
    metaDesc: "Elaboramos, analisamos e revisamos contratos de compra e venda e de locação, e atuamos em distratos, rescisões e conflitos para prevenir prejuízos e proteger seus direitos.",
    hero: {
      eyebrow: "Contratos imobiliários",
      h1: A("Vai assinar ou precisa desfazer um contrato de imóvel? <em>Entenda o contrato antes de decidir.</em>", "Vai assinar ou precisa desfazer um contrato de imóvel? <em>Fale antes de decidir.</em>"),
      lead: "Elaboramos, analisamos e revisamos contratos de compra e venda e de locação, e atuamos em distratos, rescisões e conflitos para prevenir prejuízos e proteger seus direitos.",
      cta: "Falar sobre meu contrato no WhatsApp", micro: MICRO_DOCS,
    },
    maos: { eyebrow: "Para o primeiro contato", titulo: "O que ter em mãos", lead: "Ajuda na primeira conversa. Se faltar alguma coisa, você pode chamar mesmo assim.", itens: ["O tipo de contrato (compra e venda, locação, distrato…)", "Se o contrato já foi assinado ou ainda está em negociação", "Qual cláusula gerou a dúvida"] },
    situacoes: situacoes([
      { t: "Análise jurídica da documentação do imóvel e dos vendedores" },
      { t: "Elaboração, análise e revisão de contratos de compra e venda" },
      { t: "Distrato imobiliário e rescisão de contratos de compra e venda" },
      { t: "Contratos de locação residencial" },
      { t: "Contratos de locação comercial" },
      { t: "Ações de despejo e cobrança de aluguéis e encargos" },
    ]),
    passos: passos(A("Pelo WhatsApp, em poucas linhas: o tipo de contrato e qual ponto gerou a dúvida.", PASSO1_ORIG)),
    faq: {
      eyebrow: "Dúvidas frequentes", h2: "O que as pessoas mais perguntam",
      itens: [
        { q: "Vocês também revisam contratos antes da assinatura?", a: "Sim. Elaboramos, analisamos e revisamos contratos de compra e venda e de locação, residencial ou comercial, para prevenir riscos antes que virem problema." },
        temJeito, FAQ_BASE.custo, FAQ_BASE.tempo, FAQ_BASE.documentos, FAQ_BASE.escritorio,
      ],
    },
    cta: ctaFinal(A("Antes de assinar ou desfazer um contrato, vale entender o que ele prevê.")),
  });

  /* ---------------- Contrato de gaveta ---------------- */
  LPS.push({
    tema: "gaveta", slug: "contrato-de-gaveta", arquivo: "tema-gaveta.html", heroId: "gaveta",
    titulo: "Contrato de gaveta",
    metaDesc: "“Quem não registra não é dono.” A falta de registro dificulta vender, financiar e transferir o imóvel. Analisamos o seu caso e indicamos o caminho para regularizar a propriedade.",
    hero: {
      eyebrow: "Contrato de gaveta",
      h1: "Comprou o imóvel por contrato de gaveta? <em>Regularize no seu nome.</em>",
      lead: "“Quem não registra não é dono.” A falta de registro dificulta vender, financiar e transferir o imóvel. Analisamos o seu caso e indicamos o caminho para regularizar a propriedade.",
      cta: "Fale com nossa equipe", micro: MICRO_PADRAO,
    },
    situacoes: situacoes([
      { t: "Regularização de imóvel comprado por contrato de gaveta" },
      { t: "Escritura, retificação de matrícula e registro imobiliário" },
      { t: "Regularização de imóveis, construções e averbação de área" },
      { t: "Falecimento dos proprietários sem inventário" },
    ]),
    passos: passos(A("Pelo WhatsApp, em poucas linhas: como o imóvel foi comprado e o que já tem de documento.", PASSO1_ORIG)),
    faq: {
      eyebrow: "Dúvidas frequentes", h2: "O que as pessoas mais perguntam",
      itens: [
        { q: "Comprei por contrato de gaveta. Corro algum risco?", a: "A falta de registro pode dificultar a venda, o financiamento e a transferência do imóvel para familiares, além de gerar disputas e encargos. Analisamos o caso e indicamos o caminho para regularizar a propriedade em seu nome." },
        temJeito, FAQ_BASE.custo, FAQ_BASE.tempo, FAQ_BASE.documentos, FAQ_BASE.escritorio,
      ],
    },
    cta: ctaFinal(A("Se o imóvel ainda não está no seu nome, vale entender o caminho para regularizar.")),
  });

  /* ---------------- Inventário ---------------- */
  LPS.push({
    tema: "inventario", slug: "inventario", arquivo: "tema-inventario.html", heroId: "inventario",
    titulo: "Inventário e regularização",
    metaDesc: "Inventário parado, contrato de gaveta, usucapião ou documentação irregular. Analisamos o seu caso e indicamos como regularizar a propriedade com segurança.",
    hero: {
      eyebrow: "Inventário e regularização",
      h1: "Inventário parado ou imóvel que não está no seu nome? <em>Regularize com segurança.</em>",
      lead: "Inventário parado, contrato de gaveta, usucapião ou documentação irregular. Analisamos o seu caso e indicamos como regularizar a propriedade com segurança.",
      cta: "Fale com nossa equipe", micro: MICRO_PADRAO,
    },
    situacoes: situacoes([
      { t: "Inventário, herança e partilha de bens imóveis" },
      { t: "Doação de imóveis, cessão de direitos hereditários e cláusulas de restrição" },
      { t: "Extinção de condomínio entre herdeiros" },
      { t: "Escritura, retificação de matrícula e registro imobiliário" },
    ]),
    passos: passos(A("Pelo WhatsApp, em poucas linhas: qual é o imóvel e em que etapa está o inventário ou a regularização.", PASSO1_ORIG)),
    faq: {
      eyebrow: "Dúvidas frequentes", h2: "O que as pessoas mais perguntam",
      itens: [
        { q: "O proprietário faleceu e não fizemos inventário. E agora?", a: "Sem inventário, em muitos casos não é possível concluir a transferência do imóvel. Orientamos sobre o procedimento adequado, consensual ou judicial, para regularizar a situação e dar segurança à família." },
        temJeito, FAQ_BASE.custo, FAQ_BASE.tempo, FAQ_BASE.documentos, FAQ_BASE.escritorio,
      ],
    },
    cta: ctaFinal(A("Se o inventário está parado ou o imóvel não está regularizado, vale entender o próximo passo.")),
  });

  /* ---------------- Usucapião (conteúdo aprovado e no ar; só ganha os links entre páginas) ---------------- */
  LPS.push({
    tema: "usucapiao", slug: "usucapiao", arquivo: "tema-usucapiao.html", heroId: "usucapiao",
    titulo: "Usucapião",
    metaDesc: "Mora há anos no imóvel sem escritura? As advogadas analisam a sua situação e orientam o procedimento adequado, quando os requisitos legais são atendidos.",
    ogDesc: "Vamos analisar se a usucapião cabe no seu caso.",
    hero: {
      eyebrow: "Usucapião",
      h1: "Mora há anos no imóvel sem escritura? <em>Vamos analisar se a usucapião cabe no seu caso.</em>",
      lead: "Se você exerce a posse do imóvel há anos, a lei pode reconhecer a propriedade quando os requisitos legais são atendidos. As advogadas analisam a sua situação e orientam o procedimento adequado, com clareza sobre o que é possível.",
      cta: "Quero saber se o meu caso se encaixa", micro: MICRO_PADRAO,
    },
    situacoes: {
      eyebrow: "Situações comuns", h2: "Se isto descreve o que você vive, vale conversar.",
      lead: "Se alguma destas situações se parece com a sua, vale conversar para entender se a usucapião pode se aplicar ao seu imóvel.",
      itens: [
        { t: "Moro há anos no imóvel, sem escritura.", p: "A posse é contínua, mas o registro continua em nome de outra pessoa." },
        { t: "Comprei de quem não tinha o nome no registro.", p: "Há recibos, contrato ou contas no seu nome, porém a matrícula não foi transferida." },
        { t: "A família ocupa o imóvel há muito tempo.", p: "A posse passou de uma geração a outra, sem inventário concluído ou registro atualizado." },
        { t: "Tenho documentos, mas não sei se bastam.", p: "Contas, testemunhas e tempo de posse ajudam na análise — as advogadas indicam o que importa no seu caso." },
      ],
      cta: "Falar com as advogadas no WhatsApp",
    },
    passos: {
      eyebrow: "Como funciona", h2: "Do primeiro contato à orientação sobre o caminho.",
      lead: "O objetivo da conversa inicial é entender a sua posse e indicar as medidas cabíveis.",
      itens: [
        { t: "Você conta o que está acontecendo.", p: PASSO1_ORIG },
        PASSO2,
        { t: "Você recebe uma orientação clara.", p: PASSO3_ORIG },
      ],
      cta: "Quero essa orientação",
    },
    faq: {
      eyebrow: "Dúvidas frequentes", h2: "O que as pessoas mais perguntam sobre usucapião",
      itens: [
        { q: "O meu caso tem jeito?", a: FAQ_TEM_JEITO_ORIG },
        FAQ_BASE.custo, FAQ_BASE.tempo,
        { q: "Quais documentos eu preciso ter agora?", a: "No primeiro contato, basta uma breve explicação e o tempo de posse. Depois indicamos o que for útil." },
        FAQ_BASE.escritorio,
      ],
    },
    cta: { h2: "Se a posse é sua, vale entender se a usucapião cabe no seu caso.", p: CTA_P, label: "Quero uma orientação sobre o meu caso" },
  });

  /* ---------------- Adjudicação compulsória (SÓ NA PRÉVIA; rascunho [ADV]) ---------------- */
  // Sem regras, prazos, garantias ou honorários: só descreve o assunto em termos gerais e leva ao atendimento.
  LPS.push({
    tema: "adjudicacao", slug: "adjudicacao-compulsoria", arquivo: "tema-adjudicacao.html", heroId: "adjudicacao", previa: true,
    titulo: "Adjudicação compulsória",
    metaDesc: "Comprou o imóvel e a escritura não saiu? As advogadas analisam a sua situação e orientam se a adjudicação compulsória é um caminho possível.",
    hero: {
      eyebrow: A("Adjudicação compulsória"),
      h1: A("Comprou o imóvel e a escritura não saiu? <em>Veja a adjudicação compulsória.</em>"),
      lead: A("A adjudicação compulsória é um dos caminhos para regularizar o imóvel, quando for cabível. As advogadas analisam a sua situação e orientam."),
      cta: "Fale com nossa equipe", micro: MICRO_PADRAO,
    },
    situacoes: {
      eyebrow: "Situações comuns", h2: "Se isto descreve o que você vive, vale conversar.", lead: SITUACOES_LEAD, cta: "Falar com as advogadas no WhatsApp",
      itens: [
        { t: A("Comprei o imóvel e não consegui a escritura.") },
        { t: A("O imóvel está pago, mas segue em nome de outra pessoa.") },
        { t: A("Tenho o contrato, mas o imóvel não está registrado em meu nome.") },
        { t: A("Não sei se este é o caminho para o meu caso.") },
      ],
    },
    passos: passos(A("Pelo WhatsApp, em poucas linhas: como foi a compra do imóvel e em que ponto a escritura parou.", PASSO1_ORIG)),
    faq: {
      eyebrow: "Dúvidas frequentes", h2: "O que as pessoas mais perguntam",
      itens: [
        { q: A("O que é adjudicação compulsória?"), a: A("É um dos caminhos para regularizar o imóvel quando a escritura não foi feita. As advogadas explicam, na análise do caso, se esse caminho se aplica à sua situação.") },
        temJeito, FAQ_BASE.custo, FAQ_BASE.tempo, FAQ_BASE.documentos, FAQ_BASE.escritorio,
      ],
    },
    cta: ctaFinal(A("Se a escritura não saiu, vale entender se a adjudicação compulsória é o caminho.")),
  });

  /* ---------------- Privacidade (SÓ NA PRÉVIA; rascunho [ADV]) ---------------- */
  const P = (t) => A(t);
  const PEND = (t) => ({ pend: t });
  const PRIVACIDADE = {
    arquivo: "tema-privacidade.html", slug: "privacidade", previa: true,
    titulo: "Política de privacidade",
    metaDesc: "Rascunho da política de privacidade (em validação).",
    eyebrow: A("Privacidade"),
    h1: A("Política de privacidade"),
    aviso: A("RASCUNHO. Esta página só existe na prévia, não substitui a política pública (hoje mantida no Cadê o Lead) e depende da validação das advogadas. Os itens marcados como PENDENTE precisam ser confirmados antes de qualquer publicação."),
    secoes: [
      { h: A("Quem é o responsável pelos dados (controlador)"), itens: [PEND("nome ou razão social, CPF/CNPJ e endereço do controlador a confirmar")] },
      { h: A("Como falar sobre privacidade"), itens: [PEND("canal de contato e responsável pelos pedidos de titulares a confirmar")] },
      { h: A("Quais dados o site trata"), itens: [P("O contato principal é feito pelo WhatsApp. O site não tem formulário para você preencher nome e telefone."), P("Se você aceitar os cookies, ferramentas de medição registram dados de navegação, como páginas visitadas e cliques nos botões de WhatsApp."), PEND("confirmar a lista completa de dados e a finalidade de cada um")] },
      { h: A("Ferramentas usadas no site"), itens: [
        { ferramenta: "Google Tag Manager e Google Ads", pend: "descrição verificada, dados tratados e base legal" },
        { ferramenta: "Meta (Pixel e API de Conversões)", pend: "descrição verificada, dados tratados e base legal" },
        { ferramenta: "Microsoft Clarity", pend: "descrição verificada, dados tratados e base legal" },
        { ferramenta: "Cadê o Lead (aviso de cookies e registro de cliques)", pend: "descrição verificada, dados tratados e base legal" },
      ] },
      { h: A("Cookies e consentimento"), itens: [P("O aviso de cookies permite aceitar ou recusar."), PEND("confirmar o que funciona sem cookies e o que é contado de forma anônima quando você recusa")] },
      { h: A("Seus direitos"), itens: [P("A LGPD prevê direitos como confirmação de tratamento, acesso, correção e eliminação de dados."), PEND("forma de exercer cada direito e prazo de resposta a confirmar")] },
      { h: A("Guarda e compartilhamento"), itens: [PEND("prazo de guarda e com quem os dados são compartilhados a confirmar")] },
    ],
  };

  /* ---------------- 404 ---------------- */
  const NAO_ENCONTRADA = {
    arquivo: "404.html", titulo: "Página não encontrada",
    metaDesc: "Página não encontrada.",
    eyebrow: A("Erro 404"),
    h1: A("Não encontramos esta página."),
    lead: A("O endereço pode ter mudado ou estar incorreto. Veja os assuntos abaixo ou fale com as advogadas pelo WhatsApp."),
    cta: "Pedir ajuda no WhatsApp",
    voltar: { href: "/", nome: A("Voltar para a página inicial") },
  };

  /* ---------------- CTAs de atendimento (rascunho [ADV]): ação concreta no WhatsApp + o que vem depois ----------------
     label = botão principal; topo = botão do cabeçalho; fab = botão fixo (cabe no celular). A mensagem que abre no WhatsApp fica em script.js
     (TEMAS.<assunto>.mensagemAdv) e não leva [ADV]. Sem promessa de gratuidade, prazo, indenização ou resultado. */
  const SEM_DADOS = "Não é preciso enviar CPF nem documentos na primeira mensagem.";
  const aviso = (assunto, extra) => A(`Abre o WhatsApp com uma mensagem sobre ${assunto} já pronta. Você conta o básico e a equipe explica como funciona a análise e orienta o próximo passo. ${extra || SEM_DADOS}`);
  const curto = (assunto) => A(`Abre o WhatsApp com a mensagem sobre ${assunto} pronta. A equipe explica como funciona a análise e orienta o próximo passo.`);
  const finalP = (assunto, extra) => A(`Abre o WhatsApp com uma mensagem sobre ${assunto} já pronta. Você conta o básico e a equipe explica como funciona a análise e orienta o próximo passo. ${extra || SEM_DADOS} Cada caso é analisado individualmente; isso não é promessa de resultado.`);
  const CTAS = {
    home: { label: A("Conte sua situação imobiliária"), topo: A("Conte seu caso"), fab: A("Conte sua situação"), assunto: "a sua situação imobiliária" },
    obra: { label: A("Informe a data prevista da entrega"), topo: A("Informe a data"), fab: A("Informe a data da entrega"), assunto: "atraso de obra" },
    contratos: { label: A("Envie seu contrato para analisarmos"), topo: A("Envie seu contrato"), fab: A("Envie seu contrato"), assunto: "o seu contrato imobiliário",
      extra: "Antes de anexar qualquer documento, a equipe confirma com você como enviá-lo. Não é preciso enviar CPF nem documentos na primeira mensagem." },
    gaveta: { label: A("Conte como foi feita a compra"), topo: A("Conte a compra"), fab: A("Conte como comprou"), assunto: "contrato de gaveta" },
    inventario: { label: A("Conte em que etapa está o inventário"), topo: A("Conte a etapa"), fab: A("Conte a etapa do inventário"), assunto: "inventário" },
    usucapiao: { label: A("Conte há quanto tempo ocupa o imóvel"), topo: A("Conte o tempo"), fab: A("Conte há quanto ocupa"), assunto: "usucapião" },
    regularizacao: { label: A("Conte sua situação de regularização"), topo: A("Conte seu caso"), fab: A("Conte sua situação"), assunto: "inventário ou regularização de imóvel" },
    adjudicacao: { label: A("Conte como comprou o imóvel"), topo: A("Conte a compra"), fab: A("Conte como comprou"), assunto: "adjudicação compulsória" },
  };
  for (const k of Object.keys(CTAS)) { const x = CTAS[k]; x.micro = aviso(x.assunto, x.extra); x.curto = curto(x.assunto); x.finalP = finalP(x.assunto, x.extra); }
  // páginas sem assunto de atendimento: direcional próprio (nada de convidar a enviar contrato)
  CTAS.privacidade = { label: A("Tirar uma dúvida sobre privacidade"), topo: A("Tirar dúvida"), fab: A("Tirar uma dúvida"),
    micro: A("Abre o WhatsApp com uma mensagem sobre dúvidas de privacidade já pronta. Você conta a dúvida e a equipe indica o próximo passo. Não envie CPF nem documentos na primeira mensagem.") };
  CTAS.nf = { label: A("Pedir ajuda no WhatsApp"), topo: A("Pedir ajuda"), fab: A("Pedir ajuda"),
    micro: A("Abre o WhatsApp com uma mensagem avisando que você não encontrou a página. Conte o que procurava e a equipe indica o caminho.") };
  for (const lp of LPS) {
    const x = CTAS[lp.tema];
    lp.hero.cta = x.label; lp.hero.micro = x.micro;
    lp.situacoes.cta = x.label; lp.situacoes.micro = x.curto;
    lp.passos.cta = x.label; lp.passos.micro = x.curto;
    lp.cta.label = x.label; lp.cta.p = x.finalP;
    lp.botoes = x;
  }

  const PULAR = A("Pular para o conteúdo");
  return { ROTAS, ORDEM, TAMBEM, LPS, PRIVACIDADE, NAO_ENCONTRADA, PULAR, CTAS, previa: PREVIA };
};
