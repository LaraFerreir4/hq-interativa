# O Ano em que Aprendemos a Ver

HQ interativa sobre gênero, diversidade e participação estudantil. O leitor é um(a) estudante que chega a uma escola nova e, ao longo de um ano letivo, faz 15 escolhas que mudam a história e levam a seis finais diferentes.

Site no ar: https://laraferreir4.github.io/hq-interativa/

O projeto é um site estático (HTML, CSS e JavaScript puro). Não tem build, framework nem dependências. Todas as ilustrações são geradas em SVG pelo próprio código, no estilo de HQ de linha limpa: cenários em perspectiva, luz entrando pelas janelas, sombras projetadas e perspectiva atmosférica. Os personagens têm contorno grosso e sombra lisa. Há closes automáticos, linhas de ação e onomatopeias.

No computador, a história aparece em páginas de 2 ou 3 quadros com diagramação variada; cada clique revela o próximo quadro. Em celulares e tablets em pé (até 820px de largura), os quadros ficam empilhados, no estilo webtoon, e os balões ficam acima do desenho.

## O que a HQ tem além da história

- **Tipos de texto com visual próprio:** narrador (quadro amarelo), local e tempo (etiqueta azul-marinho), voz em 2ª pessoa (azul-claro tracejado), documentos como bilhetes, posts e cartazes (papel pautado) e reflexão do narrador (faixa magenta).
- **Diário entre os capítulos** (`js/diario.js`): uma página com 2 linhas escritas na voz do protagonista, que mudam conforme as escolhas feitas.
- **Fichas "Saiba mais"** (`js/fichas.js`): em cada cartão de capítulo, um resumo educativo do tema com a base legal.
- **Conhecer os personagens**, na capa: duas abas (os sete do 1º A e a escola), sem spoilers.
- **Apoio e contatos:** telefones e serviços de ajuda (CVV 188, Disque 100, Ligue 180 etc.), acessível na capa, na barra, no final e nas fichas.
- **Ajustes de leitura:** tamanho do texto (4 níveis) e alto contraste. A escolha fica salva no navegador.
- **Medidor de relações**, na tela de final: confiança de cada personagem e união do coletivo.
- **Aviso de conteúdo e indicação etária (14 anos)** na capa. A HQ trata de transfobia, exposição online e gravidez na adolescência.
- **Prévia de link** (imagem e título) para WhatsApp, Instagram e outras redes.

## Estrutura

```
index.html          página única: capa, leitor, galeria de finais e janelas (personagens, apoio, ajustes, ficha)
css/style.css       estilos (HQ, balões, responsivo, alto contraste, navegadores antigos)
js/regras.js        regras do jogo (variáveis, limites, efeitos e cálculo do final), sem interface
js/cenarios.js      cenários detalhados em SVG
js/art.js           personagens em SVG e montagem dos quadros
js/story-1.js       utilitários de autoria + Prólogo e Ato I (caps. 1-3)
js/story-2.js       Ato II (caps. 4-6)
js/story-3.js       Ato III (caps. 7-9)
js/story-4.js       Atos IV e V (caps. 10-13)
js/story-5.js       os seis finais
js/diario.js        páginas de diário entre os capítulos
js/fichas.js        fichas "Saiba mais" por capítulo
js/engine.js        motor: navegação, escolhas, salvamento, telas e janelas
assets/icone.svg    ícone da aba
assets/og-capa.png  imagem de prévia de link (1200x630)
assets/fontes/      fontes Bangers e Comic Neue (licença OFL), hospedadas no projeto
tools/validar.js    validador do roteiro (Node.js)
```

## Como testar no computador

Abra o `index.html` direto no navegador (duplo clique). Funciona sem servidor e sem internet.

Para ver as variáveis mudando enquanto lê, abra com `?debug=1` no fim do endereço, por exemplo `index.html?debug=1`. Aparece um painel no canto inferior direito com confiança, coesão, diálogo, omissão, flags e escolhas.

## Como publicar

### GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `hq-interativa`) e envie todos os arquivos desta pasta para a raiz.
2. Em **Settings > Pages**, em *Source*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
3. Em um ou dois minutos o site fica em `https://SEU-USUARIO.github.io/hq-interativa/` (o usuário vai em minúsculas na URL).
4. Troque o endereço nas tags `canonical`, `og:url`, `og:image` e `twitter:image` do `index.html` pelo seu. Se estiverem erradas, a prévia de link não aparece.

### Netlify ou servidor da faculdade

Arraste a pasta inteira para o Netlify (**Add new site > Deploy manually**), ou copie todos os arquivos, mantendo as pastas, para o diretório público de qualquer hospedagem estática. Não precisa de PHP, banco de dados nem configuração.

## Navegadores

Testado no Edge. O código usa só recursos de navegadores recentes e tem alternativas para o Safari 14 e 15:

- sem `<dialog>` (Safari anterior a 15.4), as janelas viram caixas modais por CSS;
- sem `aspect-ratio` (Safari anterior a 15), a altura dos quadros vem de um espaçador;
- sem `inset` nem `:focus-visible`, há propriedades equivalentes.

As fontes ficam em `assets/fontes/`, então nada é baixado de servidores externos.

## Como funciona o sistema de escolhas

As regras estão em `js/regras.js` e são usadas pelo motor e pelo validador.

| Variável | Faixa | Início |
| --- | --- | --- |
| confiança com cada um dos 7 personagens | -2 a +3 | 0 |
| coesão do coletivo | 0 a 10 | 3 |
| reputação do coletivo | 0 a 10 | 3 |
| diálogo com a direção | 0 a 10 | 2 |
| omissão (vezes que você ficou em silêncio) | contador | 0 |

