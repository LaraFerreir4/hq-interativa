/* =========================================================
   story-1.js — utilitários de autoria, Prólogo e Ato I
   ---------------------------------------------------------
   Como escrever um quadro:
     P('cenario', 'luca:triste maya:feliz@0.7', 'luca: fala', 'n: narração', 'eu: fala sua', 'luca~: pensamento')
   Personagens: id:expressão@posição (0 a 1). Expressões: neutro, feliz,
   triste, choro, bravo, surpreso, preocupado, ironico, serio.
   Tipos de texto (cada um tem um visual próprio):
     n:    narrador, o que acontece (quadro amarelo)
     loc:  local e tempo, ex.: 'loc: Fim de maio.' (etiqueta azul-marinho)
     voz:  narração em 2ª pessoa, o que você vê e sente (quadro azul-claro tracejado)
     doc:  bilhete, mensagem, post, cartaz; texto entre aspas (papel pautado)
     ref:  reflexão do narrador, frase-moral (faixa magenta)
     sfx:  onomatopeia
   Condição em qualquer passo: SE(s => s.f.flag, P(...)).
   ========================================================= */
(function () {
  'use strict';

  /* ---------- utilitários globais de autoria ---------- */
  function parseChars(str) {
    if (!str) return [];
    return str.trim().split(/\s+/).map((tok) => {
      const m = tok.match(/^([a-z_]+)(?::([a-z]+))?(?:@([\d.]+))?$/);
      if (!m) throw new Error('Personagem inválido: ' + tok);
      const o = { id: m[1], expr: m[2] || 'neutro' };
      if (m[3]) o.x = parseFloat(m[3]);
      return o;
    });
  }
  function parseLine(l) {
    if (typeof l === 'object') return l; // { q, t, se }
    const m = l.match(/^([a-z_]+)(~)?:\s?([\s\S]*)$/);
    if (!m) throw new Error('Linha inválida: ' + l);
    return { q: m[1], p: !!m[2], t: m[3] };
  }
  const H = {
    P: (bg, chars, ...l) => ({ t: 'p', bg, chars: parseChars(chars), l: l.map(parseLine) }),
    PB: (bg, bgArg, chars, ...l) => ({ t: 'p', bg, bgArg, chars: parseChars(chars), l: l.map(parseLine) }),
    L: (q, t, se) => ({ q, t, se }),                       // linha condicional
    SE: (se, passo) => ({ ...passo, se }),                 // passo condicional
    CAP: (ato, titulo, mes) => ({ t: 'cap', ato, titulo, mes }),
    ESC: (id, perg, ops) => ({ t: 'esc', id, perg, ops }),
    GO: (to) => ({ t: 'go', to }),
    IF: (se, to) => ({ t: 'go', to, se }),
    FN: (fn) => ({ t: 'fn', fn }),
    FIM: () => ({ t: 'calcfinal' }),
    FINAL: (id) => ({ t: 'final', id }),
    conf: (s, p) => s.v.confianca[p],
  };
  window.H = H;
  window.STORY = window.STORY || {};
  window.STORY_ORDEM = ['pro', 'c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12', 'c13', 'final'];

  const { P, L, SE, CAP, ESC, GO, FN, conf } = H;
  const ST = window.STORY;

  ST.inicio = [GO('pro_1')];

  /* =========================================================
     PRÓLOGO
     ========================================================= */
  ST.pro_1 = Object.assign([
    CAP('Prólogo', 'Primeiro dia', 'Março'),
    P('onibus', '', 'n: O ônibus amarelo para em frente ao portão. O sol mal passou da serra.', 'voz: Você desce por último. Mochila nova, mapa da escola dobrado no bolso.'),
    P('portao', '', 'ref: Quando a gente olha uma escola de longe, parece tudo organizado. Salas, horários, notas.', 'ref: Mas escola nenhuma é feita de parede. É feita de gente.'),
    P('portao', 'funcionaria:feliz', 'funcionaria: Primeiro ano? Boas-vindas! O mapa está aqui.', 'funcionaria: Boa sorte, viu? Vai precisar.'),
    P('portao', 'funcionaria:feliz', 'eu~: Só quero passar o ano sem chamar atenção.'),
    P('biblioteca', 'luca:preocupado lourdes:feliz@0.82', 'n: Na biblioteca, um garoto arruma livros devolvidos e fecha o casaco até o pescoço.', 'lourdes: Bom dia, Luca.', 'luca: Bom dia...'),
    P('lab', 'helena:serio marcos@0.8', 'marcos: Antes das sete de novo, Helena?', 'helena: Queria terminar antes da aula.', 'helena~: Ninguém vai me dar espaço se eu não chegar primeiro.'),
    P('patio', 'maya:feliz aluna:ironico@0.75', 'maya: Coletivo Pertencer! Reunião sexta, na biblioteca!', 'aluna: Maya, ninguém vai.', 'maya: Então eu convenço uma pessoa hoje. Amanhã ela convence outra.'),
    P('quadra', 'pedro:feliz vinicius:ironico@0.75', 'vinicius: Depois do treino a gente recepciona os calouros. Do nosso jeito.', 'n: Pedro ri sem responder. O sorriso some quando ele olha para os novatos.'),
    P('corredor', 'alex:serio', 'n: Alex fotografa um mural, um cartaz, a sombra de uma árvore no chão.', 'n: O celular vibra: "Posta alguma coisa hoje no Fora do Quadro." Ele guarda o aparelho.', 'sfx: BZZZ'),
    P('cantina', 'sofia:feliz aluna:feliz@0.75', 'n: Sofia procura mesa, vê uma aluna sozinha e senta com ela sem cerimônia.', 'sofia: Posso? Obrigada. Eu odeio comer em pé.'),
    P('estacionamento', 'rafael:ironico calouro:preocupado@0.78', 'rafael: Tá levando a escola inteira aí, parceiro?', 'n: A roda ri. O calouro sorri sem graça e fica parado depois que todos vão embora.', 'sfx: HA HA HA'),
    P('estacionamento', 'calouro:triste', 'ref: Tem gente que machuca sem perceber. Tem gente que percebe e continua.'),
    P('corredor', '', 'voz: O sinal toca. O corredor lota. Alguém esbarra na sua mochila e seus papéis voam pelo chão.', 'sfx: PLAFT!'),
    P('corredor', 'luca:surpreso@0.08 helena@0.22 pedro@0.36 sofia:feliz@0.5 maya:feliz@0.64 alex@0.78 rafael:ironico@0.92', 'n: Sete mãos aparecem quase ao mesmo tempo para ajudar.', 'rafael: Da próxima vez segura direito.'),
    P('corredor', 'pedro:serio@0.3 rafael:ironico@0.72', 'pedro: Ou a gente ajuda sem comentário, né?', 'rafael: Tá bom. Só falei.'),
    P('corredor', 'helena@0.3 maya:feliz@0.7', 'helena: Sua sala é o 1º A. Corredor errado.', 'maya: A gente também é do 1º A. Vem com a gente.'),
    P('corredor', '', 'n: Debaixo de um banco, ficou um panfleto que Maya deixou cair.', 'doc: "Toda mudança começa quando alguém decide não ficar em silêncio."'),
    GO('c01_1'),
  ], { cap: 'Prólogo · Março' });

  /* =========================================================
     ATO I — CAPÍTULO 1
     ========================================================= */
  ST.c01_1 = Object.assign([
    CAP('Ato I · Capítulo 1', 'Quem somos', 'Março, primeira semana'),
    P('sala', 'clara:feliz', 'clara: Bom dia, 1º A. Eu sou a Clara, de Sociologia.', 'clara: Vamos começar diferente. Cada um conversa cinco minutos com alguém que não conhece.'),
    P('sala', 'clara', 'clara: Depois vocês apresentam essa pessoa para a turma.', 'voz: Você olha em volta e vê os sete do corredor espalhados pela sala.'),
    ESC('1.1', 'Com quem você conversa primeiro?', [
      { txt: 'Luca, sozinho perto da janela, desenhando', ef: { 'confianca.luca': 1 }, go: 'c01_luca' },
      { txt: 'Maya, que já está acenando para você', ef: { 'confianca.maya': 1 }, go: 'c01_maya' },
      { txt: 'Alex, que fotografa a sala pela janela', ef: { 'confianca.alex': 1 }, go: 'c01_alex' },
      { txt: 'Helena, terminando um exercício antes da dinâmica', ef: { 'confianca.helena': 1 }, go: 'c01_helena' },
      { txt: 'Pedro, cercado de gente, mas olhando para você', ef: { 'confianca.pedro': 1 }, go: 'c01_pedro' },
      { txt: 'Sofia, que puxa uma cadeira para o seu lado', ef: { 'confianca.sofia': 1 }, go: 'c01_sofia' },
      { txt: 'Rafael, que pergunta "e aí, o pessoal do esbarrão?"', ef: { 'confianca.rafael': 1 }, go: 'c01_rafael' },
    ]),
  ], { cap: 'Capítulo 1 · Quem somos' });

  const cap1 = { cap: 'Capítulo 1 · Quem somos' };
  ST.c01_luca = Object.assign([
    P('sala', 'luca:preocupado', 'eu: O que você está desenhando?', 'luca: Nada. Um quebra-cabeça.'),
    P('sala', 'luca:triste', 'eu: Falta uma peça no meio.', 'luca: Falta. Pode me apresentar só como alguém que desenha. Só isso.'),
    GO('c01_2'),
  ], cap1);
  ST.c01_maya = Object.assign([
    P('sala', 'maya:feliz', 'maya: Você é a pessoa do esbarrão! Ótimo, pergunta qualquer coisa.', 'eu: Que reunião é essa dos panfletos?'),
    P('sala', 'maya:feliz', 'maya: Um coletivo. Pra gente falar do que ninguém fala aqui. Eu inventei o nome: Pertencer. Muito brega?', 'eu: Um pouco.', 'maya: Então combina comigo.'),
    GO('c01_2'),
  ], cap1);
  ST.c01_alex = Object.assign([
    P('sala', 'alex', 'eu: Você fotografa tudo.', 'alex: Fotografo o que ninguém olha. O mural descascando, a fila da cantina.'),
    P('sala', 'alex:preocupado', 'eu: E faz o quê com as fotos?', 'alex: ...Guardo.', 'eu~: Ele não está contando tudo.'),
    GO('c01_2'),
  ], cap1);
  ST.c01_helena = Object.assign([
    P('sala', 'helena:serio', 'helena: Pode perguntar, mas eu vou terminar essa conta.', 'eu: Você sempre faz duas coisas ao mesmo tempo?'),
    P('sala', 'helena', 'helena: Se eu fizer uma só, alguém diz que eu fiz pela metade.'),
    GO('c01_2'),
  ], cap1);
  ST.c01_pedro = Object.assign([
    P('sala', 'pedro:feliz', 'pedro: Valeu por não me chamar de capitão. Ainda nem sou titular.', 'eu: E o que você é, então?'),
    P('sala', 'pedro:preocupado', 'pedro: Sei lá. Alguém que se dá bem com todo mundo.', 'eu: Isso é bom?', 'pedro: Até o dia em que tem que escolher um lado.'),
    GO('c01_2'),
  ], cap1);
  ST.c01_sofia = Object.assign([
    P('sala', 'sofia:feliz', 'sofia: Eu pergunto primeiro, você tem cara de quem trava. Por que veio pra cá?', 'eu: Meus pais mudaram de cidade. E você?'),
    P('sala', 'sofia:feliz', 'sofia: Quero fazer Enfermagem. O técnico integrado dá base. Eu tenho um plano até os vinte e cinco.'),
    GO('c01_2'),
  ], cap1);
  ST.c01_rafael = Object.assign([
    P('sala', 'rafael:ironico', 'rafael: Pergunta o que quiser. Eu sou um livro aberto.', 'eu: O que seu pai faz?'),
    P('sala', 'rafael:serio', 'n: O sorriso dele dura meio segundo a menos.', 'rafael: Trabalha. Muito. Próxima pergunta.'),
    GO('c01_2'),
  ], cap1);

  ST.c01_2 = Object.assign([
    P('sala', '', 'voz: Cada um apresenta o seu par. Você começa.'),
    SE((s) => s.c['1.1'] === 'A', P('sala', 'luca:preocupado', 'eu: Esse é o Luca. Ele desenha. É só isso que ele quis que eu dissesse.', 'luca: Obrigado.')),
    SE((s) => s.c['1.1'] === 'B', P('sala', 'maya:feliz', 'eu: A Maya inventou um coletivo e escolheu o nome. Ela acha brega.', 'maya: Eu achava. Agora é oficial.')),
    SE((s) => s.c['1.1'] === 'C', P('sala', 'alex', 'eu: O Alex fotografa o que ninguém olha. Mural descascando, fila da cantina.', 'alex: ...Guardo.')),
    SE((s) => s.c['1.1'] === 'D', P('sala', 'helena:serio', 'eu: A Helena faz duas coisas ao mesmo tempo, para ninguém dizer que ela fez pela metade.', 'helena: Alguém ouviu.')),
    SE((s) => s.c['1.1'] === 'E', P('sala', 'pedro:preocupado', 'eu: O Pedro se dá bem com todo mundo. Até o dia em que tiver que escolher um lado.')),
    SE((s) => s.c['1.1'] === 'F', P('sala', 'sofia:feliz', 'eu: A Sofia tem um plano até os vinte e cinco: Enfermagem.', 'sofia: E você ainda não tem o seu. Vai ter.')),
    SE((s) => s.c['1.1'] === 'G', P('sala', 'rafael:ironico', 'eu: O Rafael é um livro aberto. Pelo menos foi o que ele disse.', 'rafael: Eu falei isso?')),
    // os outros pares: quem já foi apresentado pelo leitor fica de fora
    SE((s) => s.c['1.1'] !== 'B' && s.c['1.1'] !== 'F', P('sala', 'maya:feliz@0.3 sofia:feliz@0.7', 'maya: Ela tem um plano até os vinte e cinco. Eu não tenho plano nem pra sexta.')),
    SE((s) => s.c['1.1'] !== 'D' && s.c['1.1'] !== 'E', P('sala', 'pedro:feliz@0.3 helena@0.7', 'pedro: Ela fez o exercício enquanto conversava comigo. E acertou.')),
    SE((s) => s.c['1.1'] !== 'A' && s.c['1.1'] !== 'C', P('sala', 'alex@0.3 luca:surpreso@0.7', 'alex: Ele desenha melhor do que qualquer pessoa que eu conheço. E não quer que ninguém saiba.', 'n: Luca fica vermelho.', 'alex: ...Desculpa.')),
    SE((s) => s.c['1.1'] === 'G', P('sala', 'rafael:feliz', 'rafael: Essa pessoa me perguntou do meu pai. Ninguém pergunta do meu pai. Respeito.')),
    SE((s) => s.c['1.1'] !== 'G', P('sala', 'rafael:ironico clara:serio@0.8', 'rafael: Meu par é gente boa. Meio quieto, mas a gente dá um jeito nele.', 'n: Algumas risadas. Clara olha para Rafael por um tempo, sem dizer nada.')),
    P('sala', 'clara:preocupado', 'n: No fim da aula, Clara recolhe as folhas. Na de Luca há um quebra-cabeça desenhado, com uma peça vazia no meio.', 'clara~: Espero que eles achem essa peça antes que alguém desista de procurar.'),
    GO('c02_1'),
  ], cap1);

  /* =========================================================
     CAPÍTULO 2 — A primeira reunião
     ========================================================= */
  const cap2 = { cap: 'Capítulo 2 · A primeira reunião' };
  ST.c02_1 = Object.assign([
    CAP('Ato I · Capítulo 2', 'A primeira reunião', 'Março, segunda semana'),
    P('sala', 'maya:feliz', 'voz: No intervalo, Maya deixa um bilhete dobrado na sua carteira.', 'doc: "Sexta, depois da aula, na biblioteca. Algumas mudanças começam com poucas pessoas. Você vem?"'),
    SE((s) => conf(s, 'maya') >= 1, P('sala', 'maya:feliz', 'n: Embaixo, ela escreveu: "Você foi a primeira pessoa que eu chamei."')),
    P('corredor', 'rafael:serio', 'n: Do outro lado do corredor, Rafael vê Maya entregando os bilhetes.', 'rafael~: Grupinho novo. E ninguém me chamou.'),
    P('biblioteca', 'maya:feliz@0.15 helena@0.38 luca@0.6 alex@0.82', 'loc: Sexta-feira.', 'n: Dona Lourdes juntou duas mesas no fundo da biblioteca.', 'maya: Cinco! Com a Sofia chegando, seis! Eu apostei em três.', 'helena: Eu apostei em dois.'),
    P('biblioteca', 'maya:feliz alex:surpreso@0.75', 'maya: A ideia é fazer tudo isso esse semestre: mural, roda de conversa, rádio, festa junina inclusiva...', 'alex: Isso é coisa pra cinquenta pessoas.', 'maya: Por isso a gente começa hoje.'),
    P('biblioteca', 'rafael:ironico@0.75 maya:surpreso@0.25', 'rafael: Ouvi dizer que tem reunião secreta. É só pra convidado?', 'maya: ...É aberta. Senta.'),
    P('biblioteca', 'helena:serio@0.3 rafael:ironico@0.72', 'helena: Dá pra fazer um formulário anônimo pra relatar preconceito, com mapa de onde acontece. Eu cuido do sistema...', 'rafael: Sistema, mapa. Calma, Bill Gates. Ninguém vai preencher isso.'),
    P('biblioteca', 'helena:bravo@0.3 rafael:ironico@0.72', 'helena: Se você me deixar terminar...', 'rafael: Tô só falando. Menina de informática leva tudo pro pessoal.'),
    P('biblioteca', 'helena:triste@0.2 maya:preocupado@0.5 rafael:ironico@0.8', 'n: Silêncio pesado. Helena fecha o notebook pela metade.', 'voz: Todo mundo olha para você, que está no meio dos dois.'),
    ESC('1.2', 'O que você faz?', [
      { txt: 'Apoiar Helena: "Ela estava explicando. Deixa ela terminar."', ef: { 'confianca.helena': 2, 'confianca.rafael': -1, coesao: 1 }, go: 'c02_A' },
      { txt: 'Mediar: "A gente ouve a ideia inteira e depois cada um critica. Inclusive você, Rafael."', ef: { 'confianca.helena': 1, 'confianca.rafael': 1, 'confianca.maya': 1, coesao: 1 }, go: 'c02_B' },
      { txt: 'Ficar em silêncio e esperar alguém resolver', ef: { 'confianca.helena': -1, omissao: 1 }, go: 'c02_C' },
    ]),
  ], cap2);

  ST.c02_A = Object.assign([
    P('biblioteca', 'helena:surpreso@0.3 rafael:serio@0.72', 'eu: Ela estava explicando. Deixa ela terminar.', 'rafael: Beleza. Já vi que aqui tem time.'),
    P('biblioteca', 'helena:feliz', 'helena: Como eu dizia: o formulário é anônimo e o mapa mostra onde as coisas acontecem.', 'n: Rafael cruza os braços, mas fica até o fim.'),
    P('corredor', 'helena:feliz', 'helena: Valeu. Normalmente ninguém fala nada.'),
    GO('c02_pos'),
  ], cap2);
  ST.c02_B = Object.assign([
    P('biblioteca', 'rafael:surpreso@0.7 helena@0.3', 'eu: A gente ouve a ideia inteira e depois cada um critica. Inclusive você.', 'rafael: Eu? Criticar? Nunca. ...Tá bom, explica.'),
    P('biblioteca', 'rafael:serio@0.7 helena:surpreso@0.3', 'rafael: E se alguém usar o formulário pra zoar os outros?', 'helena: Moderação. Boa pergunta, inclusive.'),
    P('biblioteca', 'maya:feliz', 'n: Maya anota no caderno: "Regra 1: todo mundo termina de falar."'),
    GO('c02_pos'),
  ], cap2);
  ST.c02_C = Object.assign([
    P('biblioteca', 'helena:triste', 'helena: Esquece. Depois eu mando no grupo.', 'n: Ela não manda.'),
    P('biblioteca', 'rafael:feliz@0.3 maya:preocupado@0.75', 'n: Rafael passa o resto da reunião fazendo piada. A reunião acaba mais cedo.', 'ref: Às vezes o silêncio parece neutro. Para quem estava falando, nunca é.'),
    GO('c02_pos'),
  ], cap2);
  ST.c02_pos = Object.assign([
    P('biblioteca', 'maya luca@0.75', 'n: Antes de saírem, Maya escreve na primeira página do caderno: REGRAS DO COLETIVO PERTENCER. 1. Todo mundo termina de falar. 2. Ninguém conta a história de outra pessoa sem permissão. 3. Discordar não é atacar.'),
    P('biblioteca', 'luca:serio', 'luca: A regra 2 é a mais importante.', 'n: Ele não explica por quê.'),
    SE((s) => s.c['1.2'] === 'C', P('biblioteca', 'helena:serio', 'n: Embaixo da regra 1, Helena escreve com a própria letra: "Vale para quem está olhando também."')),
    GO('c03_1'),
  ], cap2);

  /* =========================================================
     CAPÍTULO 3 — O cartaz
     ========================================================= */
  const cap3 = { cap: 'Capítulo 3 · O cartaz' };
  ST.c03_1 = Object.assign([
    CAP('Ato I · Capítulo 3', 'O cartaz', 'Março, última semana'),
    P('patio', 'maya:feliz@0.3 luca:feliz@0.7', 'n: Maya e Luca passaram a noite fazendo um cartaz para o mural: mãos segurando peças de um quebra-cabeça.', 'doc: "Coletivo Pertencer. Aqui cabe todo mundo."'),
    P('mural_rasgado', 'maya:choro@0.3 luca:triste@0.7', 'n: De manhã, o cartaz está rasgado ao meio. Na metade que sobrou, alguém escreveu com caneta azul:', 'doc: "Aqui cabe todo mundo menos os normais."', 'sfx: RRRASGA!'),
    P('mural_rasgado', 'alex:surpreso@0.2 aluno:feliz@0.5 aluna:ironico@0.8', 'n: Uma roda se forma. Alguns riem. Alex fotografa o mural sem pensar.'),
    P('patio', 'rafael:surpreso@0.25 vinicius:ironico@0.55 bruno:feliz@0.8', 'n: Do outro lado do pátio, Rafael está com Vinícius, Bruno e Caio. Todo mundo olha para ele.', 'rafael: Que foi? Não fui eu.', 'n: Vinícius ri e vai embora.'),
    ESC('1.3', 'O que você propõe?', [
      { txt: 'Reconstruir o cartaz ali mesmo, chamando quem estiver passando para ajudar', ef: { coesao: 1, reputacao: 2, 'confianca.luca': 1 }, f: { cartaz_reconstruido: true }, go: 'c03_A' },
      { txt: 'Levar o cartaz para a coordenação e pedir providência', ef: { dialogo: 1, reputacao: -1 }, go: 'c03_B' },
      { txt: 'Descobrir quem rasgou antes de fazer qualquer coisa', ef: { 'confianca.alex': 1, 'confianca.rafael': -1 }, go: 'c03_C' },
    ]),
  ], cap3);

  ST.c03_A = Object.assign([
    P('patio', 'sofia:feliz@0.3 helena@0.7', 'voz: Você pega fita da mochila de Helena. Sofia traz canetinhas da cantina.', 'n: Dois alunos do segundo ano param. Depois cinco. Depois uma turma inteira saindo da Educação Física.'),
    P('mural_remendado', 'luca:feliz@0.3 alex:feliz@0.75', 'luca: Ficou mais bonito quebrado.', 'n: Alex fotografa. A foto vira o primeiro post do Fora do Quadro sobre a escola.', 'sfx: CLIQUE!'),
    GO('c03_pos'),
  ], cap3);
  ST.c03_B = Object.assign([
    P('coordenacao', 'beatriz:feliz', 'beatriz: Vou registrar. Vocês fizeram bem em vir até mim.', 'voz: Na tela dela, de relance, você vê uma planilha colorida. Ela minimiza a janela.'),
    P('coordenacao', 'beatriz', 'beatriz: Talvez seja melhor esperar antes de colar cartazes de novo. Para não provocar.'),
    P('corredor', 'maya:bravo', 'maya: Provocar quem?'),
    GO('c03_pos'),
  ], cap3);
  ST.c03_C = Object.assign([
    P('escada', 'alex:serio', 'alex: A caneta é azul, de ponta grossa. E a fita usada pra arrancar é diferente da nossa.', 'alex: Quem arrancou trouxe estilete e fita. Planejou.'),
    P('escada', 'alex:preocupado', 'eu: O Rafael estava lá.', 'alex: Estava com cara de quem não sabia de nada. Quem riu primeiro foi o Vinícius.', 'n: Ninguém tem prova.'),
    GO('c03_pos'),
  ], cap3);
  ST.c03_pos = Object.assign([
    P('estacionamento', 'vinicius:ironico@0.3 rafael:feliz@0.72', 'vinicius: Agora você anda com o pessoal da biblioteca?', 'rafael: Fui uma vez. É engraçado.'),
    P('estacionamento', 'vinicius:serio@0.3 rafael:preocupado@0.72', 'vinicius: Quer entrar no time, Rafael? Então escolhe direito com quem anda.', 'n: Rafael ri. Uma risada diferente da que ele usa no corredor.'),
    P('planilha', '', 'n: Naquela noite, na sala da coordenação, uma planilha chamada FAROL ganha uma linha nova.', 'n: "Cartaz coletivo, mural do pátio: retirado. Grupo em observação." A célula fica amarela.'),
    GO('c04_1'),
  ], cap3);
})();
