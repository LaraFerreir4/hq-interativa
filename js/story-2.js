/* story-2.js — Ato II: Primeiras fraturas (capítulos 4 a 6) */
(function () {
  'use strict';
  const { P, L, SE, CAP, ESC, GO, FN, conf } = window.H;
  const ST = window.STORY;

  /* ---------- CAPÍTULO 4 — A parte visual ---------- */
  const cap4 = { cap: 'Capítulo 4 · A parte visual' };
  ST.c04_1 = Object.assign([
    CAP('Ato II · Capítulo 4', 'A parte visual', 'Abril'),
    P('biblioteca', 'julia:feliz@0.3 maya:feliz@0.72', 'n: Na segunda reunião aparecem onze pessoas. Júlia, do grêmio, traz uma caixa com um furo em cima.', 'julia: Caixa de relatos anônimos. O grêmio usava, mas ninguém lia.', 'maya: Agora alguém vai ler.'),
    SE((s) => s.f.cartaz_reconstruido, P('biblioteca', 'maya:surpreso', 'n: Na primeira semana, a caixa recebe catorze papéis. Muitos começam com "eu vi o cartaz e...".')),
    SE((s) => !s.f.cartaz_reconstruido, P('biblioteca', 'maya:triste', 'n: Na primeira semana, a caixa recebe três papéis. Um deles só diz: "vocês vão desistir".')),
    P('biblioteca', 'maya:serio@0.3 luca:triste@0.75', 'maya: "Um professor chama as meninas de princesa quando elas erram." "Não uso o vestiário porque é zoado lá dentro."', 'n: Luca escuta o último sem tirar os olhos do caderno.'),
    P('lab', 'marcos:feliz@0.25 helena@0.55 joao:feliz@0.82', 'n: A escola vai mandar equipes para a Mostra Regional de Robótica, em setembro. Professor Marcos forma as duplas.', 'marcos: Helena e João.'),
    P('lab', 'helena:serio', 'n: Na primeira semana, Helena escreve sozinha todo o código do sensor de distância.'),
    P('lab', 'marcos:feliz@0.25 helena:surpreso@0.55 joao@0.82', 'marcos: Ficou bom, João. Você assume a programação. A Helena faz a parte visual, o pôster. Ela tem jeito pra isso.', 'helena: Fui eu que...', 'marcos: Eu sei, todo mundo ajudou. Equipe é isso.'),
    P('lab', 'pedro:preocupado@0.3 joao:serio@0.75', 'voz: João não corrige. Você está na bancada ao lado, com Pedro. Ele olha para você e depois para o chão.'),
    ESC('2.1', 'O que você faz?', [
      { txt: 'Falar ali mesmo, com calma: "Professor, quem escreveu o código foi a Helena. Eu vi."', ef: { 'confianca.helena': 2, dialogo: 1, 'confianca.pedro': 1 }, f: { helena_no_projeto: true }, go: 'c04_A' },
      { txt: 'Esperar a aula acabar e perguntar a Helena o que ela quer fazer', ef: { 'confianca.helena': 1, coesao: 1 }, fn: (s) => { s.f.helena_no_projeto = conf(s, 'helena') >= 1; }, go: 'c04_B' },
      { txt: 'Não interferir. É assunto da dupla.', ef: { 'confianca.helena': -1, omissao: 1 }, f: { helena_no_projeto: false }, go: 'c04_C' },
    ]),
  ], cap4);

  ST.c04_A = Object.assign([
    P('lab', 'marcos:surpreso@0.3 helena@0.72', 'eu: Professor, quem escreveu o código foi a Helena. Eu vi.', 'n: Marcos olha o histórico do computador. Em todos os arquivos, o usuário é "helena.s".'),
    P('lab', 'marcos:serio@0.3 joao:triste@0.75', 'marcos: Bom. Então a Helena fica na programação. João, você monta a parte mecânica.', 'joao: Eu ia falar...'),
    P('corredor', 'helena:feliz', 'helena: Eu teria conseguido sozinha.', 'eu: Eu sei.', 'helena: Mas obrigada por não me deixar ter que conseguir sozinha de novo.'),
    GO('c04_pos'),
  ], cap4);
  ST.c04_B = Object.assign([
    P('corredor', 'helena:bravo', 'helena: Se eu reclamar, viro a chata. Se eu não reclamar, viro a menina do pôster. Tanto faz.', 'eu: Não tanto faz. O que você quer?'),
    P('corredor', 'helena:serio', 'helena: Quero que ele veja o histórico dos arquivos.'),
    SE((s) => s.f.helena_no_projeto, P('lab', 'helena:feliz@0.3 marcos:preocupado@0.72', 'n: No dia seguinte, Helena mostra o histórico ao professor. Ele devolve a programação para ela, meio sem graça.')),
    SE((s) => !s.f.helena_no_projeto, P('lab', 'helena:triste', 'n: Helena desiste. Faz o pôster mais bonito da mostra e não fala mais nisso.')),
    GO('c04_pos'),
  ], cap4);
  ST.c04_C = Object.assign([
    P('lab', 'helena:triste', 'n: Helena passa as semanas seguintes desenhando o pôster. O código que ela escreveu ganha o nome de João no relatório.'),
    P('biblioteca', 'helena:serio@0.3 maya@0.72', 'helena: Tem gente que vê e acha que não é com ela.', 'voz: Ela não olha para você.'),
    GO('c04_pos'),
  ], cap4);
  ST.c04_pos = Object.assign([
    P('biblioteca', 'helena:serio@0.3 maya:surpreso@0.72', 'n: Na reunião de sexta, Helena põe um papel na caixa de relatos na frente de todo mundo.', 'maya: "Me mandaram fazer a parte visual porque eu sou menina. Eu escrevi o código." ...De quem é?'),
    P('biblioteca', 'helena:serio@0.25 aluna:surpreso@0.55 julia:serio@0.82', 'helena: Meu. E de metade das meninas do curso.', 'n: Duas alunas do segundo ano levantam a mão. Depois mais uma.'),
    P('biblioteca', '', 'n: O primeiro relato com nome abriu a porta para os outros.'),
    GO('c05_1'),
  ], cap4);

  /* ---------- CAPÍTULO 5 — Fora do quadro ---------- */
  const cap5 = { cap: 'Capítulo 5 · Fora do quadro' };
  ST.c05_1 = Object.assign([
    CAP('Ato II · Capítulo 5', 'Fora do quadro', 'Maio e junho'),
    SE((s) => conf(s, 'alex') >= 1, P('escada', 'alex', 'alex: Esse blog, o Fora do Quadro. Ninguém sabe que é meu.', 'n: Fotos da escola com textos curtos. Um deles fala de um menino que ouve "anda direito" desde os seis anos.')),
    SE((s) => conf(s, 'alex') >= 1, P('escada', 'alex:feliz', 'eu: Por que você está me mostrando?', L('alex', 'Porque no primeiro dia você perguntou das fotos e esperou a resposta.', (s) => s.c['1.1'] === 'C'), L('alex', 'Porque, quando todo mundo só queria saber de culpado, você me ouviu.', (s) => s.c['1.1'] !== 'C'))),
    SE((s) => conf(s, 'alex') < 1, P('corredor', '', 'voz: Você encontra o blog Fora do Quadro por um link que a Júlia compartilha. Fotos da escola, textos curtos. Ninguém sabe quem escreve.')),
    P('auditorio', 'alex:feliz', 'loc: Fim de maio.', 'n: Auditório vazio na hora do almoço. Alex ensaia sozinho uma coreografia para Artes, de fones.', 'n: Ele dança bem. Não sabe que alguém está olhando.'),
    P('auditorio', 'rafael:ironico', 'n: Na porta lateral, Rafael filma com o celular. Manda o vídeo para o grupo do time com a legenda "olha o artista".', 'sfx: CLIC'),
    P('celular', '', 'n: Dois dias depois, o vídeo aparece no perfil anônimo @corredorsabe, com música e legenda: "Tem menino que já nasceu bailarina."', 'n: Trezentas visualizações em uma hora.', 'sfx: PLIM!'),
    P('corredor', 'alex:triste@0.3 bruno:ironico@0.62 caio:feliz@0.85', 'n: No corredor, alguém assobia a música do vídeo. No vestiário, Bruno e Caio imitam a coreografia.'),
    P('corredor', 'pedro:preocupado', 'n: Pedro está lá, amarrando a chuteira. Não diz nada.'),
    P('celular', '', 'voz: O vídeo chega ao seu celular pelo grupo da turma. Embaixo, risadas, "kkkkk" e um "apaga isso" perdido no meio.'),
    ESC('2.2', 'O que você faz?', [
      { txt: 'Responder no grupo da turma: "Foi filmado sem ele saber. Apaga e para de compartilhar." E procurar Alex.', ef: { 'confianca.alex': 2, reputacao: 1, coesao: 1 }, f: { alex_apoiado: true }, go: 'c05_A' },
      { txt: 'Não compartilhar e não comentar. Você não participa, mas também não entra na briga.', ef: { omissao: 1 }, f: { alex_apoiado: false }, go: 'c05_B' },
      { txt: 'Procurar Alex em particular antes e perguntar o que ele quer', ef: { 'confianca.alex': 1, coesao: 1 }, f: { alex_apoiado: true }, go: 'c05_C' },
    ]),
  ], cap5);

  ST.c05_A = Object.assign([
    P('celular', '', 'voz: Silêncio no grupo. Depois Sofia: "concordo, apaga". Depois Maya. Depois alguém que você nem conhece.', 'n: O administrador apaga o vídeo.'),
    P('escada', 'alex:surpreso', 'alex: Você viu.', 'eu: Vi. E falei que era pra apagar.', 'alex: No grupo da turma? ...Ninguém nunca fez isso.'),
    GO('c05_pos'),
  ], cap5);
  ST.c05_B = Object.assign([
    P('sala', '', 'voz: Você bloqueia a tela. No dia seguinte, Alex falta. No outro também.'),
    P('escada', '', 'n: No Fora do Quadro aparece um post novo: a foto de um corredor vazio.', 'doc: "A pior parte não foi quem riu. Foi quem viu e ficou olhando o celular."'),
    GO('c05_pos'),
  ], cap5);
  ST.c05_C = Object.assign([
    P('escada', 'alex:triste', 'eu: Eu vi o vídeo. O que você quer que eu faça?', 'alex: Ninguém nunca me pergunta isso. Todo mundo faz alguma coisa e depois me conta.'),
    P('escada', 'alex:serio', 'eu: Então eu te pergunto.', 'alex: Quero descobrir quem filmou. E quero que parem.'),
    GO('c05_pos'),
  ], cap5);
  // decisão calculada de Alex
  ST.c05_pos = Object.assign([
    SE((s) => s.f.alex_apoiado || conf(s, 'alex') >= 2, P('coordenacao', 'beatriz@0.3 alex:serio@0.72', 'voz: Alex decide registrar a ocorrência na coordenação, com Maya e com você.', 'beatriz: O perfil é anônimo, fica difícil. Mas vou acompanhar seu caso de perto, Alex.')),
    SE((s) => s.f.alex_apoiado || conf(s, 'alex') >= 2, FN((s) => window.HQ.aplicar(s, { dialogo: 1 }))),
    SE((s) => !(s.f.alex_apoiado || conf(s, 'alex') >= 2), P('biblioteca', 'maya:triste', 'n: Alex não denuncia. Passa duas semanas sem ir às reuniões e para de atualizar o blog.')),
    SE((s) => !(s.f.alex_apoiado || conf(s, 'alex') >= 2), FN((s) => window.HQ.aplicar(s, { coesao: -1 }))),
    P('planilha', '', 'n: Naquela tarde, Beatriz abre a planilha Farol. Na linha de Alex, escreve: "Comportamento incompatível com o gênero. Vulnerável."', 'n: A célula fica vermelha.'),
    GO('c06_1'),
  ], cap5);

  /* ---------- CAPÍTULO 6 — Quem filmou ---------- */
  const cap6 = { cap: 'Capítulo 6 · Quem filmou' };
  ST.c06_1 = Object.assign([
    CAP('Ato II · Capítulo 6', 'Quem filmou', 'Junho'),
    P('lab', 'helena:serio@0.3 alex:serio@0.72', 'n: No vídeo, o reflexo na porta de vidro mostra uma jaqueta do time e uma tatuagem de henna no pulso.', 'n: Rafael fez a henna na feira de ciências da semana anterior.'),
    SE((s) => s.f.helena_no_projeto, P('lab', 'helena:serio', 'n: Helena amplia o reflexo com o programa que usa na robótica para tratar imagem de câmera.')),
    SE((s) => !s.f.helena_no_projeto, P('escada', 'alex:serio', 'n: Alex amplia o reflexo no celular. Leva uma noite inteira.')),
    P('lab', 'alex:triste', 'alex: Foi o Rafael.', 'n: Ninguém se surpreende. Ainda assim, dói.'),
    P('biblioteca', 'maya:serio@0.3 rafael:preocupado@0.72', 'maya: Foi você?', 'rafael: Filmei. Mandei pro grupo do time. Era pra ser zoeira entre a gente. Eu não postei.'),
    P('biblioteca', 'alex:bravo@0.3 rafael:preocupado@0.72', 'alex: Mas mandou pra quem posta.', 'rafael: Eu não sabia que o Vinícius... Esquece.'),
    P('biblioteca', 'pedro:preocupado@0.2 rafael:surpreso@0.75', 'pedro: O Vinícius tem o perfil. Todo mundo do time sabe.', 'n: Pedro fica vermelho, como se tivesse falado sem querer. Não sai da porta.'),
    P('biblioteca', 'rafael:triste', 'rafael: Eu achei que era engraçado. Aí eu vi os comentários. O que eu fiz foi muito errado.', 'rafael: Eu quero ajudar a tirar aquele perfil do ar. Se vocês deixarem eu ficar.'),
    P('biblioteca', 'maya:preocupado@0.3 alex:serio@0.72', 'voz: Maya olha para você. Alex também.', 'voz: Pela regra 1, todo mundo termina de falar. Agora é a sua vez.'),
    ESC('2.3', 'O que você diz?', [
      { txt: '"Fica, com condições. Você pede desculpa ao Alex na frente da turma e conta tudo o que sabe do perfil."', ef: { 'confianca.rafael': 2, 'confianca.alex': -1, coesao: 1 }, f: { rafael_no_coletivo: true }, go: 'c06_A' },
      { txt: '"Não. Primeiro você mostra lá fora que mudou. Depois a gente conversa."', ef: { 'confianca.alex': 1, 'confianca.rafael': -1 }, f: { rafael_no_coletivo: false }, go: 'c06_B' },
      { txt: '"Quem decide é o Alex." E perguntar a ele, na frente de todos.', ef: { 'confianca.alex': 2, coesao: 1 }, fn: (s) => { s.f.rafael_no_coletivo = conf(s, 'alex') >= 3; if (s.f.rafael_no_coletivo) window.HQ.aplicar(s, { 'confianca.rafael': 1 }); }, go: 'c06_C' },
    ]),
  ], cap6);

  ST.c06_A = Object.assign([
    P('sala', 'rafael:triste@0.5 aluno:feliz@0.15 aluna:ironico@0.85', 'n: No dia seguinte, Rafael pede desculpa na frente da turma. A voz falha duas vezes.', 'n: Metade da sala ri. A outra metade fica quieta.'),
    P('escada', 'alex:serio', 'alex: Não sei se eu desculpei. Mas eu ouvi.'),
    GO('c06_pos'),
  ], cap6);
  ST.c06_B = Object.assign([
    P('biblioteca', 'rafael:bravo', 'rafael: Beleza. Já entendi qual é a de vocês.', 'n: Ele sai batendo a porta.', 'sfx: BAM!'),
    P('corredor', 'vinicius:ironico@0.7 rafael:bravo@0.3', 'n: No corredor, Vinícius espera por ele.'),
    GO('c06_pos'),
  ], cap6);
  ST.c06_C = Object.assign([
    SE((s) => s.f.rafael_no_coletivo, P('biblioteca', 'alex:serio@0.3 rafael:surpreso@0.72', 'alex: Fica. Mas se acontecer de novo, você sai sem conversa.', 'rafael: Justo.')),
    SE((s) => !s.f.rafael_no_coletivo, P('biblioteca', 'alex:triste@0.3 rafael:triste@0.72', 'alex: Hoje não. Talvez nunca. Não sei.', 'rafael: Tá.', 'n: Rafael sai devagar. Não bate a porta.')),
    GO('c06_pos'),
  ], cap6);
  ST.c06_pos = Object.assign([
    SE((s) => s.f.rafael_no_coletivo, P('biblioteca', 'rafael:serio', 'rafael: O Vinícius tem o perfil desde o ano passado. Ele sabe coisas de todo mundo. Coisas que nem professor sabe.', 'rafael: Não sei de onde ele tira.')),
    SE((s) => !s.f.rafael_no_coletivo, P('corredor', 'pedro:preocupado', 'pedro: O Vinícius sabe coisas que não devia saber. Nota, falta, coisa de família.', 'pedro: Não sei de onde ele tira.')),
    P('celular', '', 'n: Na mesma semana, o @corredorsabe é denunciado por centenas de contas e sai do ar.', 'n: Volta em três dias com outro nome: @corredorsabe2.'),
    P('quarto', 'luca:triste', 'loc: Julho. Férias.', 'n: A escola fecha. Os conflitos não.', 'n: Luca desenha um autorretrato e rasga. Desenha de novo e guarda.'),
    P('quarto', 'maya:feliz', 'n: Maya planeja o segundo semestre: vinte e três ações. Dorme em cima da lista.'),
    SE((s) => s.c['2.2'] === 'C', P('escada', 'alex:feliz', 'n: Alex volta a postar. Uma foto da escada dos fundos: "lugar onde alguém me perguntou o que eu queria".')),
    SE((s) => s.c['2.2'] === 'A', P('escada', 'alex:feliz', 'n: Alex volta a postar. Uma foto da escada dos fundos: "lugar onde alguém me procurou depois que todo mundo riu".')),
    P('quarto', 'rafael:triste', 'n: Rafael leva bronca do pai por uma nota de Matemática. Fica no quarto ouvindo a porta bater.'),
    P('quarto', 'sofia:preocupado', 'n: Sofia passa mal três manhãs seguidas. Acha que é virose.'),
    P('noite', '', 'voz: Você recebe uma mensagem de um número desconhecido: "vocês tão mexendo onde não deviam."', 'sfx: BZZZ'),
    GO('c07_1'),
  ], cap6);
})();