Flags principais: `cartaz_reconstruido`, `helena_no_projeto`, `alex_apoiado`, `rafael_no_coletivo`, `maya_sabe_gravidez`, `camila_aliada`, `farol_vazado`, `pedro_do_lado`, `sofia_permanece`, `luca_exposto`, `luca_assumiu_publico`, `rafael_mudou` e `proposta` (`conselho`, `coletivo` ou `ambos`, vinda da última escolha). As flags que começam com `_` são internas do motor (`_gravida_visivel`, `_coesao_antes`, `_luca_telao`, `_dia_...`).

O jogador só decide pelo protagonista. As decisões dos outros personagens (se Alex denuncia, se Rafael confessa, se Luca fala publicamente da própria identidade) são calculadas a partir da confiança e das flags.

**Quando o Luca é exposto (`luca_exposto`):** se o leitor publica os prints do Farol (escolha 3.2, opção C), ou, no festival, se não reage (5.1, opção C) ou sobe ao palco com um grupo pouco unido (5.1, opção B). Cortar a projeção (5.1, opção A) a interrompe antes da linha dele.

Os finais são verificados nesta ordem (vale o primeiro que bater):

1. **Muito negativo**: Luca exposto e coesão ≤ 3
2. **Excelente**: coesão ≥ 8, diálogo ≥ 6, nenhuma confiança ≤ -1, Luca não exposto e Sofia na escola
3. **Positivo**: coesão ≥ 6, diálogo ≥ 4, Luca não exposto e Sofia na escola
4. **Agridoce**: coesão ≥ 6
5. **Intermediário**: coesão 4 ou 5
6. **Negativo**: os demais casos

Se a omissão chegar a 6, a coesão perde 1 ponto antes do cálculo.

Em 30 mil leituras aleatórias, a proporção é de cerca de 50% agridoce, 22% positivo, 16% intermediário, 6% excelente, 5% muito negativo e 1% negativo. O negativo é raro por desenho: exige coesão baixa sem expor o Luca. Um caminho que chega nele: `1.1B 1.2C 1.3B 2.1A 2.2B 2.3A 3.1C 3.2B 3.3A 4.1A 4.2B 4.3C 5.1A 5.2A 5.3A`.

## Como editar a história

Cada cena é uma lista de passos. Um quadro se escreve assim:

```js
P('biblioteca', 'luca:triste maya:feliz@0.7',
  'luca: Fala do Luca.',
  'n: Narração: o que acontece.',
  'loc: Fim de maio.',
  'voz: Você olha em volta. (2ª pessoa: o que o leitor vê e sente.)',
  'doc: "Texto de bilhete, mensagem, post ou cartaz."',
  'ref: Reflexão do narrador.',
  'eu: Fala do protagonista.',
  'maya~: Pensamento da Maya.')
```

- Cenários disponíveis: portao, onibus, corredor, sala, biblioteca, livraria, patio, mural_rasgado, mural_remendado, quadra, banco_quadra, lab, auditorio, telao, planilha, coordenacao, cantina, escada, estacionamento, quarto, noite, celular, vazio.
- Expressões: neutro, feliz, triste, choro, bravo, surpreso, preocupado, ironico, serio.
- `@0.7` define a posição horizontal do personagem (0 = esquerda, 1 = direita).
- Para mostrar algo só em certa condição: `SE((s) => s.f.alex_apoiado, P(...))`. Uma linha condicional dentro de um quadro: `L('n', 'texto', (s) => s.f.flag)`.
- No máximo 3 balões visíveis por quadro (a etiqueta `loc` e a onomatopeia não contam).
- Onomatopeia: acrescente uma linha `'sfx: CRAC!'`. O quadro ganha linhas de ação automaticamente.
- Enquadramento automático: 1 personagem vira close, 2 viram plano médio, 4 ou mais viram plano de conjunto.
- Texto do protagonista (`eu:` e `voz:`): use linguagem neutra de gênero. O validador avisa de algumas marcas comuns.

Depois de editar, rode o validador (precisa do Node.js instalado):

```
node tools/validar.js
```

Ele confere se todo destino existe, se todo personagem e cenário são válidos, se nenhum quadro passa de 3 balões, e se o diário e as fichas estão completos. Simula 30 mil leituras aleatórias para mostrar que os seis finais são alcançáveis e **avisa de quadros que nunca aparecem** (sinal de condição impossível).

## Acessibilidade

- Navegação completa por teclado: seta para a direita ou espaço avança, seta para a esquerda volta, números 1 a 7 escolhem.
- O texto dos balões é HTML de verdade, anunciado por leitores de tela. Cada quadro tem uma descrição só para leitor de tela (cenário, personagens presentes e expressões).
- Tamanho do texto ajustável, alto contraste e respeito ao movimento reduzido do sistema.
- Foco visível, botões com área de toque de 44px e janelas com rótulos e abas navegáveis por seta.
- O progresso fica salvo no navegador. O botão "Continuar de onde parei" aparece na capa. Saves de versões antigas da história são descartados.

## Créditos

Roteiro, personagens e projeto: Lara Ferreira.
Ilustrações geradas por código (SVG) e motor da HQ desenvolvidos com auxílio do Claude (Anthropic).
Fontes: Bangers e Comic Neue (SIL Open Font License), hospedadas em `assets/fontes/`.
