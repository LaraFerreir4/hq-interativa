# O Ano em que Aprendemos a Ver

HQ interativa sobre gênero, diversidade e participação estudantil. O leitor é um(a) estudante que chega a uma escola nova e, ao longo de um ano letivo, faz 15 escolhas que mudam a história e levam a seis finais diferentes.

O projeto é um site estático (HTML, CSS e JavaScript puro). Não tem build, framework nem dependências. Todas as ilustrações são geradas em SVG pelo próprio código, no estilo de HQ de linha limpa: cenários em perspectiva com ponto de fuga, luz entrando pelas janelas, brilho de luminárias, sombras projetadas e perspectiva atmosférica (o fundo fica mais claro e azulado). Os personagens têm contorno grosso e sombra lisa; o cenário tem traço fino, para separar os planos. Há closes automáticos, linhas de ação e onomatopeias.

No computador, a história aparece em páginas de 2 ou 3 quadros com diagramação variada; cada clique revela o próximo quadro. No celular, os quadros ficam empilhados (estilo webtoon) e os balões ficam acima do desenho.

## Estrutura

```
index.html          página única: capa, leitor, galeria de finais
css/style.css       estilos (linguagem de HQ: páginas, quadros, balões, onomatopeias)
js/cenarios.js      cenários detalhados (perspectiva, luz, atmosfera) em SVG
js/art.js           personagens em SVG e montagem dos quadros
js/story-1.js       utilitários de autoria + Prólogo e Ato I (caps. 1-3)
js/story-2.js       Ato II (caps. 4-6)
js/story-3.js       Ato III (caps. 7-9)
js/story-4.js       Atos IV e V (caps. 10-13)
js/story-5.js       os seis finais
js/engine.js        motor: navegação, escolhas, variáveis, salvamento, finais
assets/icone.svg    ícone da aba
tools/validar.js    validador do roteiro (Node.js)
```

## Como testar no computador

Abra o `index.html` direto no navegador (duplo clique). Funciona sem servidor.

Para ver as variáveis mudando enquanto lê, abra com `?debug=1` no fim do endereço, por exemplo `index.html?debug=1`. Aparece um painel no canto inferior direito com confiança, coesão, diálogo, omissão, flags e escolhas.

## Como publicar

### GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `hq-interativa`).
2. Envie todos os arquivos desta pasta para a raiz do repositório. Pelo site: **Add file > Upload files**, arraste o conteúdo da pasta e confirme. Pelo terminal:
   ```
   git init
   git add .
   git commit -m "HQ interativa"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/hq-interativa.git
   git push -u origin main
   ```
3. No repositório, vá em **Settings > Pages**. Em *Source*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em um ou dois minutos o site fica em `https://SEU-USUARIO.github.io/hq-interativa/`.

### Netlify

1. Entre em app.netlify.com e escolha **Add new site > Deploy manually**.
2. Arraste a pasta inteira do projeto para a área indicada.
3. O Netlify gera um endereço na hora. Dá para trocar o nome em **Site configuration > Change site name**.

### Servidor da faculdade (Apache, Nginx ou qualquer hospedagem estática)

Copie todos os arquivos, mantendo as pastas, para o diretório público (`public_html`, `www` ou `htdocs`). Não precisa de PHP, banco de dados nem configuração especial.

### Sem internet

As fontes (Bangers, para títulos e onomatopeias, e Comic Neue, para os balões) vêm do Google Fonts. Sem internet, a HQ continua funcionando com fontes do sistema.

## Como funciona o sistema de escolhas

O motor segue o Documento 1 (narrativa revisada).

| Variável | Faixa | Início |
| --- | --- | --- |
| confiança com cada um dos 7 personagens | -2 a +3 | 0 |
| coesão do coletivo | 0 a 10 | 3 |
| reputação do coletivo | 0 a 10 | 3 |
| diálogo com a direção | 0 a 10 | 2 |
| omissão (vezes que você ficou em silêncio) | contador | 0 |

Flags principais: `cartaz_reconstruido`, `helena_no_projeto`, `alex_apoiado`, `rafael_no_coletivo`, `maya_sabe_gravidez`, `camila_aliada`, `farol_vazado`, `pedro_do_lado`, `sofia_permanece`, `luca_exposto`, `luca_assumiu_publico`, `rafael_mudou`.

O jogador só decide pelo protagonista. As decisões dos outros personagens (se Alex denuncia, se Rafael confessa, se Luca fala publicamente da própria identidade) são calculadas a partir da confiança e das flags.

Os finais são verificados nesta ordem (vale o primeiro que bater):

1. **Muito negativo**: Luca exposto e coesão ≤ 3
2. **Excelente**: coesão ≥ 8, diálogo ≥ 6, nenhuma confiança ≤ -1, Luca não exposto e Sofia na escola
3. **Positivo**: coesão ≥ 6, diálogo ≥ 4, Luca não exposto e Sofia na escola
4. **Agridoce**: coesão ≥ 6
5. **Intermediário**: coesão 4 ou 5
6. **Negativo**: os demais casos

Se a omissão chegar a 6, a coesão perde 1 ponto antes do cálculo.

## Como editar a história

Cada cena é uma lista de passos. Um quadro se escreve assim:

```js
P('biblioteca', 'luca:triste maya:feliz@0.7',
  'luca: Fala do Luca.',
  'n: Texto de narração.',
  'eu: Fala do protagonista.',
  'maya~: Pensamento da Maya.')
```

- Cenários disponíveis: portao, onibus, corredor, sala, biblioteca, livraria, patio, mural_rasgado, mural_remendado, quadra, banco_quadra, lab, auditorio, telao, planilha, coordenacao, cantina, escada, estacionamento (pôr do sol), quarto (noite), noite, celular (redes sociais), vazio (fundo desfocado).
- Expressões: neutro, feliz, triste, choro, bravo, surpreso, preocupado, ironico, serio.
- `@0.7` define a posição horizontal do personagem (0 = esquerda, 1 = direita).
- Para mostrar algo só em certa condição: `SE((s) => s.f.alex_apoiado, P(...))`.
- No máximo 3 balões por quadro.
- Onomatopeia: acrescente uma linha `'sfx: CRAC!'`. O quadro ganha linhas de ação automaticamente.
- Enquadramento automático: 1 personagem vira close, 2 viram plano médio, 4 ou mais viram plano de conjunto.

Depois de editar, rode o validador (precisa do Node.js instalado):

```
node tools/validar.js
```

Ele confere se todo destino existe, se todo personagem e cenário são válidos e simula 30 mil leituras aleatórias para mostrar que os seis finais são alcançáveis.

## Acessibilidade

- Navegação completa por teclado: seta para a direita ou espaço avança, seta para a esquerda volta, números 1 a 7 escolhem.
- O texto dos balões é HTML de verdade e é anunciado por leitores de tela.
- Em telas estreitas, os balões saem de cima da ilustração e ficam embaixo, legíveis.
- Respeita a configuração de movimento reduzido do sistema.
- O progresso fica salvo no navegador. O botão "Continuar de onde parei" aparece na capa.

## Créditos

Roteiro, personagens e projeto: Lara Ferreira.
Ilustrações geradas por código (SVG) e motor da HQ desenvolvidos com auxílio do Claude (Anthropic).
Fontes: Bangers e Comic Neue (Google Fonts, licença SIL Open Font License).
