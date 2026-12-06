/* story-5.js — os seis finais */
(function () {
  'use strict';
  const { P, PB, L, SE, CAP, GO, FINAL, conf } = window.H;
  const ST = window.STORY;
  const fim = { cap: 'Um ano depois' };
  const abertura = (titulo) => CAP('Um ano depois', titulo, 'O ano seguinte');

  /* ---------- EXCELENTE ---------- */
  ST.final_excelente = Object.assign([
    abertura('A escola que mudou'),
    P('portao', '', 'voz: O mesmo ônibus amarelo. Desta vez você desce primeiro.', 'n: No portão, uma faixa feita por calouros do coletivo: "Aqui cabe todo mundo", com o desenho de Luca impresso grande.'),
    P('mural_remendado', 'maya:feliz@0.3 calouro:feliz@0.72', L('n', 'O mural voltou: quadro do Conselho de Convivência, lista de direitos dos estudantes e o formulário anônimo que Helena programou no primeiro dia.', (s) => s.f.proposta !== 'coletivo'), L('n', 'O mural voltou: lista de direitos dos estudantes e o formulário anônimo que Helena programou no primeiro dia. A biblioteca é do coletivo, e ninguém precisa pedir licença.', (s) => s.f.proposta === 'coletivo'), 'maya: Quatro ações por semestre. Não vinte e três. E eu divido com dois calouros.'),
    P('lab', 'helena:feliz@0.3 joao:feliz@0.72', 'n: Helena vai para a mostra nacional de robótica. No pôster, a programação tem o nome dela.', 'joao: E a parte visual é minha. Eu aprendi a desenhar.'),
    P('escada', 'alex:feliz', 'n: Alex é o fotógrafo oficial da escola. O Fora do Quadro agora é assinado.', 'n: O primeiro post com nome é a foto da escada dos fundos.'),
    P('quadra', 'pedro:feliz', 'n: Pedro é capitão do time. Primeira regra escrita no vestiário:', 'pedro: Zoeira em que só um lado ri não é zoeira.'),
    P('cantina', 'sofia:feliz clara:feliz@0.8', 'n: Sofia voltou em maio. A filha fica na creche em frente à escola. A professora Clara é a madrinha.', 'sofia: Refiz o plano. Agora vai até os vinte e oito.'),
    P('biblioteca', 'luca:feliz lourdes:feliz@0.8', 'n: Luca coordena, com Dona Lourdes, um clube de quadrinhos.', L('n', 'Na parede do clube, o autorretrato dele: o menino diante do reflexo, os dois sorrindo.', (s) => s.f.luca_assumiu_publico)),
    SE((s) => s.f.rafael_mudou, P('corredor', 'rafael:serio@0.3 alex:serio@0.72', L('n', 'Rafael está no conselho de convivência, como representante "de quem já fez besteira e sabe como é".', (s) => s.f.proposta !== 'coletivo'), L('n', 'Rafael faz parte do coletivo, como alguém "que já fez besteira e sabe como é".', (s) => s.f.proposta === 'coletivo'), 'n: Quando alguém filma um calouro no corredor, ele e Alex aparecem juntos para pedir que apague.')),
    P('sala', 'beatriz:serio', 'n: Beatriz não voltou à coordenação. Pediu para dar aula de Português e foi a primeira a fazer a formação sobre gênero e diversidade.'),
    P('cantina', 'calouro:surpreso', 'voz: Na fila da cantina, um calouro deixa cair a bandeja. Antes que alguém ria, três pessoas se abaixam para ajudar. Uma delas é você.', 'calouro: Valeu. Eu não conheço ninguém aqui.', 'eu: Ainda.', 'sfx: CRASH!'),
    P('patio', '', 'ref: Ninguém mudou a escola sozinho. Ela mudou porque muita gente, em muitos dias diferentes, resolveu não olhar para o celular quando alguma coisa acontecia na frente delas.'),
    FINAL('excelente'),
  ], fim);

  /* ---------- POSITIVO ---------- */
  ST.final_positivo = Object.assign([
    abertura('Uma mudança possível'),
    P('patio', '', 'n: O Farol acabou. O mural voltou, menor.', L('n', 'O conselho de convivência existe, mas se reúne uma vez por bimestre. Metade dos professores não foi à formação.', (s) => s.f.proposta !== 'coletivo'), L('n', 'A biblioteca continua garantida para as reuniões de sexta. Mas quem se forma deixa um buraco difícil de preencher.', (s) => s.f.proposta === 'coletivo')),
    P('biblioteca', 'maya:preocupado@0.3 sofia:ironico@0.72', 'n: Maya ainda tenta fazer tudo sozinha em semana de prova.', 'sofia: Vai dormir, Maya.'),
    P('lab', 'helena:feliz', 'n: O professor Marcos agora monta as duplas por sorteio. Helena ainda chega antes das sete, mas porque gosta.'),
    P('corredor', 'alex', 'n: Alex publica com o próprio nome. Às vezes alguém ainda assobia a música no corredor. Menos.'),
    P('quadra', 'pedro:feliz', 'n: Pedro saiu do time. Diz que não aguentou o vestiário depois de tudo. Joga vôlei com o coletivo no intervalo.'),
    P('cantina', 'sofia:feliz', 'n: Sofia voltou em maio, com a filha. Atrasou uma matéria e vai fazer no contraturno.'),
    SE((s) => s.f.luca_assumiu_publico, P('biblioteca', 'luca:feliz calouro@0.8', 'n: Às vezes um calouro trans procura Luca para perguntar como é usar o nome social no Vale Verde. Ele responde com paciência.')),
    SE((s) => !s.f.luca_assumiu_publico, P('biblioteca', 'luca', 'n: Luca continua na biblioteca, desenhando. Conta o que quer, para quem quer.')),
    SE((s) => s.f.rafael_mudou, P('escada', 'alex:serio', 'n: Rafael pediu transferência de turma. Antes, deixou um bilhete para Alex: "Desculpa de novo. Sei que desculpa não apaga."', 'n: Alex guardou.')),
    SE((s) => !s.f.rafael_mudou, P('corredor', 'rafael:serio', 'n: Rafael continua no 2º A. Não faz mais piada com Alex. Também não fala com ninguém do coletivo.')),
    P('sala', 'clara:feliz calouro:feliz@0.8', 'loc: Primeira aula de Sociologia.', 'n: Clara escreve no quadro para a nova turma: "O que a escola não vê?"', 'calouro: Menos coisa do que antes?', 'clara: É um começo.'),
    FINAL('positivo'),
  ], fim);

  /* ---------- AGRIDOCE ---------- */
  ST.final_agridoce = Object.assign([
    abertura('Algumas coisas ficam'),
    P('biblioteca', 'maya:serio@0.3 helena@0.72', 'n: A biblioteca continua aberta às sextas. As cadeiras são as mesmas, mas em toda reunião tem uma vazia.'),
    SE((s) => !s.f.sofia_permanece, P('quarto', 'sofia:triste', 'n: É a cadeira de Sofia. Ela estuda no noturno de outra escola e manda áudio no grupo toda sexta, com a filha chorando ao fundo.', 'sofia: Comecem sem mim, mas não terminem sem mim.')),
    SE((s) => !s.f.sofia_permanece, PB('telao', 'DIREITOS DA ESTUDANTE GESTANTE', 'sofia:serio', 'n: Em dezembro, Sofia volta ao festival como convidada para falar sobre o direito das estudantes gestantes.', 'n: A plateia é maior que a do ano anterior.')),
    SE((s) => s.f.luca_exposto, P('biblioteca', 'luca:triste alex@0.8', 'n: Luca continua indo às reuniões, mas pediu para não aparecer em fotos. Trocou o turno da biblioteca para o fim da tarde.', 'n: Alex desenha com ele às vezes, em silêncio.')),
    SE((s) => s.f.luca_exposto, P('biblioteca', 'luca:serio', 'luca: É o quebra-cabeça de março. A peça do meio eu pintei de preto.', 'luca: Ainda não sei o que vai ali. Mas é meu espaço.')),
    SE((s) => s.v.dialogo < 4, P('coordenacao', 'henrique:serio', L('n', 'O conselho de convivência foi aprovado no papel e nunca se reuniu. O coletivo segue sozinho, como no começo, só que com mais gente.', (s) => s.f.proposta !== 'coletivo'), L('n', 'A direção nunca respondeu ao coletivo. A biblioteca está garantida, mas o coletivo segue sozinho, como no começo, só que com mais gente.', (s) => s.f.proposta === 'coletivo'))),
    P('biblioteca', 'maya:serio', 'maya: Foi o pior ano da minha vida. E o mais importante.', 'n: Ela aprendeu a delegar porque não teve escolha.'),
    P('auditorio', 'helena:feliz', 'n: Helena ganhou a mostra regional. No discurso, agradeceu "às meninas que levantaram a mão na reunião de abril".'),
    P('quadra', 'pedro:feliz@0.3 alex:feliz@0.72', 'n: Pedro e Alex viraram amigos. Pedro aprendeu a coreografia de maio, só para provar que não tem nada de engraçado nela.', 'alex: Você dança muito mal.'),
    SE((s) => s.f.rafael_mudou, P('biblioteca', 'rafael:serio@0.3 luca@0.72', 'n: Rafael cumpriu a suspensão e voltou quieto. Às vezes ajuda Luca a carregar caixas na biblioteca. Nenhum dos dois comenta.')),
    P('patio', '', 'ref: Nem toda coisa boa chega a tempo para todo mundo. Algumas pessoas mudaram a escola e não ficaram para ver.'),
    FINAL('agridoce'),
  ], fim);

  /* ---------- INTERMEDIÁRIO ---------- */
  ST.final_intermediario = Object.assign([
    abertura('Nada voltou a ser como antes'),
    P('biblioteca', 'maya:preocupado@0.3 helena@0.72', 'n: O coletivo continua com cinco pessoas fixas. Às vezes a reunião de sexta não acontece: prova, treino, cansaço.', 'n: O Farol acabou, mas ninguém sabe dizer o que veio no lugar.'),
    P('biblioteca', 'maya:triste@0.3 helena:serio@0.72', 'maya: Acho que a gente devia encerrar.', 'helena: Mais um mês.', 'n: Ela já disse isso duas vezes.'),
    P('escada', 'alex', 'n: Alex voltou a postar sem assinar.'),
    P('corredor', 'pedro', 'n: Pedro fala com o coletivo no corredor, mas não vai às reuniões.'),
    SE((s) => s.f.sofia_permanece, P('sala', 'sofia:preocupado', 'n: Sofia voltou em maio e está atrasada em três matérias. Diz que vai dar conta.', 'n: Ninguém duvida. Mas ninguém do coletivo perguntou como ajudar.')),
    SE((s) => !s.f.sofia_permanece, P('quarto', 'sofia', 'n: Sofia mudou de escola. O grupo manda mensagem no aniversário dela.')),
    P('biblioteca', 'luca:serio', 'n: Luca continua na biblioteca, desenhando.', L('n', 'No corredor, usa fones de ouvido o tempo todo.', (s) => s.f.luca_exposto)),
    SE((s) => !s.f.rafael_mudou, P('quadra', 'rafael:ironico calouro:triste@0.8', 'n: Rafael entrou no time no lugar de Vinícius. Na primeira semana, faz uma piada com um calouro no vestiário.', 'voz: Pedro estava lá e não falou nada. Você estava passando e também não.')),
    P('corredor', 'calouro:surpreso', 'n: O sinal toca. Um calouro deixa os papéis caírem. Algumas pessoas desviam. Algumas ajudam.'),
    P('patio', '', 'ref: A escola não era mais a mesma. Só ainda não era a escola que a gente tinha imaginado.'),
    FINAL('intermediario'),
  ], fim);

  /* ---------- NEGATIVO ---------- */
  ST.final_negativo = Object.assign([
    abertura('O preço do silêncio'),
    P('biblioteca', 'lourdes:triste', 'n: Dona Lourdes junta as duas mesas do fundo, como fez o ano inteiro. Ninguém aparece. Às cinco, ela separa as mesas de novo.'),
    P('quarto', 'maya:choro', 'n: O coletivo acabou em janeiro, por mensagem. Maya escreveu: "Acho que eu tentei carregar todo mundo e derrubei."', 'n: Ninguém respondeu antes de ela sair do grupo.'),
    P('coordenacao', 'henrique:serio', 'n: O Farol foi encerrado. A nova coordenação criou um "acompanhamento de casos sensíveis". Ninguém sabe o que tem dentro.'),
    P('onibus', 'helena:triste', 'n: Helena pediu transferência para o curso de Eletrônica, em outra cidade.'),
    P('escada', 'alex:triste', 'n: Alex apagou o Fora do Quadro.'),
    P('quadra', 'pedro:feliz@0.3 rafael:feliz@0.72', 'n: Pedro é titular. Na foto do campeão, sorri ao lado de Rafael.'),
    SE((s) => !s.f.sofia_permanece, P('quarto', 'sofia:triste', 'n: Sofia mudou de escola em fevereiro. Ninguém do 1º A foi à despedida.')),
    SE((s) => s.f.sofia_permanece, P('cantina', 'sofia:triste', 'n: Sofia voltou em maio. Senta sozinha na cantina, como a menina que ela acompanhou no primeiro dia de aula.')),
    P('biblioteca', 'luca:triste', 'n: Luca usa o casaco fechado até o pescoço, mesmo no calor.'),
    P('biblioteca', 'luca:neutro', 'voz: Você passa em frente à biblioteca. No vidro, seu reflexo. Atrás dele, Luca arrumando livros.', 'n: Um aceno discreto de cada lado, como no primeiro dia.'),
    P('biblioteca', 'luca', 'n: Luca ainda desenha. O quebra-cabeça de março tem agora uma peça nova no meio, que ele não mostra a ninguém. A escolha de mostrar ou não continua sendo dele.'),
    P('vazio', '', 'ref: Ninguém fez nada de muito errado. Esse era o problema. Quase ninguém fez nada.'),
    FINAL('negativo'),
  ], fim);

  /* ---------- MUITO NEGATIVO ---------- */
  ST.final_muito_negativo = Object.assign([
    abertura('Quando tudo desmorona'),
    P('celular', '', 'n: O vídeo da tela do festival circulou por semanas. As famílias se dividiram em dois grupos de mensagens.', 'n: Num deles, pais pediam "que a escola volte a ser lugar de estudar".'),
    P('coordenacao', 'henrique:serio', 'n: O Conselho encerrou o Farol, mas proibiu "grupos estudantis temáticos" sem autorização da direção.', 'n: O coletivo não pediu autorização.'),
    P('onibus', 'luca:triste', 'n: Luca pediu transferência em dezembro. A escola nova fica a quarenta minutos de ônibus.', 'n: Na biblioteca, deixou um desenho para Dona Lourdes: o quebra-cabeça de março, sem nenhuma peça.'),
    SE((s) => conf(s, 'luca') >= 1, P('onibus', 'luca:serio', 'luca: Não foi culpa sua. Mas eu queria que alguém tivesse corrido.', 'luca: Na escola nova eu sou só o Luca. Ainda.')),
    SE((s) => conf(s, 'luca') < 1, P('onibus', 'luca:serio', 'n: Na escola nova, Luca recomeçou com o nome que escolheu e o caderno de sempre. O que contar, e para quem, agora é só dele.')),
    P('quarto', 'maya:triste', 'n: Maya se afastou de todo mundo. No fim do ano, escreveu no blog de Alex:', 'maya: Eu achei que coragem era fazer tudo. Era pedir ajuda antes.'),
    SE((s) => s.f.sofia_permanece, P('sala', 'sofia:serio', 'n: Sofia voltou em maio e ouviu de um professor: "Pelo menos você não desistiu."', 'n: Ela não soube se aquilo era elogio.')),
    SE((s) => !s.f.sofia_permanece, P('quarto', 'sofia:triste', 'n: Sofia está no noturno de outra cidade, perto da avó.')),
    P('escada', 'alex:triste', 'n: Alex parou de fotografar a escola.'),
    P('estacionamento', 'vinicius:ironico', 'n: Vinícius se formou com o processo arquivado por "falta de provas conclusivas".'),
    SE((s) => !s.f.rafael_mudou, P('estacionamento', 'rafael:ironico', 'n: Rafael ficou com o lugar dele no time e no estacionamento.')),
    P('corredor', '', 'voz: No primeiro dia do 2º ano, você abre o armário. Dentro, alguém deixou um panfleto velho e amassado:', 'doc: "Toda mudança começa quando alguém decide não ficar em silêncio."', 'sfx: CREC'),
    P('vazio', '', 'ref: A história poderia ter sido outra. Ainda pode: este jogo recomeça.', 'ref: As escolas de verdade não recomeçam. Mas o próximo ano letivo ainda não começou.'),
    FINAL('muito_negativo'),
  ], fim);
})();
