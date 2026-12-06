/* Validador da HQ: node tools/validar.js
   - confere destinos, personagens, cenários e fim de cada cena
   - simula leituras aleatórias e conta os finais alcançados
   - avisa de quadros que nunca aparecem em nenhuma leitura
   - confere o diário (js/diario.js) e as fichas (js/fichas.js)
   - procura marcas de gênero no texto do protagonista
   Usa as mesmas regras do jogo (js/regras.js), então não diverge do motor. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const ctx = { window: {}, console };
vm.createContext(ctx);
['js/regras.js', 'js/cenarios.js', 'js/art.js', 'js/story-1.js', 'js/story-2.js', 'js/story-3.js', 'js/story-4.js', 'js/story-5.js', 'js/diario.js', 'js/fichas.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }));

const W = ctx.window, STORY = W.STORY, ART = W.ART, R = W.REGRAS;
W.HQ = { aplicar: R.aplicar };

/* ---------- checagem estática ---------- */
const erros = [];
const avisos = [];
const BGS = new Set(ART.BG);
const FALANTES = ['n', 'eu', 'sfx', 'loc', 'voz', 'doc', 'ref'];
for (const [id, cena] of Object.entries(STORY)) {
  if (!Array.isArray(cena)) { erros.push(`${id}: não é lista`); continue; }
  const ult = cena[cena.length - 1];
  const fimOk = ult && ((ult.t === 'go' && !ult.se) || ult.t === 'esc' || ult.t === 'calcfinal' || ult.t === 'final');
  if (!fimOk) erros.push(`${id}: último passo não leva a lugar nenhum (${ult && ult.t})`);
  cena.forEach((b, i) => {
    if (b.t === 'go' && typeof b.to === 'string' && !STORY[b.to]) erros.push(`${id}[${i}]: destino inexistente ${b.to}`);
    if (b.t === 'esc') b.ops.forEach((o, k) => {
      if (!o.go) erros.push(`${id} escolha ${b.id} op ${k}: sem destino`);
      else if (!STORY[o.go]) erros.push(`${id} escolha ${b.id} op ${k}: destino inexistente ${o.go}`);
    });
    if (b.t === 'p') {
      if (b.bg && !BGS.has(b.bg)) erros.push(`${id}[${i}]: cenário desconhecido ${b.bg}`);
      (b.chars || []).forEach((c) => { if (!ART.CHARS[c.id]) erros.push(`${id}[${i}]: personagem desconhecido ${c.id}`); });
      (b.l || []).forEach((l) => {
        if (!FALANTES.includes(l.q) && !ART.CHARS[l.q]) erros.push(`${id}[${i}]: falante desconhecido ${l.q}`);
        if (l.t.length > 230) erros.push(`${id}[${i}]: fala longa (${l.t.length})`);
      });
    }
  });
}

/* ---------- simulação ---------- */
const mostrados = new Set();
const baloesDemais = new Set();
function jogar(escolhedor) {
  const s = R.novoEstado(); let passos = 0;
  while (passos++ < 5000) {
    const cena = STORY[s.scene];
    if (s.i >= cena.length) throw new Error('cena acabou: ' + s.scene);
    const b = cena[s.i];
    if (b.se && !b.se(s)) { s.i++; continue; }
    if (b.t === 'fn') { b.fn(s); s.i++; continue; }
    if (b.t === 'go') { s.scene = typeof b.to === 'function' ? b.to(s) : b.to; s.i = 0; continue; }
    if (b.t === 'calcfinal') { s.final = R.calcularFinal(s); s.scene = 'final_' + s.final; s.i = 0; continue; }
    mostrados.add(s.scene + '#' + s.i);
    if (b.t === 'final') return s;
    if (b.t === 'p') {
      const visiveis = (b.l || []).filter((l) => !l.se || l.se(s)).filter((l) => l.q !== 'sfx' && l.q !== 'loc');
      if (visiveis.length > 3) baloesDemais.add(`${s.scene}[${s.i}]: ${visiveis.length} balões visíveis (máximo 3)`);
      s.i++; continue;
    }
    if (b.t === 'cap') { s.i++; continue; }
    if (b.t === 'esc') {
      const ops = b.ops.filter((o) => !o.se || o.se(s));
      const k = escolhedor(b, ops, s);
      const o = ops[k]; s.c[b.id] = 'ABCDEFG'[k];
      R.aplicar(s, o.ef); if (o.f) Object.assign(s.f, o.f); if (o.fn) o.fn(s);
      if (o.go) { s.scene = o.go; s.i = 0; } else s.i++;
      continue;
    }
    throw new Error('passo desconhecido ' + b.t);
  }
  throw new Error('laço infinito');
}

