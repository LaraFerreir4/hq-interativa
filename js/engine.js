/* =========================================================
   engine.js — motor da HQ interativa
   Lê window.STORY (cenas) e controla navegação, escolhas,
   variáveis, flags, salvamento e finais.
   ========================================================= */
(function () {
  'use strict';

  const MQ_EMPILHADO = '(max-width: 820px)'; // igual ao breakpoint do CSS
  const SAVE_KEY = 'hq-ano-aprendemos-ver:save';
  const ENDINGS_KEY = 'hq-ano-aprendemos-ver:finais';
  const SAVE_VERSION = 2; // aumente quando a estrutura do estado ou das cenas mudar
  const { PERSONAGENS, novoEstado, aplicar, calcularFinal } = window.REGRAS;

  const FINAIS = {
    excelente: { titulo: 'A escola que mudou', tipo: 'Final excelente', cena: 'final_excelente' },
    positivo: { titulo: 'Uma mudança possível', tipo: 'Final positivo', cena: 'final_positivo' },
    agridoce: { titulo: 'Algumas coisas ficam', tipo: 'Final agridoce', cena: 'final_agridoce' },
    intermediario: { titulo: 'Nada voltou a ser como antes', tipo: 'Final intermediário', cena: 'final_intermediario' },
    negativo: { titulo: 'O preço do silêncio', tipo: 'Final negativo', cena: 'final_negativo' },
    muito_negativo: { titulo: 'Quando tudo desmorona', tipo: 'Final muito negativo', cena: 'final_muito_negativo' },
  };

  /* ---------- armazenamento (sempre protegido) ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ok */ } },
  };

  /* ---------- referências da interface ---------- */
  const $ = (sel) => document.querySelector(sel);
  const el = {
    capa: $('#capa'), leitor: $('#leitor'), pagina: $('#pagina'),
    escolha: $('#escolha'), cartao: $('#cartao'), progresso: $('#progresso'), contexto: $('#contexto'),
    btnAvancar: $('#avancar'), btnVoltar: $('#voltar'), btnContinuar: $('#continuar'), btnComecar: $('#comecar'),
    galeria: $('#galeria'), debug: $('#debug'), anuncio: $('#anuncio'),
  };

  let S = novoEstado();
  let historico = [];
  let ocupado = false;
  let pagChave = null, pagAte = -1; // página de quadros atualmente na tela (ver renderPainel)
  const DEBUG = /[?&]debug=1/.test(location.search);

  const STORY = window.STORY;
  const ORDEM_CAP = window.STORY_ORDEM || [];
  // cena virtual: página de diário mostrada entre os capítulos (ver js/diario.js)
  STORY.__diario = Object.assign([{ t: 'diario' }], { cap: 'Diário' });

  /* ---------- utilidades de leitura das cenas ---------- */
  const cena = () => STORY[S.scene];
  const passo = () => cena()[S.i];
  const visivel = (b) => !b.se || b.se(S);

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* trocas simples no texto: {nome} etc. podem ser adicionadas aqui */
  function txt(t) { return typeof t === 'function' ? t(S) : t; }

  /* ---------- navegação ---------- */
  function snapshot() {
    historico.push(JSON.stringify(S));
    if (historico.length > 300) historico.shift();
  }

  function irPara(id) {
    if (!STORY[id]) { console.error('Cena inexistente:', id); return; }
    // entre capítulos, mostra antes a página do diário (uma vez por capítulo)
    const dia = window.DIARIO && window.DIARIO.ANTES[id];
    if (dia && !S.f['_dia_' + dia]) {
      S.f['_dia_' + dia] = true;
      S.scene = '__diario'; S.i = 0; S.dia = dia; S.destino = id;
      return;
    }
    S.scene = id; S.i = 0;
  }

  /** Avança até o próximo passo que deve ser exibido, executando passos silenciosos. */
  function resolver() {
    let guarda = 0;
    while (guarda++ < 500) {
      const c = cena();
      if (S.i >= c.length) { console.error('Cena terminou sem destino:', S.scene); return; }
      const b = c[S.i];
      if (!visivel(b)) { S.i++; continue; }
      if (b.t === 'fn') { b.fn(S); S.i++; continue; }
      if (b.t === 'go') { irPara(typeof b.to === 'function' ? b.to(S) : b.to); continue; }
      if (b.t === 'calcfinal') {
        const id = calcularFinal(S);
        S.final = id;
        irPara(FINAIS[id].cena);
        continue;
      }
      return; // passo exibível
    }
  }

  function avancar() {
    if (ocupado) return;
    const b = passo();
    if (b && b.t === 'esc') return; // escolha exige clique
    if (b && b.t === 'final') { mostrarGaleria(); return; }
    if (b && b.t === 'diario') {
      snapshot();
      const d = S.destino; S.destino = null; S.dia = null;
      S.scene = d; S.i = 0;
      resolver(); render(); salvar();
      return;
    }
    snapshot();
    S.i++;
    resolver();
    render();
    salvar();
  }

  function voltar() {
    if (ocupado || !historico.length) return;
    S = JSON.parse(historico.pop());
    render();
    salvar();
  }

  function escolher(op, letra, id) {
    snapshot();
    S.c[id] = letra;
    aplicar(S, op.ef);
    if (op.f) Object.assign(S.f, op.f);
    if (op.fn) op.fn(S);
    if (op.go) irPara(op.go); else S.i++;
    resolver();
    render();
    salvar();
  }

  /* ---------- renderização ---------- */
  function posicoes(chars) {
    const n = chars.length;
    return chars.map((ch, i) => (ch.x != null ? ch.x : (n === 1 ? 0.5 : (140 + i * (520 / (n - 1))) / 800)));
  }

  /* Uma "página" é um trecho de até 3 quadros seguidos da mesma cena.
     Os quadros aparecem um a um, acumulando na página, como numa HQ. */
  const transparente = (b) => b.t === 'fn' || !visivel(b);
  function paginaAtual() {
    const c = cena();
    let ini = S.i;
    for (let j = S.i - 1; j >= 0; j--) {
      const b = c[j];
      if (b.t === 'p' && visivel(b)) { ini = j; continue; }
      if (transparente(b)) continue;
      break;
    }
    const run = [];
    for (let j = ini; j < c.length; j++) {
      const b = c[j];
      if (b.t === 'p' && visivel(b)) { run.push(j); continue; }
      if (transparente(b)) continue;
      break;
    }
    // divide em páginas de 3, evitando sobrar uma página de 1 quadro só
    const tam = [];
    let resto = run.length;
    while (resto > 0) {
      if (resto === 4) { tam.push(2, 2); break; }
      const k = Math.min(3, resto); tam.push(k); resto -= k;
    }
    let pos = 0, ci = 0;
    for (; ci < tam.length; ci++) { if (run.indexOf(S.i) < pos + tam[ci]) break; pos += tam[ci]; }
    const chunk = run.slice(pos, pos + tam[ci]);
    return { chunk, n: chunk.length, num: ci + S.scene.length };
  }

  const LAYOUTS = {
    1: [['cheio']],
    2: [['largo', 'largo'], ['meio', 'meio']],
    3: [['largo', 'meio', 'meio'], ['meio', 'meio', 'largo']],
  };

  /** Escolhe a diagramação: o quadro com mais gente ganha a largura toda. */
  function escolherLayout(pg, c) {
    const qtd = pg.chunk.map((j) => (c[j].chars || []).filter((ch) => !ch.se || ch.se(S)).length);
    const max = Math.max(...qtd), iMax = qtd.indexOf(max);
    if (pg.n === 1) return ['cheio'];
    if (pg.n === 2) return max >= 4 ? ['largo', 'largo'] : LAYOUTS[2][pg.num % 2];
    if (max >= 4) return iMax === 0 ? ['largo', 'meio', 'meio'] : iMax === 2 ? ['meio', 'meio', 'largo'] : ['largo', 'largo', 'largo'];
    return LAYOUTS[3][pg.num % 2];
  }

  /* Descrição do quadro para leitor de tela (a arte em SVG é decorativa). */
  const NOME_CENARIO = {
    portao: 'portão da escola', onibus: 'ônibus escolar', corredor: 'corredor', sala: 'sala de aula', biblioteca: 'biblioteca',
    patio: 'pátio', mural_rasgado: 'mural com o cartaz rasgado', mural_remendado: 'mural remendado', quadra: 'quadra', banco_quadra: 'banco da quadra',
    lab: 'laboratório de robótica', auditorio: 'auditório', telao: 'telão do auditório', planilha: 'tela com a planilha', coordenacao: 'sala da coordenação',
    cantina: 'cantina', livraria: 'livraria', escada: 'escada dos fundos', estacionamento: 'estacionamento', quarto: 'quarto', noite: 'cena noturna', celular: 'tela de celular',
  };
  const NOME_EXPR = { neutro: 'neutra', feliz: 'feliz', triste: 'triste', choro: 'chorando', bravo: 'de raiva', surpreso: 'surpresa', preocupado: 'preocupada', ironico: 'irônica', serio: 'séria' };
  function descreverQuadro(b, chars) {
    const partes = [];
    const lugar = NOME_CENARIO[b.bg];
    if (lugar) partes.push('Cenário: ' + lugar + '.');
    if (typeof b.bgArg === 'string' && b.bgArg) partes.push('Texto na tela: ' + b.bgArg + '.');
    if (chars.length) {
      partes.push('Em cena: ' + chars.map((c) => {
        const nome = (window.ART.CHARS[c.id] && window.ART.CHARS[c.id].nome) || c.id;
        return nome + (c.expr && c.expr !== 'neutro' ? ' (expressão ' + (NOME_EXPR[c.expr] || c.expr) + ')' : '');
      }).join(', ') + '.');
    }
    return partes.join(' ');
  }

  function htmlPainel(b, tipo, novo) {
    const estreito = tipo === 'meio' || matchMedia(MQ_EMPILHADO).matches;
    const base = (b.chars || []).filter((c) => !c.se || c.se(S));
    const xs0 = posicoes(base);
    const chars = base.map((c, k) => ({ ...c, x: estreito && base.length > 1 ? 0.5 + (xs0[k] - 0.5) * 0.8 : c.x, gravida: c.id === 'sofia' && S.f._gravida_visivel }));
    const linhas = (b.l || []).filter((l) => !l.se || l.se(S));
    const sfx = linhas.filter((l) => l.q === 'sfx');
    const arte = window.ART.panel(b.bg || 'vazio', chars, b.bgArg, { impacto: sfx.length > 0 });
    const xs = posicoes(chars);
    const posDe = (id) => { const k = chars.findIndex((c) => c.id === id); return k >= 0 ? xs[k] : null; };
    let bal = '';
    linhas.forEach((linha) => {
      const quem = linha.q, texto = esc(txt(linha.t));
      if (quem === 'sfx') return;
      if (quem === 'n') { bal += `<p class="bal narr">${texto}</p>`; return; }
      if (quem === 'loc') { bal += `<p class="bal loc">${texto}</p>`; return; }
      if (quem === 'voz') { bal += `<p class="bal voz">${texto}</p>`; return; }
      if (quem === 'doc') { bal += `<p class="bal doc">${texto}</p>`; return; }
      if (quem === 'ref') { bal += `<p class="bal ref">${texto}</p>`; return; }
      if (quem === 'eu') { bal += `<p class="bal eu"><span class="quem">Você</span>${texto}</p>`; return; }
      const nome = (window.ART.CHARS[quem] && window.ART.CHARS[quem].nome) || quem;
      const x = posDe(quem);
      const attrs = x != null ? ` style="--x:${(x * 100).toFixed(1)}%" data-x="${x}"` : '';
      bal += `<p class="bal ${linha.p ? 'pens' : 'fala'}${x == null ? ' fora' : ''}"${attrs}><span class="quem${x != null ? ' sr' : ''}">${esc(nome)}: </span>${texto}</p>`;
    });
    const onom = sfx.map((l, k) => `<span class="sfx sfx${k}" aria-hidden="true">${esc(txt(l.t))}</span>`).join('');
    return `<figure class="painel ${tipo}${novo ? ' entra' : ''}"><div class="arte"><span class="sr">${esc(descreverQuadro(b, chars))}</span>${arte}</div>${onom}<figcaption class="baloes">${bal}</figcaption></figure>`;
  }

  function renderPainel() {
    el.pagina.hidden = false; el.escolha.hidden = true; el.cartao.hidden = true;
    const pg = paginaAtual();
    const c = cena();
    const ate = pg.chunk.indexOf(S.i);
    const layout = escolherLayout(pg, c);
    // desempenho: se só chegou um quadro novo na mesma página, acrescenta só ele (não refaz os SVGs já na tela)
    const chave = S.scene + ':' + pg.chunk.join(',');
    if (chave === pagChave && ate === pagAte + 1 && el.pagina.children.length === ate) {
      el.pagina.insertAdjacentHTML('beforeend', htmlPainel(c[pg.chunk[ate]], layout[ate], true));
    } else {
      let html = '';
      for (let k = 0; k <= ate; k++) html += htmlPainel(c[pg.chunk[k]], layout[k], k === ate);
      el.pagina.innerHTML = html;
    }
    pagChave = chave; pagAte = ate;
    el.pagina.dataset.n = pg.n;
    apontarRabinhos();
    const ultimo = el.pagina.lastElementChild;
    if (ultimo && ate > 0) ultimo.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    else window.scrollTo({ top: 0 });
    el.btnAvancar.hidden = false;
    el.btnAvancar.textContent = 'Continuar';
    el.btnAvancar.focus({ preventScroll: true });
    anunciar(ultimo ? ultimo.querySelector('.baloes').innerText : '');
  }

  /** Faz o rabinho de cada balão apontar para o personagem que fala. */
  function apontarRabinhos() {
    el.pagina.querySelectorAll('.painel').forEach((p) => {
      const q = p.getBoundingClientRect();
      p.querySelectorAll('.bal.fala[data-x], .bal.pens[data-x]').forEach((bal) => {
        const r = bal.getBoundingClientRect();
        const alvo = q.left + parseFloat(bal.dataset.x) * q.width;
        const px = Math.max(24, Math.min(r.width - 24, alvo - r.left));
        bal.style.setProperty('--tail', px + 'px');
      });
    });
  }
  window.addEventListener('resize', () => { if (!el.pagina.hidden) apontarRabinhos(); });
  // girar o aparelho pode cruzar o limite entre quadros lado a lado e empilhados: refaz a página
  const mqEmp = matchMedia(MQ_EMPILHADO);
  const aoMudarLayout = () => { pagChave = null; if (!el.leitor.hidden && !el.pagina.hidden) render(); };
  if (mqEmp.addEventListener) mqEmp.addEventListener('change', aoMudarLayout); else if (mqEmp.addListener) mqEmp.addListener(aoMudarLayout);

  /** Resumo do percurso para a tela de final. */
  function resumoPercurso() {
    const f = S.f, v = S.v, itens = [];
    itens.push(f.luca_exposto ? 'Luca foi exposto contra a vontade dele.' : (f.luca_assumiu_publico ? 'Luca contou quem é do jeito e na hora que escolheu.' : 'Luca guardou para si o que quis guardar.'));
    itens.push(f.sofia_permanece ? 'Sofia continuou na escola, com o direito de estudar em casa no fim da gravidez.' : 'Sofia saiu da escola.');
    itens.push(f.rafael_mudou ? 'Rafael assumiu o que fez e entregou as provas.' : 'Rafael não conseguiu mudar de lado.');
    itens.push(f.alex_apoiado ? 'Quando o vídeo de Alex circulou, alguém agiu.' : 'Quando o vídeo de Alex circulou, quase ninguém agiu.');
    itens.push(v.omissao === 0 ? 'Você não ficou em silêncio nenhuma vez.' : `Você ficou em silêncio ${v.omissao} ${v.omissao === 1 ? 'vez' : 'vezes'} diante de uma injustiça.`);
    return '<ul class="resumo">' + itens.map((t) => `<li>${esc(t)}</li>`).join('') + '</ul>';
  }

  /** Medidor de relações, mostrado na tela de final. */
  const NIVEL_REL = { '-2': 'Rompida', '-1': 'Abalada', '0': 'Distante', '1': 'Próxima', '2': 'De confiança', '3': 'Aliada' };
  function medidorRelacoes() {
    const v = S.v;
    const linhas = PERSONAGENS.map((p) => {
      const n = v.confianca[p], nome = window.ART.CHARS[p].nome, nivel = NIVEL_REL[n];
      const segs = [0, 1, 2, 3, 4, 5].map((k) => `<i class="${k < n + 3 ? 'on' : ''}"></i>`).join('');
      return `<li class="rel n${n < 0 ? 'm' + -n : n}"><span class="rel-nome">${esc(nome)}</span>` +
        `<span class="rel-barra" role="img" aria-label="Relação com ${esc(nome)}: ${nivel}">${segs}</span><span class="rel-nivel">${nivel}</span></li>`;
    }).join('');
    const col = Math.round(v.coesao / 10 * 6);
    const coletivo = `<li class="rel grupo"><span class="rel-nome">Coletivo</span><span class="rel-barra" role="img" aria-label="União do coletivo: ${v.coesao} de 10">` +
      [0, 1, 2, 3, 4, 5].map((k) => `<i class="${k < col ? 'on' : ''}"></i>`).join('') + `</span><span class="rel-nivel">${v.coesao}/10</span></li>`;
    return `<section class="relacoes" aria-labelledby="rel-tit"><h3 id="rel-tit">Suas relações no fim do ano</h3><ul>${linhas}${coletivo}</ul>` +
      `<p class="rel-nota">Mede a confiança de cada pessoa em você, a partir das suas escolhas. Em outro caminho, o resultado muda.</p></section>`;
  }

  /** Botão "Saiba mais" do cartão de capítulo (se houver ficha para o tema). */
  const chaveCap = () => S.scene.split('_')[0];
  function botaoFicha() {
    return window.FICHAS && window.FICHAS[chaveCap()] ? '<button type="button" class="btn sec ficha-btn" data-acao="ficha">Saiba mais sobre o tema</button>' : '';
  }

  /** Página de diário entre capítulos. */
  function renderDiario() {
    el.pagina.hidden = true; pagChave = null; el.escolha.hidden = true; el.cartao.hidden = false;
    const d = window.DIARIO && window.DIARIO.EN[S.dia];
    const linhas = d ? d.linhas(S).filter(Boolean) : [];
    el.cartao.className = 'cartao diario';
    el.cartao.innerHTML = `<div class="dia-pag"><p class="dia-topo">Diário · ${d ? esc(d.quando) : ''}</p><h2>${d ? esc(d.titulo) : 'Diário'}</h2>` +
      linhas.map((t) => `<p class="dia-linha">${esc(t)}</p>`).join('') + `<p class="dia-ass">escrito por você</p></div>`;
    el.btnAvancar.hidden = false;
    el.btnAvancar.textContent = 'Continuar';
    el.btnAvancar.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
    anunciar('Página de diário. ' + (d ? d.titulo + '. ' + linhas.join(' ') : ''));
  }

  function renderCartao(b) {
    el.pagina.hidden = true; pagChave = null; el.escolha.hidden = true; el.cartao.hidden = false;
    if (b.t === 'cap') {
      el.cartao.className = 'cartao cap';
      el.cartao.innerHTML = `<div class="explosao" aria-hidden="true"></div><p class="ato">${esc(b.ato)}</p><h2>${esc(b.titulo)}</h2><p class="mes">${esc(b.mes)}</p><p class="selo-cap" aria-hidden="true">Coletivo Pertencer</p>${botaoFicha()}`;
    } else if (b.t === 'final') {
      const F = FINAIS[S.final] || FINAIS[b.id];
      registrarFinal(S.final || b.id);
      el.cartao.className = 'cartao final final-' + (S.final || b.id);
      el.cartao.innerHTML = `<p class="ato">${esc(F.tipo)}</p><h2>${esc(F.titulo)}</h2>
        ${resumoPercurso()}
        <p class="mes">Você encontrou ${contarFinais()} de 6 finais.</p>
        ${medidorRelacoes()}
        <div class="acoes-final"><button type="button" class="btn" data-acao="reiniciar">Começar de novo</button>
        <button type="button" class="btn sec" data-acao="galeria">Ver finais encontrados</button>
        <button type="button" class="btn sec" data-acao="apoio">Apoio e contatos</button></div>`;
    }
    el.btnAvancar.hidden = b.t === 'final';
    el.btnAvancar.textContent = 'Começar capítulo';
    if (b.t !== 'final') el.btnAvancar.focus({ preventScroll: true });
    anunciar(el.cartao.innerText);
  }

  function renderEscolha(b) {
    el.pagina.hidden = true; pagChave = null; el.cartao.hidden = true; el.escolha.hidden = false;
    el.btnAvancar.hidden = true;
    const ops = b.ops.filter((o) => !o.se || o.se(S));
    const letras = 'ABCDEFG';
    el.escolha.innerHTML = `<h2 class="perg">${esc(txt(b.perg))}</h2>
      <ul class="panfletos">${ops.map((o, k) => `<li><button type="button" class="panfleto p${k % 4}" data-k="${k}"><span class="letra">${letras[k]}</span>${esc(txt(o.txt))}</button></li>`).join('')}</ul>`;
    el.escolha.querySelectorAll('.panfleto').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ocupado) return; // duplo toque / tecla repetida não pode aplicar a escolha duas vezes
        const k = +btn.dataset.k;
        btn.classList.add('escolhido');
        ocupado = true;
        setTimeout(() => { ocupado = false; escolher(ops[k], letras[k], b.id); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260);
      });
    });
    const primeiro = el.escolha.querySelector('.panfleto');
    if (primeiro) primeiro.focus({ preventScroll: true });
    anunciar('Escolha: ' + txt(b.perg));
  }

  function render() {
    const b = passo();
    if (!b) return;
    if (b.t === 'p') renderPainel();
    else if (b.t === 'cap' || b.t === 'final') renderCartao(b);
    else if (b.t === 'esc') renderEscolha(b);
    else if (b.t === 'diario') renderDiario();
    // contexto e progresso
    const emDiario = S.scene === '__diario';
    const capAtual = emDiario ? 'Diário' : (cena().cap || '');
    el.contexto.textContent = capAtual;
    const idx = ORDEM_CAP.indexOf((emDiario ? S.destino : S.scene).split('_')[0]);
    const pct = ORDEM_CAP.length ? Math.max(2, Math.round(((idx < 0 ? ORDEM_CAP.length : idx + (S.i / cena().length)) / ORDEM_CAP.length) * 100)) : 0;
    el.progresso.style.setProperty('--p', pct + '%');
    el.btnVoltar.disabled = historico.length === 0;
    if (DEBUG) renderDebug();
  }

  function anunciar(t) { el.anuncio.textContent = ''; setTimeout(() => (el.anuncio.textContent = t), 30); }

  function renderDebug() {
    el.debug.hidden = false;
    const v = S.v;
    el.debug.innerHTML = `<strong>Variáveis</strong><br>cena: ${S.scene} [${S.i}]<br>` +
      Object.entries(v.confianca).map(([k, n]) => `${k}: ${n}`).join(' · ') +
      `<br>coesão ${v.coesao} · reputação ${v.reputacao} · diálogo ${v.dialogo} · omissão ${v.omissao}` +
      `<br>flags: ${Object.entries(S.f).filter(([k]) => !k.startsWith('_')).map(([k, n]) => `${k}=${n ? 'sim' : 'não'}`).join(', ') || 'nenhuma'}` +
      `<br>escolhas: ${Object.entries(S.c).map(([k, n]) => `${k}${n}`).join(' ')}`;
  }

  /* ---------- salvar / carregar / finais ---------- */
  function salvar() { store.set(SAVE_KEY, { versao: SAVE_VERSION, S, historico: historico.slice(-60) }); }
  function carregar() {
    const d = store.get(SAVE_KEY);
    // descarta saves de outra versão ou inconsistentes com a história atual
    if (!d || d.versao !== SAVE_VERSION || !d.S || !STORY[d.S.scene] || !STORY[d.S.scene][d.S.i] || !d.S.v || !d.S.f || !d.S.c) return false;
    S = d.S; historico = d.historico || []; return true;
  }
  function saveValido() {
    const d = store.get(SAVE_KEY);
    return !!(d && d.versao === SAVE_VERSION && d.S && STORY[d.S.scene] && STORY[d.S.scene][d.S.i]);
  }
  function registrarFinal(id) {
    if (!id) return;
    const lista = store.get(ENDINGS_KEY) || [];
    if (!lista.includes(id)) { lista.push(id); store.set(ENDINGS_KEY, lista); }
  }
  function contarFinais() { return (store.get(ENDINGS_KEY) || []).length; }

  function mostrarGaleria() {
    const achados = store.get(ENDINGS_KEY) || [];
    el.galeria.querySelector('.lista').innerHTML = Object.entries(FINAIS).map(([id, F]) =>
      `<li class="${achados.includes(id) ? 'achado' : 'oculto'}"><span class="tipo">${esc(F.tipo)}</span><span class="tit">${achados.includes(id) ? esc(F.titulo) : 'Ainda não encontrado'}</span></li>`).join('');
    abrirDialogo('galeria');
  }

  /* ---------- diálogos, ficha, apoio e ajustes ---------- */
  // Safari anterior a 15.4 não tem <dialog>: o CSS (classe "sem-dialog") faz o papel da caixa modal.
  const TEM_DIALOG = typeof window.HTMLDialogElement === 'function' && typeof document.createElement('dialog').showModal === 'function';
  if (!TEM_DIALOG) document.documentElement.classList.add('sem-dialog');
  function abrirDialogo(id) {
    const d = document.getElementById(id);
    if (!d) return;
    if (TEM_DIALOG) { if (!d.open) d.showModal(); } else { d.setAttribute('open', ''); document.documentElement.classList.add('dialogo-aberto'); }
  }
  function fecharDialogo(d) {
    if (TEM_DIALOG) { if (d.open) d.close(); } else { d.removeAttribute('open'); document.documentElement.classList.remove('dialogo-aberto'); }
  }
  function mostrarFicha(chave) {
    const f = window.FICHAS && window.FICHAS[chave];
    if (!f) return;
    $('#ficha-corpo').innerHTML = `<h3>${esc(f.titulo)}</h3>` + f.itens.map((t) => `<p>${esc(t)}</p>`).join('') +
      (f.lei ? `<p class="ficha-lei"><strong>Base legal:</strong> ${esc(f.lei)}</p>` : '') +
      `<p class="ficha-nota">Informação educativa, não substitui orientação jurídica.</p>` +
      `<button type="button" class="btn sec" data-ficha-apoio>Apoio e contatos</button>`;
    abrirDialogo('ficha');
  }
  $('#ficha-corpo').addEventListener('click', (e) => {
    if (e.target.closest('[data-ficha-apoio]')) { fecharDialogo($('#ficha')); abrirDialogo('apoio'); }
  });

  /* tamanho do texto e alto contraste (salvos no navegador) */
  const PREFS_KEY = 'hq-ano-aprendemos-ver:prefs';
  const NIVEIS_FONTE = [100, 112, 125, 140];
  let prefs = Object.assign({ fonte: 0, contraste: false }, store.get(PREFS_KEY) || {});
  function aplicarPrefs() {
    const raiz = document.documentElement;
    if (prefs.fonte > 0) raiz.setAttribute('data-fonte', prefs.fonte); else raiz.removeAttribute('data-fonte');
    if (prefs.contraste) raiz.setAttribute('data-contraste', 'alto'); else raiz.removeAttribute('data-contraste');
    $('#fonte-nivel').textContent = NIVEIS_FONTE[prefs.fonte] + '%';
    $('#fonte-menos').disabled = prefs.fonte <= 0;
    $('#fonte-mais').disabled = prefs.fonte >= NIVEIS_FONTE.length - 1;
    $('#contraste').checked = !!prefs.contraste;
    requestAnimationFrame(() => { if (!el.pagina.hidden) apontarRabinhos(); });
  }
  function mudarPref(k, v) { prefs[k] = v; store.set(PREFS_KEY, prefs); aplicarPrefs(); }
  $('#fonte-menos').addEventListener('click', () => mudarPref('fonte', Math.max(0, prefs.fonte - 1)));
  $('#fonte-mais').addEventListener('click', () => mudarPref('fonte', Math.min(NIVEIS_FONTE.length - 1, prefs.fonte + 1)));
  $('#contraste').addEventListener('change', (e) => mudarPref('contraste', e.target.checked));
  aplicarPrefs();

  /* ---------- personagens (sem spoilers) ---------- */
  const PERFIS = {
    sete: [
      { id: 'luca', papel: 'Garoto da biblioteca', txt: 'Quieto, observador, desenha o tempo todo. Fecha o casaco até o pescoço e guarda muita coisa para si.' },
      { id: 'maya', papel: 'Coletivo Pertencer', txt: 'Cheia de energia e panfletos, quer mudar a escola inteira e acredita que toda mudança começa com uma pessoa.' },
      { id: 'alex', papel: 'Fotógrafo', txt: 'Anda com a câmera na mão e vê o que os outros deixam passar. Fala pouco e olha muito.' },
      { id: 'helena', papel: 'Robótica', txt: 'Chega antes das sete para sair na frente. Brilhante, desconfiada e cansada de ter de provar o dobro.' },
      { id: 'pedro', papel: 'Time de futsal', txt: 'Sorriso fácil e muitos amigos. Divide-se entre a turma do time e o que acha certo.' },
      { id: 'sofia', papel: 'Quem acolhe', txt: 'Senta com quem está sozinho sem cerimônia. Odeia comer em pé e faz amizade com facilidade.' },
      { id: 'rafael', papel: 'O piadista', txt: 'Faz graça de tudo, de preferência à custa de alguém. Quando ninguém está olhando, parece outra pessoa.' },
    ],
    escola: [
      { id: 'clara', papel: 'Professora de Sociologia', txt: 'Escreve no quadro a pergunta que dá nome ao ano: "O que a escola não vê?"' },
      { id: 'lourdes', papel: 'Bibliotecária', txt: 'Dona Lourdes cuida da biblioteca e empresta o fundo da sala para o coletivo se reunir.' },
      { id: 'marcos', papel: 'Professor de Robótica', txt: 'Forma as duplas e prepara a equipe para a Mostra Regional, em setembro.' },
      { id: 'henrique', papel: 'Diretor', txt: 'O diretor Henrique comanda a escola Vale Verde e decide o que é ou não assunto da escola.' },
      { id: 'beatriz', papel: 'Coordenação', txt: 'Cuida da convivência na escola e anda sempre de prancheta na mão.' },
      { id: 'julia', papel: 'Grêmio estudantil', txt: 'Representa os alunos no grêmio e aparece logo nas primeiras reuniões do coletivo.' },
      { id: 'vinicius', papel: 'Capitão do time', txt: 'Popular, líder da turma do futsal e dono do "jeito" de recepcionar os calouros.' },
      { id: 'joao', papel: 'Dupla de Helena', txt: 'Colega de robótica, forma dupla com Helena na bancada do laboratório.' },
    ],
  };
  const abas = [...document.querySelectorAll('#personagens [data-aba]')];
  function mostrarAba(nome) {
    const lista = PERFIS[nome] || PERFIS.sete;
    abas.forEach((a) => { const on = a.dataset.aba === nome; a.setAttribute('aria-selected', on); a.tabIndex = on ? 0 : -1; });
    const painel = $('#painel-per');
    painel.setAttribute('aria-labelledby', 'aba-' + nome);
    painel.innerHTML = lista.map((p, k) => {
      const c = window.ART.CHARS[p.id];
      return `<article class="per c${k % 4}"><div class="per-ret">${window.ART.portrait(p.id, 'feliz')}</div>` +
        `<div class="per-info"><h3>${esc(c.nome)}</h3><p class="per-papel">${esc(p.papel)}</p><p>${esc(p.txt)}</p></div></article>`;
    }).join('');
    painel.scrollTop = 0;
  }
  abas.forEach((a, i) => {
    a.addEventListener('click', () => mostrarAba(a.dataset.aba));
    a.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const alvo = abas[(i + (e.key === 'ArrowRight' ? 1 : abas.length - 1)) % abas.length];
      alvo.focus(); mostrarAba(alvo.dataset.aba);
    });
  });
  function mostrarPersonagens() {
    mostrarAba('sete');
    abrirDialogo('personagens');
  }

  /* ---------- início ---------- */
  function comecar(novo) {
    pagChave = null;
    if (novo) { S = novoEstado(); historico = []; store.del(SAVE_KEY); }
    el.capa.hidden = true; el.leitor.hidden = false;
    resolver(); render(); salvar();
  }

  function voltarCapa() {
    el.leitor.hidden = true; el.capa.hidden = false;
    el.btnContinuar.hidden = !saveValido();
  }

  /* ---------- eventos ---------- */
  el.btnComecar.addEventListener('click', () => comecar(true));
  el.btnContinuar.addEventListener('click', () => { if (carregar()) comecar(false); else comecar(true); });
  el.btnAvancar.addEventListener('click', avancar);
  el.btnVoltar.addEventListener('click', voltar);
  el.pagina.addEventListener('click', (e) => { if (!e.target.closest('button')) avancar(); });
  el.cartao.addEventListener('click', (e) => {
    const a = e.target.closest('[data-acao]');
    if (!a) { const t = passo() && passo().t; if (t === 'cap' || t === 'diario') avancar(); return; }
    if (a.dataset.acao === 'ficha') mostrarFicha(chaveCap());
    if (a.dataset.acao === 'apoio') abrirDialogo('apoio');
    if (a.dataset.acao === 'reiniciar') { comecar(true); }
    if (a.dataset.acao === 'galeria') mostrarGaleria();
  });
  document.querySelectorAll('[data-abrir="galeria"]').forEach((b) => b.addEventListener('click', mostrarGaleria));
  document.querySelectorAll('[data-abrir="ajustes"], [data-abrir="apoio"]').forEach((b) => b.addEventListener('click', () => abrirDialogo(b.dataset.abrir)));
  document.querySelectorAll('[data-abrir="personagens"]').forEach((b) => b.addEventListener('click', mostrarPersonagens));
  // clicar fora da caixa (no fundo escuro) fecha
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) fecharDialogo(d); }));
  document.querySelectorAll('[data-fechar]').forEach((b) => b.addEventListener('click', () => fecharDialogo(b.closest('dialog'))));
  $('#btn-capa').addEventListener('click', voltarCapa);
  // recomeçar pede confirmação no próprio botão (sem confirm(), que alguns navegadores bloqueiam)
  const btnRe = $('#btn-reiniciar');
  let timerRe = null;
  btnRe.addEventListener('click', () => {
    if (btnRe.dataset.confirmar === '1') {
      clearTimeout(timerRe); btnRe.dataset.confirmar = ''; btnRe.textContent = 'Recomeçar';
      comecar(true); return;
    }
    btnRe.dataset.confirmar = '1'; btnRe.textContent = 'Toque de novo para recomeçar';
    timerRe = setTimeout(() => { btnRe.dataset.confirmar = ''; btnRe.textContent = 'Recomeçar'; }, 4000);
  });

  document.addEventListener('keydown', (e) => {
    // sem <dialog> nativo, o Esc precisa ser tratado aqui
    if (!TEM_DIALOG && e.key === 'Escape') { const aberto = document.querySelector('dialog[open]'); if (aberto) { fecharDialogo(aberto); return; } }
    if (el.leitor.hidden || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight' || ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button,a'))) { e.preventDefault(); avancar(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); voltar(); }
    const b = passo();
    if (b && b.t === 'esc' && /^[1-7]$/.test(e.key)) {
      const btn = el.escolha.querySelectorAll('.panfleto')[+e.key - 1];
      if (btn) btn.click();
    }
  });

  el.btnContinuar.hidden = !saveValido();

  // capa: retratos dos sete
  const ret = document.getElementById('elenco');
  if (ret) ret.innerHTML = PERSONAGENS.map((p) => `<figure>${window.ART.portrait(p, 'feliz')}<figcaption>${window.ART.CHARS[p].nome}</figcaption></figure>`).join('');

  // exposto para testes automatizados
  window.HQ = { estado: () => S, calcularFinal, aplicar, novoEstado, FINAIS };
})();
