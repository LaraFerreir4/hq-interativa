/* Validador da HQ: node tools/validar.js
   - confere destinos, personagens, cenários e fim de cada cena
   - simula leituras aleatórias e conta os finais alcançados */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const ctx = { window: {}, console };
vm.createContext(ctx);
['js/cenarios.js', 'js/art.js', 'js/story-1.js', 'js/story-2.js', 'js/story-3.js', 'js/story-4.js', 'js/story-5.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }));

const W = ctx.window, STORY = W.STORY, ART = W.ART;
const P7 = ['luca', 'maya', 'alex', 'helena', 'pedro', 'sofia', 'rafael'];
const LIM = { confianca: [-2, 3], coesao: [0, 10], reputacao: [0, 10], dialogo: [0, 10], omissao: [0, 99] };
const clamp = (n, [a, b]) => Math.max(a, Math.min(b, n));
function aplicar(s, ef) {
  if (!ef) return;
  for (const [k, d] of Object.entries(ef)) {
    if (k.startsWith('confianca.')) { const p = k.split('.')[1]; if (!(p in s.v.confianca)) throw new Error('confiança desconhecida ' + p); s.v.confianca[p] = clamp(s.v.confianca[p] + d, LIM.confianca); }
    else { if (!(k in LIM)) throw new Error('variável desconhecida ' + k); s.v[k] = clamp(s.v[k] + d, LIM[k]); }
  }
}
W.HQ = { aplicar };
function calcularFinal(s) {
  const v = s.v, f = s.f;
  if (v.omissao >= 6) v.coesao = clamp(v.coesao - 1, LIM.coesao);
  const neg = P7.some((p) => v.confianca[p] <= -1);
  if (f.luca_exposto && v.coesao <= 3) return 'muito_negativo';
  if (v.coesao >= 8 && v.dialogo >= 6 && !neg && !f.luca_exposto && f.sofia_permanece) return 'excelente';
  if (v.coesao >= 6 && v.dialogo >= 4 && !f.luca_exposto && f.sofia_permanece) return 'positivo';
  if (v.coesao >= 6) return 'agridoce';
  if (v.coesao >= 4) return 'intermediario';
  return 'negativo';
}

/* ---------- checagem estática ---------- */
const erros = [];
const BGS = new Set(ART.BG);
for (const [id, cena] of Object.entries(STORY)) {
  if (!Array.isArray(cena)) { erros.push(`${id}: não é lista`); continue; }
  const ult = cena[cena.length - 1];
  const fimOk = ult && (ult.t === 'go' && !ult.se || ult.t === 'esc' || ult.t === 'calcfinal' || ult.t === 'final');
  if (!fimOk) erros.push(`${id}: último passo não leva a lugar nenhum (${ult && ult.t})`);
  cena.forEach((b, i) => {
    if (b.t === 'go' && typeof b.to === 'string' && !STORY[b.to]) erros.push(`${id}[${i}]: destino inexistente ${b.to}`);
    if (b.t === 'esc') b.ops.forEach((o, k) => { if (o.go && !STORY[o.go]) erros.push(`${id} escolha ${b.id} op ${k}: destino inexistente ${o.go}`); if (!o.go && k < b.ops.length) erros.push(`${id} escolha ${b.id} op ${k}: sem destino`); });
    if (b.t === 'p') {
      if (b.bg && !BGS.has(b.bg)) erros.push(`${id}[${i}]: cenário desconhecido ${b.bg}`);
      (b.chars || []).forEach((c) => { if (!ART.CHARS[c.id]) erros.push(`${id}[${i}]: personagem desconhecido ${c.id}`); });
      (b.l || []).forEach((l) => { if (!['n', 'eu', 'sfx', 'loc', 'voz', 'doc', 'ref'].includes(l.q) && !ART.CHARS[l.q]) erros.push(`${id}[${i}]: falante desconhecido ${l.q}`); if (l.t.length > 230) erros.push(`${id}[${i}]: fala longa (${l.t.length})`); });
      if ((b.l || []).filter((l) => !['sfx', 'loc'].includes(l.q)).length > 3) erros.push(`${id}[${i}]: mais de 3 balões`);
    }
  });
}

/* ---------- simulação ---------- */
function novo() { const c = {}; P7.forEach((p) => (c[p] = 0)); return { v: { confianca: c, coesao: 3, reputacao: 3, dialogo: 2, omissao: 0 }, f: {}, c: {}, scene: 'inicio', i: 0 }; }
function jogar(escolhedor) {
  const s = novo(); let passos = 0; const visitadas = new Set();
  while (passos++ < 5000) {
    const cena = STORY[s.scene]; visitadas.add(s.scene);
    if (s.i >= cena.length) throw new Error('cena acabou: ' + s.scene);
    const b = cena[s.i];
    if (b.se && !b.se(s)) { s.i++; continue; }
    if (b.t === 'fn') { b.fn(s); s.i++; continue; }
    if (b.t === 'go') { s.scene = typeof b.to === 'function' ? b.to(s) : b.to; s.i = 0; continue; }
    if (b.t === 'calcfinal') { s.final = calcularFinal(s); s.scene = 'final_' + s.final; s.i = 0; continue; }
    if (b.t === 'final') return { s, visitadas };
    if (b.t === 'p') { (b.l || []).forEach((l) => { if (l.se) l.se(s); }); (b.chars || []).forEach((c) => c.se && c.se(s)); s.i++; continue; }
    if (b.t === 'cap') { s.i++; continue; }
    if (b.t === 'esc') {
      const ops = b.ops.filter((o) => !o.se || o.se(s));
      const k = escolhedor(b, ops, s);
      const o = ops[k]; s.c[b.id] = 'ABCDEFG'[k];
      aplicar(s, o.ef); if (o.f) Object.assign(s.f, o.f); if (o.fn) o.fn(s);
      if (o.go) { s.scene = o.go; s.i = 0; } else s.i++;
      continue;
    }
    throw new Error('passo desconhecido ' + b.t);
  }
  throw new Error('laço infinito');
}

const contagem = {}; const todasVisitadas = new Set(); const N = 30000;
for (let n = 0; n < N; n++) {
  const { s, visitadas } = jogar((b, ops) => Math.floor(Math.random() * ops.length));
  contagem[s.final] = (contagem[s.final] || 0) + 1; visitadas.forEach((v) => todasVisitadas.add(v));
}
// percursos guiados: sempre a 1ª opção (exceto 1.1) e sempre a última
const melhor = jogar((b, ops) => (b.id === '1.1' ? 0 : 0)).s.final;
const pior = jogar((b, ops) => ops.length - 1).s.final;

const naoVisitadas = Object.keys(STORY).filter((k) => !todasVisitadas.has(k));
console.log('Cenas:', Object.keys(STORY).length, '| escolhas:', Object.values(STORY).flat().filter((b) => b.t === 'esc').length);
console.log('Finais em', N, 'leituras aleatórias:', contagem);
console.log('Sempre opção A ->', melhor, '| sempre última opção ->', pior);
if (naoVisitadas.length) console.log('Cenas nunca visitadas:', naoVisitadas);
if (erros.length) { console.log('\nERROS:'); erros.forEach((e) => console.log(' -', e)); process.exit(1); }
const faltando = ['excelente', 'positivo', 'agridoce', 'intermediario', 'negativo', 'muito_negativo'].filter((f) => !contagem[f]);
if (faltando.length) { console.log('Finais não alcançados:', faltando); process.exit(1); }
console.log('OK: nenhum erro estrutural e os 6 finais são alcançáveis.');
