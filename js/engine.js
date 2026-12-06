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
  const PERSONAGENS = ['luca', 'maya', 'alex', 'helena', 'pedro', 'sofia', 'rafael'];

  /* ---------- estado ---------- */
  function novoEstado() {
    const confianca = {};
    PERSONAGENS.forEach((p) => (confianca[p] = 0));
    return {
      v: { confianca, coesao: 3, reputacao: 3, dialogo: 2, omissao: 0 },
      f: {},          // flags
      c: {},          // escolhas feitas: { '1.2': 'A' }
      scene: 'inicio',
      i: 0,
      final: null,
    };
  }

  const LIMITES = { confianca: [-2, 3], coesao: [0, 10], reputacao: [0, 10], dialogo: [0, 10], omissao: [0, 99] };
  const clamp = (n, [a, b]) => Math.max(a, Math.min(b, n));

  /** Aplica efeitos no formato { 'confianca.luca': 1, coesao: -1 } */
  function aplicar(s, ef) {
    if (!ef) return;
    Object.entries(ef).forEach(([k, d]) => {
      if (k.startsWith('confianca.')) {
        const p = k.split('.')[1];
        s.v.confianca[p] = clamp(s.v.confianca[p] + d, LIMITES.confianca);
      } else {
        s.v[k] = clamp(s.v[k] + d, LIMITES[k]);
      }
    });
  }

  /** Calcula o final pela ordem definida no Documento 1 */
  function calcularFinal(s) {
    const v = s.v, f = s.f;
    if (v.omissao >= 6) v.coesao = clamp(v.coesao - 1, LIMITES.coesao);
    const algumNegativo = PERSONAGENS.some((p) => v.confianca[p] <= -1);
    if (f.luca_exposto && v.coesao <= 3) return 'muito_negativo';
    if (v.coesao >= 8 && v.dialogo >= 6 && !algumNegativo && !f.luca_exposto && f.sofia_permanece) return 'excelente';
    if (v.coesao >= 6 && v.dialogo >= 4 && !f.luca_exposto && f.sofia_permanece) return 'positivo';
    if (v.coesao >= 6) return 'agridoce';
    if (v.coesao >= 4) return 'intermediario';
    return 'negativo';
  }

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
    galeria: $('#galeria'), debug: $('#debug'), menu: $('#menu'), anuncio: $('#anuncio'),
  };

  let S = novoEstado();
  let historico = [];
  let ocupado = false;
  const DEBUG = /[?&]debug=1/.test(location.search);

  const STORY = window.STORY;
  const ORDEM_CAP = window.STORY_ORDEM || [];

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
    snapshot();
    S.i++;
    resolver();
    render();
    salvar();
  }

  function voltar() {
    if (!historico.length) return;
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
  const transparente = (b) => b.t === 'fn' || (b.t !== 'p' && !visivel(b)) || (b.t === 'p' && !visivel(b));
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
    return `<figure class="painel ${tipo}${novo ? ' entra' : ''}"><div class="arte">${arte}</div>${onom}<figcaption class="baloes">${bal}</figcaption></figure>`;
  }

  function renderPainel() {
    el.pagina.hidden = false; el.escolha.hidden = true; el.cartao.hidden = true;
    const pg = paginaAtual();
    const c = cena();
    const ate = pg.chunk.indexOf(S.i);
    const layout = escolherLayout(pg, c);
    let html = '';
    for (let k = 0; k <= ate; k++) html += htmlPainel(c[pg.chunk[k]], layout[k], k === ate);
    el.pagina.innerHTML = html;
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
  const aoMudarLayout = () => { if (!el.leitor.hidden && !el.pagina.hidden) render(); };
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

  function renderCartao(b) {
    el.pagina.hidden = true; el.escolha.hidden = true; el.cartao.hidden = false;
    if (b.t === 'cap') {
      el.cartao.className = 'cartao cap';
      el.cartao.innerHTML = `<div class="explosao" aria-hidden="true"></div><p class="ato">${esc(b.ato)}</p><h2>${esc(b.titulo)}</h2><p class="mes">${esc(b.mes)}</p><p class="selo-cap" aria-hidden="true">Coletivo Pertencer</p>`;
    } else if (b.t === 'final') {
      const F = FINAIS[S.final] || FINAIS[b.id];
      registrarFinal(S.final || b.id);
      el.cartao.className = 'cartao final final-' + (S.final || b.id);
      el.cartao.innerHTML = `<p class="ato">${esc(F.tipo)}</p><h2>${esc(F.titulo)}</h2>
        ${resumoPercurso()}
        <p class="mes">Você encontrou ${contarFinais()} de 6 finais.</p>
        <div class="acoes-final"><button type="button" class="btn" data-acao="reiniciar">Começar de novo</button>
        <button type="button" class="btn sec" data-acao="galeria">Ver finais encontrados</button></div>`;
    }
    el.btnAvancar.hidden = b.t === 'final';
    el.btnAvancar.textContent = 'Começar capítulo';
    if (b.t !== 'final') el.btnAvancar.focus({ preventScroll: true });
    anunciar(el.cartao.innerText);
  }

  function renderEscolha(b) {
    el.pagina.hidden = true; el.cartao.hidden = true; el.escolha.hidden = false;
    el.btnAvancar.hidden = true;
    const ops = b.ops.filter((o) => !o.se || o.se(S));
    const letras = 'ABCDEFG';
    el.escolha.innerHTML = `<h2 class="perg">${esc(txt(b.perg))}</h2>
      <ul class="panfletos">${ops.map((o, k) => `<li><button type="button" class="panfleto p${k % 4}" data-k="${k}"><span class="letra">${letras[k]}</span>${esc(txt(o.txt))}</button></li>`).join('')}</ul>`;
    el.escolha.querySelectorAll('.panfleto').forEach((btn) => {
      btn.addEventListener('click', () => {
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
    // contexto e progresso
    const capAtual = cena().cap || '';
    el.contexto.textContent = capAtual;
    const idx = ORDEM_CAP.indexOf(S.scene.split('_')[0]);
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
  function salvar() { store.set(SAVE_KEY, { S, historico: historico.slice(-60) }); }
  function carregar() {
    const d = store.get(SAVE_KEY);
    if (!d || !d.S || !STORY[d.S.scene]) return false;
    S = d.S; historico = d.historico || []; return true;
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
    if (typeof el.galeria.showModal === 'function') el.galeria.showModal(); else el.galeria.setAttribute('open', '');
  }

  /* ---------- início ---------- */
  function comecar(novo) {
    if (novo) { S = novoEstado(); historico = []; store.del(SAVE_KEY); }
    el.capa.hidden = true; el.leitor.hidden = false;
    resolver(); render(); salvar();
  }

  function voltarCapa() {
    el.leitor.hidden = true; el.capa.hidden = false;
    el.btnContinuar.hidden = !store.get(SAVE_KEY);
  }

  /* ---------- eventos ---------- */
  el.btnComecar.addEventListener('click', () => comecar(true));
  el.btnContinuar.addEventListener('click', () => { if (carregar()) comecar(false); else comecar(true); });
  el.btnAvancar.addEventListener('click', avancar);
  el.btnVoltar.addEventListener('click', voltar);
  el.pagina.addEventListener('click', (e) => { if (!e.target.closest('button')) avancar(); });
  el.cartao.addEventListener('click', (e) => {
    const a = e.target.closest('[data-acao]');
    if (!a) { if (passo() && passo().t === 'cap') avancar(); return; }
    if (a.dataset.acao === 'reiniciar') { comecar(true); }
    if (a.dataset.acao === 'galeria') mostrarGaleria();
  });
  document.querySelectorAll('[data-abrir="galeria"]').forEach((b) => b.addEventListener('click', mostrarGaleria));
  document.querySelectorAll('[data-fechar]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));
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
    if (el.leitor.hidden || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight' || ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button,a'))) { e.preventDefault(); avancar(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); voltar(); }
    const b = passo();
    if (b && b.t === 'esc' && /^[1-7]$/.test(e.key)) {
      const btn = el.escolha.querySelectorAll('.panfleto')[+e.key - 1];
      if (btn) btn.click();
    }
  });

  el.btnContinuar.hidden = !store.get(SAVE_KEY);

  // capa: retratos dos sete
  const ret = document.getElementById('elenco');
  if (ret) ret.innerHTML = PERSONAGENS.map((p) => `<figure>${window.ART.portrait(p, 'feliz')}<figcaption>${window.ART.CHARS[p].nome}</figcaption></figure>`).join('');

  // exposto para testes automatizados
  window.HQ = { estado: () => S, calcularFinal, aplicar, novoEstado, FINAIS };
})();
