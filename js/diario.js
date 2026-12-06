/* =========================================================
   diario.js — "Diário de quem chegou"
   Uma página de diário entre os capítulos. O texto muda conforme
   as escolhas já feitas (S.c), as flags (S.f) e as variáveis (S.v).
   A voz é neutra quanto a gênero, para servir a qualquer leitor.
   ========================================================= */
(function () {
  'use strict';

  /* Ao entrar em uma destas cenas, o motor mostra antes o diário indicado. */
  const ANTES = {
    c01_1: 'pro', c02_1: 'c01', c03_1: 'c02', c04_1: 'c03', c05_1: 'c04', c06_1: 'c05', c07_1: 'c06',
    c08_1: 'c07', c09_1: 'c08', c10_1: 'c09', c11_1: 'c10', c12_1: 'c11', c13_1: 'c12',
  };

  const pick = (S, id, mapa, padrao) => mapa[S.c[id]] || padrao || '';
  const PRIMEIRO = { A: 'o Luca', B: 'a Maya', C: 'o Alex', D: 'a Helena', E: 'o Pedro', F: 'a Sofia', G: 'o Rafael' };
  const PRIMEIRO_FRASE = {
    A: 'Ele parece guardar muita coisa. Quero entender sem forçar nada.',
    B: 'Ela já saiu me chamando para o coletivo. A energia dela contagia.',
    C: 'Ele vê coisas que os outros deixam passar. Fala pouco e olha muito.',
    D: 'Ela está sempre um passo à frente, como quem precisa provar o dobro.',
    E: 'Todo mundo gosta dele, mas ele olhou para mim como quem queria ser notado de verdade.',
    F: 'Ela puxou a cadeira sem cerimônia. Fiquei com a sensação de que ela já me esperava.',
    G: 'Ele brinca com tudo. Ainda não sei o que tem por trás da piada.',
  };

  const EN = {
    pro: {
      titulo: 'Primeiro dia', quando: 'Março',
      linhas: () => [
        'Cheguei querendo passar o ano sem chamar atenção. Não deu certo: sete mãos apareceram ao mesmo tempo para ajudar com os meus papéis.',
        'Reparei que escola nenhuma é só parede. É feita de gente, e cada pessoa daqui parece carregar alguma coisa que não mostra.',
      ],
    },
    c01: {
      titulo: 'Quem somos', quando: 'Março, primeira semana',
      linhas: (S) => [
        `Na dinâmica, falei primeiro com ${pick(S, '1.1', PRIMEIRO, 'um colega')}. ${pick(S, '1.1', PRIMEIRO_FRASE)}`,
        'Eu ainda não sabia, mas a primeira pessoa que a gente procura diz muito sobre quem vai procurar quando as coisas ficarem difíceis.',
      ],
    },
    c02: {
      titulo: 'A primeira reunião', quando: 'Março, segunda semana',
      linhas: (S) => [
        pick(S, '1.2', {
          A: 'Defendi que a Helena terminasse de falar. O Rafael não gostou, e eu aprendi que escolher um lado tem preço.',
          B: 'Tentei mediar: ouvir a ideia inteira e só depois criticar, inclusive o Rafael. Ninguém saiu totalmente satisfeito, mas todo mundo ficou na sala.',
          C: 'Fiquei em silêncio esperando alguém resolver. Percebi que o silêncio não é neutro: para quem estava falando, ele pesa.',
        }),
        S.v.omissao >= 1 ? `Anotei no fim da página: até agora fiquei em silêncio ${S.v.omissao} ${S.v.omissao === 1 ? 'vez' : 'vezes'} diante de algo que me incomodou.` : 'Anotei a regra 1 do coletivo: todo mundo termina de falar.',
      ],
    },
    c03: {
      titulo: 'O cartaz', quando: 'Março, última semana',
      linhas: (S) => [
        pick(S, '1.3', {
          A: 'Reconstruímos o cartaz ali mesmo, chamando quem passava. De repente tinha muita gente em volta de uma coisa que alguém quis destruir.',
          B: 'Levei o cartaz à coordenação e pedi providência. Fiquei pensando se pedir ajuda a quem manda resolve ou só empurra o problema.',
          C: 'Quis descobrir primeiro quem rasgou o cartaz. Descobrir não conserta nada, mas pelo menos sei com quem estou lidando.',
        }),
        'Alguém escreveu "menos os normais" no cartaz. Ainda estou pensando em quem, para essa pessoa, é o "normal".',
      ],
    },
    c04: {
      titulo: 'A parte visual', quando: 'Abril',
      linhas: (S) => [
        pick(S, '2.1', {
          A: 'Falei na hora que quem escreveu o código foi a Helena. Foi desconfortável, mas calar seria deixar o crédito ir para o lugar errado.',
          B: 'Esperei a aula acabar e perguntei à Helena o que ela queria fazer. Decidir com ela, e não por ela, parece mais justo.',
          C: 'Não interferi. Repeti para mim que era assunto da dupla. A Helena não olhou para mim depois.',
        }),
        S.v.confianca.helena >= 1 ? 'Acho que a Helena começou a confiar em mim. Dá para perceber pelo jeito como ela olha.' : 'A Helena continua com um pé atrás. Confiança não se pede: se constrói.',
      ],
    },
    c05: {
      titulo: 'Fora do quadro', quando: 'Maio e junho',
      linhas: (S) => [
        pick(S, '2.2', {
          A: 'Respondi no grupo que o vídeo foi filmado sem o Alex saber, que era para apagar e parar de compartilhar. Depois fui procurar o Alex.',
          B: 'Não compartilhei nem comentei. Repeti para mim que não entrei na briga, mas o Alex faltou dois dias e eu não perguntei por quê.',
          C: 'Procurei o Alex antes de qualquer outra coisa para perguntar o que ele queria. Ninguém decide pelo outro o que ele precisa.',
        }),
        'Trezentas visualizações em uma hora. Fico pensando em quantas pessoas viram aquilo e quantas fizeram alguma coisa.',
      ],
    },
    c06: {
      titulo: 'Quem filmou', quando: 'Junho',
      linhas: (S) => [
        pick(S, '2.3', {
          A: 'Disse ao Rafael que podia ficar, com condições: pedir desculpa ao Alex e contar tudo o que sabe do perfil. Ainda não sei se isso é justiça ou só outra chance.',
          B: 'Disse ao Rafael que não: primeiro ele mostra que mudou. Desculpa dói mais quando vem sem ação.',
          C: 'Deixei a decisão com o Alex, na frente de todos. Quem foi machucado tem o direito de dizer o que precisa.',
        }),
        'Pensei na regra 1: todo mundo termina de falar. Às vezes terminar de falar é só o começo de ouvir.',
      ],
    },
    c07: {
      titulo: 'O que Sofia não contou', quando: 'Agosto',
      linhas: (S) => [
        pick(S, '3.1', {
          A: 'Guardei o segredo da Sofia. A Maya ficou chateada, mas a história é da Sofia, e só ela conta.',
          B: 'Pedi um dia e perguntei à Sofia se queria contar à Maya, comigo junto. Contar com cuidado é diferente de contar por ela.',
          C: 'Contei para a Maya porque achei que ela ajudaria. A Sofia percebeu de onde veio a informação, e tem razão de estar magoada.',
        }),
        S.v.confianca.sofia >= 2 ? 'A Sofia sentou do meu lado de novo. Acho que é a forma dela de dizer que ainda confia.' : 'Fica a promessa: segredo dos outros não é meu para decidir.',
      ],
    },
    c08: {
      titulo: 'A planilha', quando: 'Setembro, primeira quinzena',
      linhas: (S) => [
        pick(S, '3.2', {
          A: 'Levamos a planilha ao diretor, com a professora Clara, por escrito. É lento, mas é dentro das regras.',
          B: 'Procurei a Camila para entender como o Farol começou antes de fazer qualquer movimento.',
          C: 'Publiquei os prints no perfil do coletivo. Foi rápido e barulhento, e fiquei pensando em quem apareceu nas imagens sem ter escolhido.',
        }),
        'Uma linha para cada estudante, com nome, turma e cor. Ninguém perguntou o que a gente achava de ser uma linha.',
      ],
    },
    c09: {
      titulo: 'Lados', quando: 'Setembro, segunda quinzena',
      linhas: (S) => [
        pick(S, '3.3', {
          A: 'Chamei o Pedro no intervalo: "Você não precisa resolver tudo. Só não precisa rir."',
          B: 'Desci até a beira da quadra e fiquei ao lado do Alex até o coro parar. Quando uma pessoa desce, outras descem junto.',
          C: 'Deixei o Pedro resolver sozinho. O time é dele, eu disse. Mas fiquei na arquibancada, assistindo.',
        }),
        S.v.omissao >= 2 ? 'Já são ' + S.v.omissao + ' vezes em que escolhi não me meter. Não sei mais se isso é prudência ou costume.' : 'Algumas coisas só mudam quando alguém é o primeiro a ficar de pé.',
      ],
    },
    c10: {
      titulo: 'Em risco de quê', quando: 'Outubro',
      linhas: (S) => [
        pick(S, '4.1', {
          A: 'Fui com a Sofia, a Helena e a professora Clara a uma nova reunião, levando a lei que garante o regime domiciliar. Sofia ficar na escola era o que ela queria.',
          B: 'Propus uma roda de conversa sobre os direitos das estudantes gestantes, sem citar a Sofia. Falar do assunto sem expor a pessoa é um jeito de cuidar.',
          C: 'Não me meti. Disse que era decisão da família. Hoje eu não tenho certeza de que fiz o certo.',
        }),
        pick(S, '4.2', {
          A: 'Com o Luca, perguntei o que ele queria e fiz só o que ele decidiu. Proteger também é deixar a pessoa conduzir.',
          B: 'Levei o print à coordenação para proteger o Luca, mesmo sem ele pedir. Proteger não é decidir por ele, e eu só entendi isso depois.',
          C: 'Fui atrás do Vinícius por conta própria. Raiva parece coragem, mas não protege ninguém.',
        }, 'Não sei o que o Luca está passando agora, e talvez ele nem queira contar.'),
      ],
    },
    c11: {
      titulo: 'O festival', quando: 'Novembro',
      linhas: (S) => [
        pick(S, '4.3', {
          A: 'Propusemos a denúncia no palco: os critérios e os números do Farol, sem nenhum nome. Apontar o sistema, e não as pessoas.',
          B: 'Preferi o mural de relatos: frases que as pessoas já ouviram na escola, anônimas. Deu para ver o tamanho da coisa em um painel só.',
          C: 'Não participei do festival. O risco parecia grande demais, e agora convivo com isso.',
        }),
        S.v.coesao >= 6 ? 'O grupo está mais unido do que em março. Dá medo, mas também dá vontade de ficar.' : 'O grupo está cansado, e eu também. Falta alguém dizer em voz alta o que a gente sente.',
      ],
    },
    c12: {
      titulo: 'O telão', quando: 'Novembro, mesma noite',
      linhas: (S) => [
        pick(S, '5.1', {
          A: 'Corri para a cabine e cortei a projeção. A tela escureceu, mas o que já tinha sido visto não volta atrás.',
          B: 'Subi ao palco com o coletivo e cobrimos a tela com o corpo. Fiquei pensando que proteger alguém às vezes é só estar na frente.',
          C: 'Fiquei sem reação. Não deu tempo, repeti para mim. A frase não me convenceu.',
        }),
        pick(S, '5.2', {
          A: 'Disse ao Rafael que ele podia escolher agora. Ele escolheu, e eu não sei dizer o que vi no rosto dele.',
          B: 'Mandei o Rafael sair da frente. Ele saiu, mas não foi bonito.',
          C: 'Não disse nada ao Rafael e fui buscar o diretor. Às vezes a decisão certa é chamar quem pode ajudar.',
        }, 'Naquela noite não tive tempo de conversar com o Rafael.'),
      ],
    },
  };

  window.DIARIO = { ANTES, EN };
})();
