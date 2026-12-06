/* story-3.js — Ato III: Tudo está ligado (capítulos 7 a 9) */
(function () {
  'use strict';
  const { P, L, SE, CAP, ESC, GO, FN, conf } = window.H;
  const ST = window.STORY;
  const ap = (ef) => FN((s) => window.HQ.aplicar(s, ef));

  /* ---------- CAPÍTULO 7 — O que Sofia não contou ---------- */
  const cap7 = { cap: 'Capítulo 7 · O que Sofia não contou' };
  ST.c07_1 = Object.assign([
    CAP('Ato III · Capítulo 7', 'O que Sofia não contou', 'Agosto'),
    P('patio', 'maya:bravo@0.3 julia:preocupado@0.72', 'loc: Primeiro dia do segundo semestre.', 'n: O mural foi pintado de branco nas férias.', 'maya: Pintaram por cima de tudo. Até dos avisos da cantina.', 'julia: A coordenação disse que era manutenção.'),
    SE((s) => conf(s, 'sofia') >= 1, P('sala', 'sofia:preocupado', 'voz: Na primeira semana, Sofia pede para você ficar depois da aula.')),
    SE((s) => conf(s, 'sofia') < 1, P('cantina', 'sofia:triste', 'voz: No fim de agosto, Sofia desmaia na fila da cantina. Você a leva até a enfermaria. Ela pede para você ficar.')),
    P('banco_quadra', 'sofia:triste', 'sofia: Eu fiz o teste duas vezes. Positivo duas vezes.'),
    P('banco_quadra', 'sofia:choro', 'sofia: Eu tenho quinze anos e um plano até os vinte e cinco. Agora não tenho plano nem pra semana que vem.', 'eu: Sua mãe sabe?'),
    P('banco_quadra', 'sofia:triste', 'sofia: Contei ontem. Ela chorou, gritou, depois fez janta e sentou do meu lado sem falar nada. Acho que isso quer dizer que ela vai ficar comigo.'),
    P('banco_quadra', 'sofia:serio', 'sofia: Eu não quero virar "a grávida do 1º A". Você é a única pessoa da escola que eu contei.'),
    P('corredor', 'maya:preocupado', 'voz: Dois dias depois, Maya pega você no corredor.', 'maya: Aconteceu alguma coisa com a Sofia. Você sabe o que é. Ela é minha amiga, eu quero ajudar.'),
    ESC('3.1', 'O que você responde?', [
      { txt: 'Guardar o segredo: "Se tiver alguma coisa, quem conta é ela."', ef: { 'confianca.sofia': 2, 'confianca.maya': -1 }, f: { maya_sabe_gravidez: false }, go: 'c07_A' },
      { txt: '"Me dá um dia." E perguntar a Sofia se ela quer contar a Maya, com você junto.', ef: { 'confianca.sofia': 1, 'confianca.maya': 1, coesao: 1 }, f: { maya_sabe_gravidez: true }, go: 'c07_B' },
      { txt: 'Contar a Maya. Ela é amiga da Sofia, vai saber ajudar.', ef: { 'confianca.sofia': -2, 'confianca.maya': 1, coesao: -1 }, f: { maya_sabe_gravidez: true }, go: 'c07_C' },
    ]),
  ], cap7);

  ST.c07_A = Object.assign([
    P('corredor', 'maya:triste', 'maya: Tá. Mas se ela precisar, eu estou aqui.', 'eu: Ela sabe.'),
    P('sala', 'sofia:feliz', 'voz: Sofia, que estava na escada e ouviu tudo, não fala nada. No dia seguinte, senta do seu lado de novo.'),
    GO('c07_pos'),
  ], cap7);
  ST.c07_B = Object.assign([
    P('banco_quadra', 'sofia:ironico', 'sofia: A Maya vai querer fazer um abaixo-assinado pela minha gravidez.', 'eu: Provavelmente.', 'sofia: Tá. Mas você vai junto.'),
    P('biblioteca', 'sofia:serio@0.3 maya:triste@0.72', 'n: Sofia conta. Maya escuta inteira, sem interromper, e só depois a abraça.', 'maya: Eu não vou fazer nada que você não pedir.', 'sofia: Isso é novidade.'),
    GO('c07_pos'),
  ], cap7);
  ST.c07_C = Object.assign([
    P('corredor', 'maya:preocupado@0.3 sofia:surpreso@0.72', 'n: Maya vai direto falar com Sofia. Fala com carinho, mas Sofia entende na hora de onde veio a informação.'),
    P('corredor', 'sofia:bravo', 'sofia: Regra 2. Era a única regra que eu achava que você ia cumprir.', 'n: No dia seguinte, ela troca de lugar na sala.'),
    GO('c07_pos'),
  ], cap7);
  ST.c07_pos = Object.assign([
    P('biblioteca', 'luca', 'loc: Fim de agosto.', 'voz: Turno de Luca na biblioteca. Você vai devolver um livro.'),
    SE((s) => conf(s, 'luca') >= 1, P('biblioteca', 'luca:preocupado', 'luca: Posso te contar uma coisa? Por causa da regra 2. Eu sei que você não vai contar.', 'eu: Pode.')),
    SE((s) => conf(s, 'luca') >= 1, P('biblioteca', 'luca:serio', 'luca: Eu sou um menino trans. Aqui eu uso meu nome social desde a matrícula. Quase ninguém da turma sabe.', 'luca: A coordenação sabe, por causa do registro.')),
    SE((s) => conf(s, 'luca') >= 1, P('biblioteca', 'luca:feliz', 'eu: Valeu por me contar.', 'luca: Você não vai fazer cara de pena?', 'eu: Vou fazer cara de quem vai devolver o livro atrasado.')),
    SE((s) => conf(s, 'luca') >= 1, P('biblioteca', 'luca:feliz', 'voz: Ele ri. É a primeira vez que você vê Luca rir alto.')),
    SE((s) => conf(s, 'luca') >= 1, ap({ 'confianca.luca': 1 })),
    SE((s) => conf(s, 'luca') < 1, P('biblioteca', 'luca:preocupado', 'n: Luca desenha atrás do balcão: um menino diante do reflexo, e o reflexo sorrindo de volta.', 'luca: Não está pronto.', 'n: Ele cobre a folha.')),
    GO('c08_1'),
  ], cap7);

  /* ---------- CAPÍTULO 8 — A planilha ---------- */
  const cap8 = { cap: 'Capítulo 8 · A planilha' };
  ST.c08_1 = Object.assign([
    CAP('Ato III · Capítulo 8', 'A planilha', 'Setembro, primeira quinzena'),
    P('lab', 'helena:serio', 'n: Helena precisa da lista de inscritos da mostra. A secretaria manda o link de uma pasta da coordenação.', 'n: Dentro tem a lista. E tem outro arquivo: "FAROL — CONVIVÊNCIA 2026".'),
    SE((s) => s.f.helena_no_projeto, P('lab', 'helena:surpreso', 'n: Ela abre pelo notebook da equipe de robótica, que tem mais permissão de rede que o dos alunos.')),
    SE((s) => !s.f.helena_no_projeto, P('lab', 'helena:surpreso', 'n: Ela abre pelo celular. O link estava liberado para qualquer pessoa que tivesse o endereço.')),
    P('planilha', '', 'n: Uma linha para cada estudante. Nome, turma, cor. Uma coluna "Motivo". Uma coluna "Fonte".', 'n: Na coluna "Fonte", a mesma coisa várias vezes: "Monitor V."'),
    P('lab', 'helena:choro', 'n: E tem a linha de Luca: "Nome de registro divergente. Isolamento. VERMELHO."', 'n: Helena fecha a planilha. Respira. Tira prints de tudo, cobrindo a linha de Luca com o dedo.'),
    P('lab', 'helena:serio', 'helena~: Regra 2.'),
    P('biblioteca', 'helena:preocupado@0.3 luca:choro@0.72', 'n: Helena procura Luca antes de qualquer outra pessoa. Mostra o celular. Espera.'),
    P('biblioteca', 'luca:serio', 'luca: A planilha tem uma coisa sobre mim. Eu sei o que é. Ninguém precisa ver essa parte. O resto vocês podem ver.'),
    SE((s) => conf(s, 'luca') >= 2, P('biblioteca', 'luca:serio', 'voz: Antes de falar, Luca olha para você. Você entende que ele está se apoiando nisso.')),
    P('biblioteca', 'alex:bravo@0.3 sofia:choro@0.72', 'alex: "Comportamento incompatível com o gênero." Numa planilha da escola. Com cor.', 'sofia: "Verificar possível gravidez." Eu nem tinha contado pra minha mãe quando escreveram isso.'),
    SE((s) => s.f.maya_sabe_gravidez, P('biblioteca', 'maya:triste@0.3 sofia:triste@0.72', 'n: Maya segura a mão de Sofia por baixo da mesa.')),
    SE((s) => !s.f.maya_sabe_gravidez, P('biblioteca', 'maya:surpreso@0.3 sofia:triste@0.72', 'voz: Maya olha para Sofia, depois para você, e entende sem ninguém falar. Não comenta nada.')),
    P('biblioteca', 'maya:bravo@0.25 helena:serio@0.55 pedro:preocupado@0.82', 'maya: "Liderança de grupo de reivindicação." Eu sou amarela por criar um coletivo.', 'helena: E quem preenche é um "Monitor V".', 'pedro: Vinícius.'),
    SE((s) => s.f.rafael_no_coletivo, P('biblioteca', 'rafael:preocupado', 'rafael: "Monitor em avaliação." Eles queriam que eu fosse monitor. O Vinícius me ofereceu em abril.', 'rafael: Eu não aceitei. ...Não oficialmente.')),
    P('biblioteca', 'julia:serio', 'julia: Isso não é novo. Há dois anos a presidente do grêmio, a Camila, disse que a coordenação tinha uma lista de alunos "problema". Ninguém acreditou.'),
    P('biblioteca', 'julia:serio@0.3 alex@0.72', 'alex: Onde ela está?', 'julia: Formou. Trabalha numa livraria no centro. A Papiro.'),
    ESC('3.2', 'O que você propõe fazer com a planilha?', [
      { txt: 'Levar ao diretor, com a professora Clara, num pedido formal por escrito', ef: { dialogo: 2, reputacao: 1 }, f: { camila_aliada: false, farol_vazado: false }, go: 'c08_A' },
      { txt: 'Procurar Camila primeiro, para entender como o Farol começou', ef: { coesao: 1, 'confianca.alex': 1 }, f: { camila_aliada: true, farol_vazado: false }, go: 'c08_B' },
      { txt: 'Publicar os prints no perfil do coletivo, para a escola inteira ver', ef: { reputacao: 2, dialogo: -2, 'confianca.luca': -2, 'confianca.sofia': -1 }, f: { farol_vazado: true, camila_aliada: false, luca_exposto: true }, go: 'c08_C' },
    ]),
  ], cap8);

  ST.c08_A = Object.assign([
    P('sala', 'clara:serio', 'n: Clara lê os prints duas vezes, em silêncio.', 'clara: Vocês têm noção do que acharam?'),
    P('sala', 'clara:serio@0.3 maya:bravo@0.72', 'maya: A gente tem noção do que eles acharam da gente.'),
    P('coordenacao', 'henrique:preocupado', 'henrique: Eu assinei a criação disso há três anos. Era para prevenir briga.', 'henrique: ...Eu nunca abri essa planilha.'),
    P('coordenacao', 'henrique:serio', 'n: O diretor promete uma resposta em quinze dias.'),
    GO('c08_pos'),
  ], cap8);
  ST.c08_B = Object.assign([
    P('livraria', 'camila:serio', 'n: Camila tem vinte anos, laterais raspadas, crachá de vendedora.', 'camila: Eles ainda usam. Mudaram de nome. No meu tempo chamava "Mapa de Risco".'),
    P('livraria', 'camila:triste@0.3 alex:serio@0.72', 'alex: Por que você parou?', 'camila: Eu não parei. Me pararam. Disseram pra minha mãe que eu estava desequilibrada e que era bom eu me formar logo.'),
    P('livraria', 'camila:serio', 'camila: Eu tinha print. Era a minha palavra contra a da coordenação.', 'camila: Vocês têm uma coisa que eu não tinha.', 'eu: O quê?'),
    P('livraria', 'camila:feliz', 'camila: Vocês são muitos.', 'n: Ela entrega um pendrive: e-mails, a primeira versão da planilha, os critérios assinados.'),
    GO('c08_pos'),
  ], cap8);
  ST.c08_C = Object.assign([
    P('celular', '', 'n: O post sai às sete da noite. Às oito, dois mil compartilhamentos. Os nomes estão borrados, mas turmas e motivos aparecem.', 'sfx: PLIM! PLIM!'),
    P('celular', '', 'n: Em meia hora, alguém descobre: só tem um aluno vermelho no 1º A que não é o Alex.'),
    P('quarto', 'luca:choro', 'n: Luca não aparece no dia seguinte. Manda uma mensagem no grupo:', 'luca: Vocês cobriram meu nome. Esqueceram que eu sou o único.'),
    P('coordenacao', 'henrique:bravo', 'n: A pasta some da rede. O diretor manda um comunicado sobre "materiais internos adulterados".'),
    GO('c08_pos'),
  ], cap8);
  ST.c08_pos = Object.assign([
    P('noite', '', 'n: Naquela noite, o @corredorsabe2 posta uma imagem preta com uma frase:', 'doc: "Tem gente lendo o que não devia. A gente também lê."'),
    GO('c09_1'),
  ], cap8);

  /* ---------- CAPÍTULO 9 — Lados ---------- */
  const cap9 = { cap: 'Capítulo 9 · Lados' };
  const confessa = (s) => s.f.rafael_no_coletivo && conf(s, 'rafael') >= 1;
  const descoberto = (s) => s.f.rafael_no_coletivo && conf(s, 'rafael') < 1;
  ST.c09_1 = Object.assign([
    CAP('Ato III · Capítulo 9', 'Lados', 'Setembro, segunda quinzena'),
    SE(confessa, P('biblioteca', 'rafael:triste', 'rafael: Em agosto o Vinícius disse que ia postar que fui eu que filmei o Alex, com meu nome, se eu não contasse o que vocês faziam.')),
    SE(confessa, P('biblioteca', 'rafael:triste', 'rafael: Eu contei duas coisas: o dia das reuniões e que vocês estavam olhando a pasta da coordenação. Nada sobre ninguém.', 'rafael: Eu sei que isso é pior que o vídeo. Por isso estou contando antes de vocês acharem.')),
    SE(confessa, ap({ 'confianca.rafael': 1, coesao: -1 })),
    SE(descoberto, P('planilha', '', 'n: Alex encontra uma linha nova no material: "Coletivo: reuniões às sextas. Fonte: R."')),
    SE(descoberto, P('biblioteca', 'rafael:triste@0.7 alex:bravo@0.3', 'rafael: Ele ia me expor. Eu fiquei com medo.', 'alex: Eu fiquei com medo em maio. Você filmou.')),
    SE(descoberto, ap({ 'confianca.rafael': -1, coesao: -2 })),
    SE((s) => !s.f.rafael_no_coletivo, P('corredor', 'pedro:preocupado', 'pedro: Vi o Rafael conversando com o Vinícius na porta da coordenação.', 'n: Rafael não está no grupo para responder.')),
    P('quadra', 'pedro:serio@0.3 vinicius:ironico@0.72', 'loc: Final do campeonato interno de futsal.', 'n: Pedro é titular. Vinícius é capitão. Arquibancada cheia.'),
    P('quadra', 'alex:triste@0.25 bruno:ironico@0.55 caio:feliz@0.82', 'n: Alex fotografa o jogo para o jornal da escola. Quando ele passa na beira da quadra, Bruno puxa um coro: a música do vídeo de maio.', 'n: Metade da arquibancada ri.', 'sfx: LÁ LÁ LÁ!'),
    P('quadra', 'pedro:preocupado@0.3 vinicius:ironico@0.72', 'n: Vinícius olha para Pedro, esperando. Pedro fica parado no meio da quadra, com a bola no pé.'),
    ESC('3.3', 'O que você faz?', [
      { txt: 'Chamar Pedro no intervalo: "Você não precisa resolver tudo. Só não precisa rir."', ef: { 'confianca.pedro': 2, coesao: 1 }, fn: (s) => { s.f.pedro_do_lado = conf(s, 'pedro') >= 3; }, go: 'c09_A' },
      { txt: 'Descer até a beira da quadra e ficar ao lado de Alex até o coro parar', ef: { 'confianca.alex': 2, reputacao: 1, 'confianca.pedro': 1 }, fn: (s) => { s.f.pedro_do_lado = conf(s, 'pedro') >= 3; }, go: 'c09_B' },
      { txt: 'Deixar Pedro resolver sozinho. O time é dele.', ef: { omissao: 1 }, f: { pedro_do_lado: false }, go: 'c09_C' },
    ]),
  ], cap9);

  ST.c09_A = Object.assign([
    P('quadra', 'pedro:preocupado', 'pedro: Se eu falar alguma coisa, o Vinícius me tira do time amanhã.', 'eu: Pode ser.', 'pedro: E se eu não falar?'),
    P('quadra', 'pedro:triste', 'eu: Aí o Alex vai ouvir essa música até o terceiro ano.'),
    SE((s) => s.f.pedro_do_lado, P('quadra', 'pedro:bravo', 'n: No segundo tempo, o coro recomeça. Pedro para o jogo e vai até a arquibancada.', 'pedro: Chega. Ele está trabalhando. Quem quiser cantar, canta lá fora.', 'sfx: PRIIIII!')),
    SE((s) => s.f.pedro_do_lado, P('quadra', 'vinicius:bravo', 'n: O coro morre. Vinícius joga a braçadeira de capitão no chão e não fala mais com Pedro.', 'sfx: TUM')),
    SE((s) => !s.f.pedro_do_lado, P('quadra', 'pedro:serio', 'n: No segundo tempo, Pedro não ri. Também não fala nada. É o máximo que ele consegue naquele dia.')),
    GO('c09_pos'),
  ], cap9);
  ST.c09_B = Object.assign([
    P('quadra', 'alex:surpreso@0.3 sofia:serio@0.55 maya:serio@0.8', 'voz: Você desce e para do lado de Alex. Não diz nada. Sofia desce depois. Depois Maya. Depois Helena.', 'n: O coro perde força: gente olhando gente.'),
    SE((s) => s.f.pedro_do_lado, P('quadra', 'pedro:bravo@0.35 bruno:surpreso@0.72', 'n: Pedro chuta a bola para fora de propósito e vai até Bruno.', 'pedro: Para.', 'n: Bruno para.')),
    SE((s) => !s.f.pedro_do_lado, P('quadra', 'pedro:triste', 'n: Pedro continua jogando, de cabeça baixa.')),
    GO('c09_pos'),
  ], cap9);
  ST.c09_C = Object.assign([
    P('quadra', 'alex:triste', 'n: O coro vai até o fim do primeiro tempo. Alex guarda a câmera e vai embora.'),
    P('quadra', 'pedro:feliz@0.35 vinicius:feliz@0.7', 'n: Pedro faz o gol do título. Na foto oficial, sorri ao lado de Vinícius.'),
    GO('c09_pos'),
  ], cap9);
  ST.c09_pos = Object.assign([
    SE((s) => s.f.helena_no_projeto, P('auditorio', 'helena:feliz@0.35 joao:feliz@0.72', 'loc: Mostra regional de robótica: segundo lugar.', 'n: O apresentador pergunta duas vezes ao João como foi programar.', 'n: João aponta para Helena as duas vezes.')),
    SE((s) => !s.f.helena_no_projeto, P('auditorio', 'helena:serio@0.35 joao:preocupado@0.72', 'loc: Mostra regional: segundo lugar.', 'n: João erra uma pergunta técnica. Helena responde ao microfone.', 'n: O jurado anota o nome dela.')),
    P('onibus', 'helena:feliz', 'helena: Agora eu sei que não preciso provar nada pra esse povo. Preciso provar pra mim que não vou deixar barato.'),
    P('coordenacao', 'beatriz:serio@0.3 henrique:bravo@0.72', 'n: Pela fresta da porta da direção, Júlia ouve a reunião.', 'beatriz: O Farol existe para proteger. Esses alunos estão em risco.', 'henrique: Em risco de quê, Beatriz? De serem quem são?'),
    P('corredor', '', 'n: A reunião termina sem decisão. No calendário da escola, em letras grandes:', 'n: FESTIVAL DE CONVIVÊNCIA, 28 DE NOVEMBRO.'),
    GO('c10_1'),
  ], cap9);
})();
