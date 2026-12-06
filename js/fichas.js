/* =========================================================
   fichas.js — fichas "Saiba mais" de cada capítulo
   Informação educativa, em linguagem simples. Não substitui
   orientação jurídica ou profissional.
   Chave = código do capítulo (c01, c02...), igual ao início do id da cena.
   ========================================================= */
(function () {
  'use strict';

  window.FICHAS = {
    pro: {
      titulo: 'Escola é feita de gente',
      itens: [
        'Uma escola não é só prédio, horário e nota. É um lugar onde convivem pessoas com histórias, corpos e jeitos diferentes de ser.',
        'Falar de gênero e diversidade na escola não é "ensinar a ser" de um jeito: é garantir que todo estudante possa aprender sem medo.',
      ],
      lei: 'Constituição Federal, art. 205: a educação é direito de todos e visa ao pleno desenvolvimento da pessoa.',
    },
    c01: {
      titulo: 'Sexo, gênero e identidade',
      itens: [
        'Sexo biológico é o que se atribui no nascimento a partir do corpo. Identidade de gênero é como a pessoa se reconhece: menina, menino, os dois, nenhum.',
        'Pessoa cisgênero se identifica com o gênero atribuído ao nascer. Pessoa transgênero, não. Orientação sexual é outra coisa: é por quem a pessoa sente atração.',
        'Ninguém precisa explicar quem é para merecer respeito. Quem decide quando e como contar é a própria pessoa.',
      ],
      lei: 'ECA (Lei 8.069/1990), art. 17: a criança e o adolescente têm direito ao respeito, que inclui a preservação da identidade e da autonomia.',
    },
    c02: {
      titulo: 'Escuta e participação',
      itens: [
        'Reuniões funcionam melhor com regras simples: todo mundo termina de falar, ninguém interrompe, quem critica também escuta.',
        'O grêmio estudantil é a entidade que representa os alunos. Estudantes podem se organizar para discutir a escola.',
      ],
      lei: 'Lei 7.398/1985: garante aos estudantes o direito de organizar entidades gerais, como o grêmio.',
    },
    c03: {
      titulo: 'Preconceito e intimidação',
      itens: [
        'Rasgar um cartaz ou escrever uma frase de ódio não é "brincadeira": é um jeito de dizer que algumas pessoas não pertencem.',
        'Intimidação sistemática (bullying) são atos repetidos de violência física ou psicológica, sem motivo evidente, que humilham ou excluem alguém.',
        'Quem presencia também importa: reagir, apoiar a vítima e avisar um adulto muda o rumo da situação.',
      ],
      lei: 'Lei 13.185/2015: institui o Programa de Combate à Intimidação Sistemática (bullying).',
    },
    c04: {
      titulo: 'Crédito e igualdade nas ciências',
      itens: [
        'Meninas e mulheres costumam ter o trabalho menos reconhecido em áreas como tecnologia e ciências, ainda que façam a mesma coisa que os colegas.',
        'Dar o crédito a quem fez é um ato de justiça. Desacreditar alguém por ser menina é discriminação de gênero.',
        'Decidir com a pessoa, e não por ela, é uma forma de apoio.',
      ],
      lei: 'Constituição Federal, art. 5º, I: homens e mulheres são iguais em direitos e obrigações.',
    },
    c05: {
      titulo: 'Exposição e cyberbullying',
      itens: [
        'Filmar e divulgar alguém sem permissão, para humilhar, é violência. O que sobe para a internet se espalha e pode ficar por anos.',
        'Compartilhar também é participar. Quem repassa o vídeo, mesmo "só por zoeira", aumenta o dano.',
        'Se algo assim acontecer: guarde os prints como prova, não compartilhe, peça a remoção à plataforma e procure um adulto de confiança.',
      ],
      lei: 'Constituição Federal, art. 5º, X: a imagem e a intimidade são invioláveis. Lei 14.811/2024: tipifica o bullying e o cyberbullying.',
    },
    c06: {
      titulo: 'Responsabilidade e reparação',
      itens: [
        'Pedir desculpas é importante, mas não resolve sozinho. Reparar o dano é o que mostra que a mudança é de verdade.',
        'Quem foi machucado tem o direito de dizer o que precisa para se sentir seguro, inclusive de dizer "não".',
        'Práticas restaurativas buscam ouvir todos os envolvidos e reparar o dano, em vez de apenas punir.',
      ],
      lei: 'ECA (Lei 8.069/1990), arts. 100 e 101: medidas de proteção que priorizam o melhor interesse do adolescente.',
    },
    c07: {
      titulo: 'Gravidez na adolescência e o direito de estudar',
      itens: [
        'Estudante gestante tem direito de continuar na escola. Engravidar não é motivo para expulsão, transferência forçada ou perda de matrícula.',
        'A lei garante o regime de exercícios domiciliares: a partir do oitavo mês de gestação e por três meses, a estudante pode fazer as atividades em casa e ser avaliada.',
        'Quem recebe uma confidência não decide por quem confiou. O segredo é de quem o contou.',
        'A gestante deve fazer o pré-natal na UBS (posto de saúde) mais próxima.',
      ],
      lei: 'Lei 6.202/1975: atribui à estudante em estado de gestação o regime de exercícios domiciliares.',
    },
    c08: {
      titulo: 'Seus dados são seus',
      itens: [
        'Listas que classificam estudantes por "motivo", "comportamento" ou "cor" sem o conhecimento deles violam a privacidade e podem estigmatizar.',
        'Dados de crianças e adolescentes só podem ser tratados no melhor interesse deles, de forma clara e com a ciência dos responsáveis.',
        'Vazar essa informação, mesmo por boa intenção, pode expor quem nunca quis ser visto.',
      ],
      lei: 'Lei 13.709/2018 (LGPD), art. 14: o tratamento de dados de crianças e adolescentes deve atender ao seu melhor interesse.',
    },
    c09: {
      titulo: 'Quem assiste também faz parte',
      itens: [
        'Em situações de intimidação, a maioria das pessoas está só olhando. Quem assiste e não age, sem querer, ajuda quem ataca a continuar.',
        'Agir não precisa ser enfrentar. Pode ser ficar ao lado de quem sofre, não rir, chamar um adulto, ou perguntar "você está bem?" depois.',
        'Quando uma pessoa reage, as outras ganham coragem para reagir também.',
      ],
      lei: 'ECA (Lei 8.069/1990), art. 70: é dever de todos prevenir a ameaça ou violação dos direitos da criança e do adolescente.',
    },
    c10: {
      titulo: 'Nome social e respeito',
      itens: [
        'Nome social é o nome pelo qual uma pessoa trans se identifica e quer ser chamada. Usar o nome errado de propósito (o "nome morto") é uma forma de violência.',
        'Estudantes da educação básica têm direito de ser chamados pelo nome social nos registros e atividades da escola, a partir de solicitação.',
        'Expor a identidade de alguém sem consentimento é grave. Contar quem é, e quando, é uma decisão da própria pessoa.',
      ],
      lei: 'Resolução CNE/CP nº 1/2018: nome social na educação básica. STF (ADI 4275, 2018): pessoas trans podem alterar nome e gênero no registro sem cirurgia.',
    },
    c11: {
      titulo: 'Participação e protagonismo jovem',
      itens: [
        'Adolescentes têm direito de opinar, de se organizar e de participar das decisões que afetam a escola.',
        'Denunciar uma injustiça é diferente de expor pessoas. Mostrar critérios e números ataca o problema sem apontar o dedo para quem já foi atingido.',
        'Arte, murais e relatos anônimos são formas de dar voz a quem teria medo de falar.',
      ],
      lei: 'ECA (Lei 8.069/1990), art. 53, IV: direito de organização e participação em entidades estudantis.',
    },
    c12: {
      titulo: 'Quando alguém é exposto',
      itens: [
        'Se um dado ou imagem sua for exposto sem permissão: guarde prints com data e hora, não apague as provas, peça a retirada da plataforma e conte para um adulto.',
        'A exposição pública causa sofrimento real. Procure apoio emocional, mesmo que pareça exagero.',
        'Denúncias podem ser feitas ao Disque 100 (gratuito, 24h, sigiloso) e à SaferNet Brasil.',
      ],
      lei: 'Constituição Federal, art. 5º, X: são invioláveis a intimidade, a vida privada, a honra e a imagem das pessoas.',
    },
    c13: {
      titulo: 'Gestão democrática da escola',
      itens: [
        'A escola pública deve ser gerida de forma democrática, com a participação de professores, funcionários, famílias e estudantes.',
        'O Conselho Escolar é um espaço de decisão coletivo. Estudantes e famílias podem pedir pauta e participar das reuniões.',
        'Mudança de verdade costuma vir de várias pequenas decisões feitas por muita gente, e não de um herói só.',
      ],
      lei: 'Lei 9.394/1996 (LDB), art. 14: gestão democrática do ensino público e participação da comunidade escolar em conselhos.',
    },
  };
})();
