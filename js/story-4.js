/* story-4.js — Ato IV (capítulos 10 e 11) e Ato V (capítulos 12 e 13) */
(function () {
  'use strict';
  const { P, PB, L, SE, CAP, ESC, GO, FN, FIM, conf } = window.H;
  const ST = window.STORY;
  const ap = (ef) => FN((s) => window.HQ.aplicar(s, ef));

  /* ---------- CAPÍTULO 10 — Em risco de quê ---------- */
  const cap10 = { cap: 'Capítulo 10 · Em risco de quê' };
  ST.c10_1 = Object.assign([
    CAP('Ato IV · Capítulo 10', 'Em risco de quê', 'Outubro'),
    FN((s) => { s.f._gravida_visivel = true; }),
    SE((s) => !s.f.farol_vazado, P('corredor', 'clara:serio', 'n: Na porta da sala dos professores: "O Programa Farol está suspenso até avaliação do Conselho Escolar, em dezembro."', 'n: Embaixo, à mão, alguém escreveu: "suspenso não é extinto".')),
    SE((s) => !s.f.farol_vazado, ap({ dialogo: 1 })),
    SE((s) => s.f.farol_vazado, P('coordenacao', 'henrique:bravo@0.3 maya:preocupado@0.72', 'n: Outro comunicado: "A direção apura o vazamento de documentos internos." Maya é chamada à direção três vezes na mesma semana.', 'n: O Farol não é suspenso.')),
    SE((s) => s.f.farol_vazado, ap({ dialogo: -1, coesao: -1 })),
    P('celular', '', 'n: O @corredorsabe2 continua postando. Menos fotos, mais frases: "Tem gente que vira bandeira para esconder o que é."'),
    P('corredor', 'sofia:serio', 'n: Sofia está com quatro meses. A barriga começa a aparecer. A notícia correu a escola sem ela contar.'),
    P('coordenacao', 'beatriz@0.2 rosa:serio@0.55 sofia:triste@0.85', 'beatriz: Sofia, a gente quer o seu bem. O curso tem laboratório, muita carga horária.', 'beatriz: Talvez seja melhor transferir para o noturno, ou trancar o ano. Para preservar você.'),
    P('coordenacao', 'beatriz:serio@0.2 rosa:bravo@0.55 sofia:triste@0.85', 'rosa: Preservar ela ou preservar a escola?', 'beatriz: As duas coisas não são contraditórias, dona Rosa.'),
    P('corredor', 'sofia:bravo', 'sofia: Ela quer que eu suma. Educadamente.'),
    SE((s) => s.f.maya_sabe_gravidez, P('corredor', 'maya:preocupado@0.3 sofia:triste@0.72', 'n: Maya chega correndo. Pela primeira vez, espera Sofia falar antes de propor alguma coisa.')),
    ESC('4.1', 'O que você faz?', [
      { txt: 'Ir com Sofia, Helena e a professora Clara a uma nova reunião, levando a Lei 6.202/1975', ef: { 'confianca.sofia': 1, dialogo: 1 }, f: { sofia_permanece: true }, go: 'c10_A' },
      { txt: 'Propor ao coletivo uma roda de conversa aberta sobre direitos de estudantes gestantes, sem citar Sofia', ef: { reputacao: 1, coesao: 1 }, fn: (s) => { s.f.sofia_permanece = s.v.dialogo >= 3; }, go: 'c10_B' },
      { txt: 'Não se meter. É uma decisão da família.', ef: { omissao: 1 }, fn: (s) => { s.f.sofia_permanece = conf(s, 'sofia') >= 2; }, go: 'c10_C' },
    ]),
  ], cap10);

  ST.c10_A = Object.assign([
    P('coordenacao', 'helena:serio@0.25 beatriz:surpreso@0.75', 'helena: Lei 6.202, de 1975. A partir do oitavo mês de gestação, durante três meses, a estudante tem direito a exercícios em casa.', 'helena: E a ser avaliada com trabalhos feitos em casa.'),
    P('coordenacao', 'clara:serio@0.3 beatriz:preocupado@0.75', 'clara: A Sofia não precisa trancar nada, Beatriz. Ela precisa de um plano de estudos para fevereiro, março e abril.', 'beatriz: Eu não estava propondo nada ilegal.'),
    P('coordenacao', 'rosa:serio@0.3 sofia:feliz@0.72', 'rosa: A senhora estava propondo que ela desistisse.', 'voz: Sofia assina o plano de estudos domiciliares. Na saída, segura sua mão por um segundo.'),
    GO('c10_pos'),
  ], cap10);
  ST.c10_B = Object.assign([
    P('biblioteca', 'aluna:serio@0.3 clara@0.72', 'n: A roda de conversa enche a biblioteca. Uma ex-aluna, mãe aos dezesseis, conta como terminou o técnico.', 'n: Uma professora explica o regime de exercícios domiciliares.'),
    SE((s) => s.f.sofia_permanece, P('coordenacao', 'clara:serio@0.3 henrique@0.72', 'n: Clara leva o que foi dito à direção. O diretor arquiva a sugestão de Beatriz.')),
    SE((s) => !s.f.sofia_permanece, P('coordenacao', 'henrique:serio', 'n: A direção agradece "a iniciativa" e não muda nada. Sofia começa a procurar escolas com turno noturno.')),
    P('corredor', 'sofia:feliz', 'sofia: Ninguém falou meu nome. Foi o melhor jeito de falarem de mim.'),
    GO('c10_pos'),
  ], cap10);
  ST.c10_C = Object.assign([
    SE((s) => s.f.sofia_permanece, P('corredor', 'sofia:serio@0.3 rosa:serio@0.72', 'n: Sofia e a mãe vão sozinhas à secretaria regional de educação e voltam com um ofício. Sofia fica.', 'voz: Ela não conta a você como conseguiu.')),
    SE((s) => !s.f.sofia_permanece, P('sala', 'sofia:triste', 'n: Sofia pede transferência para o noturno de outra escola, a partir de fevereiro.', 'voz: Na sua mochila, um bilhete: "Eu ia ficar se alguém tivesse ido comigo."')),
    GO('c10_pos'),
  ], cap10);

  ST.c10_pos = Object.assign([
    P('noite', '', 'loc: Fim de outubro.', 'n: Uma mensagem do @corredorsabe2 chega no celular de Luca:', 'doc: "A gente sabe o seu outro nome. No festival, todo mundo vai saber."', 'sfx: PLIM!'),
    SE((s) => conf(s, 'luca') >= 1, P('quarto', 'luca:choro', 'voz: Às onze da noite, Luca manda o print para você, e só para você.', 'luca: o que eu faço')),
    SE((s) => conf(s, 'luca') < 1, P('biblioteca', 'luca:choro', 'voz: No dia seguinte, você encontra Luca no depósito da biblioteca, sentado no chão, com o celular virado para baixo.')),
    P('biblioteca', 'luca:triste', 'luca: Eles vão me tirar a única coisa que eu escolhi sozinho. O jeito como as pessoas me conhecem.'),
    ESC('4.2', 'O que você faz?', [
      { txt: 'Ficar com ele e perguntar o que ele quer fazer. Fazer só o que ele decidir.', ef: { 'confianca.luca': 2, coesao: 1, dialogo: 1 }, go: 'c10_LA' },
      { txt: 'Levar o print à coordenação na hora, para protegê-lo, mesmo sem ele pedir', ef: { 'confianca.luca': -1, dialogo: 1 }, go: 'c10_LB' },
      { txt: 'Ir atrás de Vinícius por conta própria e confrontá-lo', ef: { coesao: -1, 'confianca.pedro': 1 }, go: 'c10_LC' },
    ]),
  ], cap10);

  ST.c10_LA = Object.assign([
    P('biblioteca', 'luca:serio', 'eu: O que você quer?', 'luca: Quero contar do meu jeito, quando eu quiser. Ou nunca.', 'luca: E quero que alguém que não seja a Beatriz saiba disso.'),
    P('sala', 'clara:serio@0.3 luca:serio@0.72', 'voz: Vocês vão até a professora Clara. Ela registra a ameaça numa ata para o diretor e o Conselho Tutelar.', 'n: Luca risca a frase "aluno em situação de vulnerabilidade de gênero" e escreve no lugar: "aluno ameaçado".'),
    GO('c11_1'),
  ], cap10);
  ST.c10_LB = Object.assign([
    P('coordenacao', 'beatriz:preocupado', 'beatriz: Fez bem em trazer. Vou acompanhar o Luca de perto.'),
    P('planilha', '', 'n: Na mesma tarde, a linha de Luca no Farol ganha uma observação: "Ameaçado. Monitorar."', 'n: A suspensão não impediu ninguém de escrever na planilha.'),
    P('biblioteca', 'luca:bravo', 'luca: Você fez exatamente o que eles fazem. Decidiu por mim.'),
    GO('c11_1'),
  ], cap10);
  ST.c10_LC = Object.assign([
    P('estacionamento', 'vinicius:ironico', 'eu: Para com o Luca.', 'vinicius: Quem é Luca? Ah. Aquele. Você está me ameaçando? Na frente do time?'),
    SE((s) => s.f.pedro_do_lado, P('estacionamento', 'pedro:serio@0.3 vinicius:ironico@0.72', 'pedro: Ele perguntou uma coisa. Responde.')),
    P('estacionamento', 'vinicius:feliz', 'vinicius: Ninguém tem prova de nada.', 'voz: Agora Vinícius sabe que vocês sabem. Naquela noite, o @corredorsabe2 apaga todos os posts antigos.'),
    GO('c11_1'),
  ], cap10);

  /* ---------- CAPÍTULO 11 — O festival ---------- */
  const cap11 = { cap: 'Capítulo 11 · O festival' };
  ST.c11_1 = Object.assign([
    CAP('Ato IV · Capítulo 11', 'O festival', 'Novembro'),
    P('biblioteca', 'maya@0.3 alex:serio@0.72', 'maya: Cada turma tem dez minutos no palco e um espaço no pátio. A gente tem os dois.', 'alex: E a gente sabe que o Vinícius vai tentar alguma coisa.'),
    P('biblioteca', 'pedro:serio', 'pedro: Ele é da equipe de som e projeção. Todo ano.', L('pedro', 'Eu posso ficar de olho na cabine.', (s) => s.f.pedro_do_lado)),
    SE((s) => s.f.camila_aliada, P('livraria', 'camila:feliz', 'camila: Eu posso ir. Se vocês quiserem que alguém de fora diga que isso existia antes de vocês.')),
    SE((s) => s.f.rafael_no_coletivo, P('biblioteca', 'rafael:serio', 'rafael: Eu sei a senha do computador da cabine. O Vinícius me fez decorar em agosto.')),
    P('biblioteca', 'maya:feliz', 'maya: Vamos decidir juntos. Mas alguém tem que propor.', 'voz: Pela primeira vez, Maya olha também para os outros, e não só para você.'),
    ESC('4.3', 'O que você propõe para o festival?', [
      { txt: 'Denúncia no palco: mostrar o Farol sem nenhum nome, só critérios e números, e pedir o fim do programa', ef: { dialogo: 1, reputacao: 1 }, fn: (s) => { if (s.f.camila_aliada) window.HQ.aplicar(s, { dialogo: 2 }); }, go: 'c11_A' },
      { txt: 'Mural de relatos: um painel no pátio onde qualquer pessoa escreve uma frase que já ouviu na escola', ef: { coesao: 2, reputacao: 1 }, go: 'c11_B' },
      { txt: 'Não participar. É arriscado demais com o Vinícius na cabine.', ef: { coesao: -1, reputacao: -1, omissao: 1 }, go: 'c11_C' },
    ]),
  ], cap11);

  ST.c11_A = Object.assign([
    P('lab', 'helena:serio', 'n: Helena monta a apresentação: 312 alunos classificados. 41 vermelhos. 9 por "comportamento incompatível com o gênero".', 'n: Nenhum nome.'),
    SE((s) => s.f.camila_aliada, P('livraria', 'camila:serio', 'n: Camila grava um depoimento: "Eu tentei falar isso há dois anos. Ninguém ouviu. Hoje vocês estão ouvindo."')),
    GO('c11_noite'),
  ], cap11);
  ST.c11_B = Object.assign([
    P('patio', 'luca:feliz@0.3 sofia:feliz@0.72', 'n: Luca desenha a borda do painel: o quebra-cabeça de março, agora com centenas de peças vazias.', 'n: Sofia escreve a primeira frase: "Talvez seja melhor você trancar o ano."'),
    GO('c11_noite'),
  ], cap11);
  ST.c11_C = Object.assign([
    P('biblioteca', 'maya:triste', 'voz: O coletivo decide ficar só como público. Na véspera, Maya fala só para você:', 'maya: A gente começou o ano com medo de ninguém aparecer. Vai terminar com medo de aparecer.'),
    GO('c11_noite'),
  ], cap11);

  ST.c11_noite = Object.assign([
    P('patio', 'rosa:feliz@0.25 sofia:feliz@0.55 henrique:feliz@0.85', 'loc: 28 de novembro.', 'n: Luzes amarelas no pátio, barracas, famílias. Rosa veio com Sofia, com cinco meses de gravidez.', 'n: O diretor abre o festival.'),
    SE((s) => s.c['4.3'] === 'B', P('mural_remendado', 'aluna:choro@0.3 marcos:serio@0.72', 'n: O painel fica coberto de frases antes das oito: "Anda direito." "Isso não é coisa de menina." "Você é inteligente demais pra ser mulher."', 'n: Pais param para ler. Uma mãe chora. Um professor fotografa o painel inteiro.')),
    SE((s) => s.c['4.3'] === 'B', ap({ dialogo: 1 })),
    SE((s) => s.c['4.3'] === 'A', PB('telao', '41 VERMELHOS · 9 POR "GÊNERO"', 'helena:serio@0.3 maya:serio@0.72', 'n: Às nove, o coletivo sobe ao palco. Quando aparecem os critérios, o auditório faz um barulho grave de gente que não acredita no que lê.', 'n: O diretor fica de pé.')),
    SE((s) => s.c['4.3'] === 'A' && s.f.camila_aliada, PB('telao', 'DEPOIMENTO: CAMILA, EX-ALUNA', 'camila:serio', 'n: O depoimento de Camila termina com aplausos que demoram a parar.')),
    SE((s) => s.c['4.3'] === 'C', P('auditorio', 'maya:triste@0.3 alex:triste@0.72', 'n: O festival segue normal. O coletivo assiste da terceira fila. Ninguém no palco fala do Farol.')),
    PB('telao', 'APRESENTAÇÃO DO 3º ANO', 'beatriz:serio', 'loc: Nove e vinte.', 'n: Na apresentação do 3º ano, a tela pisca. A música para.', 'sfx: BZZZT!'),
    PB('telao', 'CONHEÇA OS VERMELHOS DO VALE VERDE', 'beatriz:surpreso', 'n: Um slide preto com letras brancas.', 'n: No fundo do auditório, a prancheta cai da mão de Beatriz.'),
    GO('c12_1'),
  ], cap11);

  /* ---------- CAPÍTULO 12 — O telão ---------- */
  const cap12 = { cap: 'Capítulo 12 · O telão' };
  // A linha de Luca aparece no telão só se a projeção correr até ele (a linha 7):
  // sem reação (C) ela corre inteira; no palco (B) depende da força do grupo; cortar a projeção (A) para antes dele.
  const expoe = (s) => s.c['5.1'] === 'C' || (s.c['5.1'] === 'B' && s.f._coesao_antes < 5);
  ST.c12_1 = Object.assign([
    CAP('Ato V · Capítulo 12', 'O telão', 'Novembro, mesma noite'),
    PB('telao', 'ALEX: COMPORTAMENTO INCOMPATÍVEL COM O GÊNERO', 'alex:choro@0.3 luca:surpreso@0.72', 'n: A primeira linha da tabela é a de Alex, em letras de um metro.', 'n: Luca, na quinta fileira, conta as linhas que faltam até a dele. São seis.'),
    SE((s) => s.f.helena_no_projeto, P('auditorio', 'helena:serio', 'helena: A cabine. Eu sei desligar aquele sistema em dez segundos.')),
    SE((s) => s.f.rafael_no_coletivo, P('auditorio', 'rafael:serio', 'rafael: A senha é dele. Eu sei qual é.')),
    SE((s) => s.v.coesao >= 5, P('auditorio', 'maya:serio@0.2 sofia:serio@0.5 pedro:serio@0.8', 'voz: Maya, Sofia e Pedro já estão olhando para você.')),
    ESC('5.1', 'O que você faz?', [
      { txt: 'Correr para a cabine e cortar a projeção', ef: { 'confianca.helena': 1 }, go: 'c12_A' },
      { txt: 'Subir ao palco com o coletivo e cobrir a tela com o corpo, pedindo que todos virem de costas', fn: (s) => { s.f._coesao_antes = s.v.coesao; window.HQ.aplicar(s, { coesao: 2, reputacao: 1 }); }, go: 'c12_B' },
      { txt: 'Ficar sem reação. Não dá tempo de fazer nada.', ef: { omissao: 2 }, go: 'c12_C' },
    ]),
  ], cap12);

  ST.c12_A = Object.assign([
    P('corredor', 'pedro:bravo', 'voz: Vocês atravessam o corredor lateral. A cabine está trancada por dentro.', L('n', 'Pedro empurra a porta com o ombro.', (s) => s.f.pedro_do_lado)),
    SE((s) => s.f.helena_no_projeto, P('lab', 'helena:bravo vinicius:surpreso@0.8', 'n: Lá dentro, Vinícius está com um pendrive no computador. Helena puxa o pendrive e desliga o projetor pelo painel.', 'n: A projeção para na linha 3.', 'sfx: CLIC!')),
    SE((s) => !s.f.helena_no_projeto && s.f.rafael_no_coletivo, P('lab', 'rafael:serio vinicius:surpreso@0.8', 'n: Rafael digita a senha e encerra a apresentação.', 'n: A projeção para na linha 3.')),
    SE((s) => !s.f.helena_no_projeto && !s.f.rafael_no_coletivo, P('lab', 'vinicius:surpreso@0.75', 'voz: Ninguém sabe desligar. Você arranca o cabo da parede.', 'n: A projeção para na linha 5.', 'sfx: CRAC!')),
    PB('telao', '', '', 'n: A tela fica azul. Depois, preta.', 'sfx: TZZZ...'),
    GO('c12_luca'),
  ], cap12);
  ST.c12_B = Object.assign([
    SE((s) => s.f._coesao_antes >= 5, P('auditorio', 'maya:serio@0.15 sofia:serio@0.38 pedro:serio@0.6 helena:serio@0.85', 'voz: Maya sobe primeiro. Sofia sobe devagar e fica no meio. Pedro, Alex, Helena, Júlia, você. Depois alunos do 2º ano. Depois uma professora.', 'n: A tabela continua projetada, mas agora nas costas de quarenta pessoas. Ilegível.')),
    SE((s) => s.f._coesao_antes >= 5, P('auditorio', 'maya:serio', 'maya: Ninguém aqui é uma linha de planilha. Vira de costas para a tela, por favor.', 'n: O auditório, devagar, vira de costas.')),
    SE((s) => s.f._coesao_antes < 5, P('auditorio', 'maya:preocupado@0.3 alex:triste@0.72', 'voz: Vocês sobem em seis. A tabela é grande demais para seis corpos.', 'voz: O auditório continua lendo por cima das cabeças de vocês.')),
    GO('c12_luca'),
  ], cap12);
  ST.c12_C = Object.assign([
    PB('telao', 'CONHEÇA OS VERMELHOS DO VALE VERDE', '', 'n: A tabela corre até o fim. Vinte e duas linhas.', 'n: Alguém na plateia começa a filmar a tela. Depois mais gente.'),
    GO('c12_luca'),
  ], cap12);

  ST.c12_luca = Object.assign([
    // _luca_telao: a linha dele apareceu no telão agora. luca_exposto: a identidade dele foi exposta contra a vontade (aqui ou antes, no capítulo 8).
    FN((s) => { s.f._luca_telao = !!expoe(s); if (s.f._luca_telao) s.f.luca_exposto = true; }),
    SE((s) => !s.f._luca_telao && !s.f.luca_exposto, P('auditorio', 'luca:preocupado', 'n: A linha de Luca não chega a aparecer. Ele continua sentado, as mãos tremendo no colo.', 'luca: Ainda é meu. Ainda sou eu que vou contar, se eu quiser.')),
    SE((s) => !s.f._luca_telao && s.f.luca_exposto, P('auditorio', 'luca:serio', 'n: A linha de Luca não chega a aparecer. Ele continua sentado, as mãos tremendo no colo.', 'luca: Eles já sabem. Pelo menos não foi ali, na frente de todo mundo.')),
    SE((s) => s.f._luca_telao, PB('telao', 'LUCA: NOME DE REGISTRO DIVERGENTE', 'luca:choro', 'n: A linha de Luca aparece. Ao lado, o nome de registro, sem cobertura nenhuma.', 'n: Luca levanta e sai antes da linha terminar de carregar.')),
    SE((s) => s.f._luca_telao, P('escada', 'luca:choro', 'voz: Você o encontra no banheiro dos fundos, sentado no chão. Ele não quer falar.', 'voz: Você senta do lado e fica até o festival acabar.')),
    P('corredor', 'vinicius:bravo@0.3 rafael:preocupado@0.72', 'n: Vinícius sai pela porta dos fundos da cabine. No corredor escuro, encontra Rafael.', L('n', 'Rafael tinha vindo com vocês e se adiantou sozinho.', (s) => s.f.rafael_no_coletivo), L('n', 'Rafael tinha vindo a mando de Vinícius, para buscar o pendrive depois.', (s) => !s.f.rafael_no_coletivo)),
    P('corredor', 'vinicius:bravo@0.3 rafael:preocupado@0.72', 'vinicius: Me dá cobertura. Fala que a gente estava no pátio.', 'voz: Rafael olha para Vinícius. Depois para você, no fim do corredor.'),
    ESC('5.2', 'O que você diz a Rafael?', [
      { txt: '"Você pode escolher agora, Rafael."', fn: (s) => { const ok = s.f.rafael_no_coletivo ? conf(s, 'rafael') >= 1 : conf(s, 'rafael') >= 2; s.f.rafael_mudou = ok; if (ok) window.HQ.aplicar(s, { 'confianca.rafael': 1, dialogo: 1 }); }, go: 'c12_rafa' },
      { txt: '"Sai da frente."', ef: { 'confianca.rafael': -1 }, f: { rafael_mudou: false }, go: 'c12_rafa' },
      { txt: 'Não dizer nada e ir buscar o diretor', ef: { dialogo: 1 }, fn: (s) => { s.f.rafael_mudou = conf(s, 'rafael') >= 3; }, go: 'c12_rafa' },
    ]),
  ], cap12);

  ST.c12_rafa = Object.assign([
    SE((s) => s.f.rafael_mudou, P('corredor', 'rafael:serio@0.3 vinicius:surpreso@0.72', 'n: Rafael tira o celular do bolso de Vinícius com o mesmo movimento rápido que usou para filmar Alex em maio.', 'rafael: O perfil está logado aqui. E as mensagens dele mandando eu passar o que o coletivo fazia.', 'sfx: ZAP!')),
    SE((s) => s.f.rafael_mudou, P('corredor', 'vinicius:bravo@0.3 rafael:serio@0.72', 'vinicius: Você vai se ferrar junto.', 'rafael: Eu sei.', 'n: Rafael entrega o celular ao diretor, que acabou de chegar com Clara.')),
    SE((s) => !s.f.rafael_mudou, P('corredor', 'rafael:triste', 'n: Rafael dá um passo para o lado. Vinícius some pelo estacionamento.', 'rafael: Eu não sou igual a vocês.')),
    SE((s) => !s.f.rafael_mudou, P('coordenacao', 'henrique:serio', 'n: A direção identifica Vinícius pelas câmeras da cabine. Leva uma semana. O perfil apaga tudo antes.')),
    P('auditorio', 'clara:serio@0.3 beatriz:triste@0.72', 'loc: Meia-noite.', 'n: Auditório vazio. Beatriz recolhe a prancheta do chão.', 'clara: Você criou critérios. Alguém usou os critérios.'),
    P('auditorio', 'clara:serio@0.3 beatriz:triste@0.72', 'beatriz: Eu queria saber quem estava em risco, para proteger.', 'clara: Você anotou quem era diferente. Quem estava em risco era quem não estava em planilha nenhuma.'),
    GO('c13_1'),
  ], cap12);

  /* ---------- CAPÍTULO 13 — A assembleia ---------- */
  const cap13 = { cap: 'Capítulo 13 · A assembleia' };
  ST.c13_1 = Object.assign([
    CAP('Ato V · Capítulo 13', 'A assembleia', 'Dezembro'),
    P('coordenacao', 'henrique:serio', 'n: Vinícius é suspenso e responde a processo disciplinar. O caso do perfil vai para o Conselho Tutelar.', 'n: Beatriz é afastada da coordenação até o fim do ano.'),
    SE((s) => s.f.rafael_mudou, P('corredor', 'rafael:serio', 'n: O celular entregue por Rafael é a prova principal. Ele também é suspenso por três dias, por ter filmado Alex e passado informações.', 'n: Não recorre.')),
    SE((s) => s.f.luca_exposto, P('corredor', 'luca:triste', 'n: Luca falta duas semanas. Quando volta, metade da escola sabe. Uma parte trata ele igual. Outra começa a usar o nome errado.', 'n: Ele senta sempre perto da porta.')),
    SE((s) => !s.f.luca_exposto, P('biblioteca', 'luca', 'n: Luca volta na segunda-feira. Ninguém sabe nada além do que ele quis mostrar.')),
    P('auditorio', 'henrique:serio', 'n: O Conselho Escolar se reúne no auditório, aberto à comunidade. Tem gente de pé.', L('henrique', 'Vou ler os critérios do Farol, um por um. E pedir desculpas, porque meu nome está na criação desse programa.', (s) => s.v.dialogo >= 6), L('henrique', 'Tivemos aprendizados e alguns excessos pontuais.', (s) => s.v.dialogo < 6)),
    P('auditorio', 'luca:serio', 'n: Na hora da palavra aberta, Luca levanta a mão.'),
    FN((s) => { s.f.luca_assumiu_publico = conf(s, 'luca') >= 2 && s.v.coesao >= 6 && !s.f.luca_exposto; }),
    SE((s) => s.f.luca_assumiu_publico, P('auditorio', 'luca:serio', 'luca: Eu estava na planilha. Vermelho. Por um motivo que eu decidi contar hoje, e não porque alguém ia mostrar numa tela.', 'luca: Eu sou um menino trans. Eu sou o Luca. Eu sempre fui o Luca aqui.')),
    SE((s) => s.f.luca_assumiu_publico, P('auditorio', 'luca:feliz alex:choro@0.8', 'luca: A planilha não me protegeu de nada. Quem me protegeu foram as pessoas que perguntaram o que eu queria.', 'n: A mão de Luca para de tremer.')),
    SE((s) => s.f.luca_exposto, P('auditorio', 'luca:serio', 'luca: Vocês já sabem uma coisa sobre mim que eu não escolhi contar.', 'luca: Então eu digo o que eu escolho: eu sou o Luca, e ninguém aqui tem o direito de me chamar de outro jeito.')),
    SE((s) => !s.f.luca_assumiu_publico && !s.f.luca_exposto, P('auditorio', 'luca:serio', 'luca: Eu estava na planilha. Não vou dizer por quê. Não preciso dizer por quê.', 'luca: Ninguém deveria precisar.', 'n: Alguém começa a aplaudir. Depois mais gente.')),
    P('auditorio', 'sofia:serio', 'sofia: Me mandaram trancar o ano pelo meu bem.', L('sofia', 'Eu vou ficar. Em fevereiro eu estudo em casa, pela lei. Em maio eu volto.', (s) => s.f.sofia_permanece), L('sofia', 'Eu fui embora. Quero que a próxima menina não precise ir.', (s) => !s.f.sofia_permanece)),
    P('auditorio', 'helena:bravo', 'helena: "Questionamento recorrente de professores" estava na mesma coluna que "histórico disciplinar". Como se fosse a mesma coisa.'),
    SE((s) => s.f.cartaz_reconstruido, P('mural_remendado', 'alex:feliz', 'n: Alex mostra no telão a foto do mural remendado de março.')),
    SE((s) => !s.f.cartaz_reconstruido, P('mural_rasgado', 'alex:triste', 'alex: A gente nunca colou de volta. Hoje eu queria ter colado.')),
    SE((s) => s.f.pedro_do_lado, P('auditorio', 'pedro:serio', 'pedro: Metade do time cantou aquela música. Eu não cantei, mas também não parei antes. Agora eu paro.')),
    SE((s) => s.f.rafael_mudou, P('auditorio', 'rafael:triste alex:serio@0.8', 'rafael: Eu filmei o Alex. Eu passei informação do coletivo. Eu achava que respeito vinha de medo. Não vem.', 'n: Alex não aplaude. Mas olha para ele até o fim da frase.')),
    P('auditorio', 'henrique:serio', 'n: O Conselho vota pelo fim do Programa Farol. Unanimidade.', 'henrique: O que o coletivo propõe para o lugar dele?'),
    P('auditorio', 'maya:feliz@0.3 helena@0.7', 'voz: Maya se vira para o grupo. Todos olham para você.'),
    ESC('5.3', 'O que você propõe?', [
      { txt: 'Um conselho de convivência com estudantes eleitos, professores e famílias, e formação obrigatória para professores sobre gênero e diversidade', ef: { dialogo: 2, coesao: 1 }, f: { proposta: 'conselho' }, go: 'c13_fim' },
      { txt: 'O coletivo independente, sem vínculo com a direção, com a biblioteca garantida para as reuniões', ef: { coesao: 2, dialogo: -1 }, f: { proposta: 'coletivo' }, go: 'c13_fim' },
      { txt: 'As duas coisas: o coletivo segue independente e ganha uma cadeira no Conselho Escolar', ef: { coesao: 1, dialogo: 1 }, f: { proposta: 'ambos' }, go: 'c13_fim' },
    ]),
  ], cap13);

  ST.c13_fim = Object.assign([
    P('auditorio', 'maya:feliz@0.2 luca@0.4 alex@0.6 sofia:feliz@0.8', 'n: A proposta é registrada em ata. O ano letivo termina uma semana depois.', 'loc: Três meses depois, começa outro.'),
    FN((s) => { s.f._gravida_visivel = false; }), // nos finais, passou um ano
    FIM(),
  ], cap13);
})();