const contagem = {}; const N = 30000;
const ultimoEstado = [];
for (let n = 0; n < N; n++) {
  const s = jogar((b, ops) => Math.floor(Math.random() * ops.length));
  contagem[s.final] = (contagem[s.final] || 0) + 1;
  if (n % 500 === 0) ultimoEstado.push(s);
}
// percursos guiados: sempre a 1ª opção, sempre a do meio, sempre a última
const melhor = jogar(() => 0).final;
const meio = jogar((b, ops) => Math.min(1, ops.length - 1)).final;
const pior = jogar((b, ops) => ops.length - 1).final;
baloesDemais.forEach((m) => erros.push(m));

/* quadros que nunca aparecem (provavelmente condição impossível) */
for (const [id, cena] of Object.entries(STORY)) {
  cena.forEach((b, i) => { if (b.t === 'p' && !mostrados.has(id + '#' + i)) avisos.push(`quadro nunca exibido em ${N} leituras: ${id}[${i}] (${(b.l && b.l[0] && b.l[0].t || '').slice(0, 50)})`); });
}

/* ---------- diário e fichas ---------- */
const D = W.DIARIO, F = W.FICHAS;
for (const [cena, chave] of Object.entries(D.ANTES)) {
  if (!STORY[cena]) erros.push(`diário: cena inexistente ${cena}`);
  if (!D.EN[chave]) erros.push(`diário: sem entrada para ${chave}`);
}
ultimoEstado.forEach((s) => {
  for (const [chave, e] of Object.entries(D.EN)) {
    try { const l = e.linhas(s); if (!Array.isArray(l) || !l.filter(Boolean).length) erros.push(`diário ${chave}: sem linhas`); } catch (err) { erros.push(`diário ${chave}: ${err.message}`); }
  }
});
for (const [id, cena] of Object.entries(STORY)) {
  const cap = cena.find((b) => b.t === 'cap');
  if (cap && id !== 'inicio' && !F[id.split('_')[0]] && !id.startsWith('final_')) avisos.push(`sem ficha "saiba mais" para ${id}`);
}

/* ---------- linguagem neutra para o protagonista ---------- */
const MARCAS = [/mim mesm[oa]/i, /obrigad[oa]/i, /sido esperad[oa]/i];
const textos = [];
for (const [id, cena] of Object.entries(STORY)) cena.forEach((b) => (b.l || []).forEach((l) => { if (l.q === 'eu' || l.q === 'voz') textos.push([id, l.t]); }));
Object.entries(D.EN).forEach(([k, e]) => ultimoEstado.slice(0, 20).forEach((s) => e.linhas(s).forEach((t) => textos.push(['diário ' + k, t]))));
textos.forEach(([onde, t]) => MARCAS.forEach((re) => { if (re.test(t)) avisos.push(`possível marca de gênero (${onde}): "${t.slice(0, 70)}"`); }));

console.log('Cenas:', Object.keys(STORY).length, '| escolhas:', Object.values(STORY).flat().filter((b) => b.t === 'esc').length);
console.log('Finais em', N, 'leituras aleatórias:', contagem);
console.log('Sempre 1ª opção ->', melhor, '| sempre a do meio ->', meio, '| sempre a última ->', pior);
if (avisos.length) { console.log('\nAVISOS:'); [...new Set(avisos)].forEach((e) => console.log(' -', e)); }
if (erros.length) { console.log('\nERROS:'); [...new Set(erros)].forEach((e) => console.log(' -', e)); process.exit(1); }
const faltando = ['excelente', 'positivo', 'agridoce', 'intermediario', 'negativo', 'muito_negativo'].filter((f) => !contagem[f]);
if (faltando.length) { console.log('Finais não alcançados:', faltando); process.exit(1); }
console.log('OK: nenhum erro estrutural e os 6 finais são alcançáveis.');
