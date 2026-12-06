/* =========================================================
   regras.js — regras do jogo, sem nada de interface
   Fonte única das variáveis, dos limites, dos efeitos e do
   cálculo do final. É usado pelo motor (engine.js) e também
   pelo validador (tools/validar.js), para os dois nunca
   divergirem.
   ========================================================= */
(function () {
  'use strict';

  const PERSONAGENS = ['luca', 'maya', 'alex', 'helena', 'pedro', 'sofia', 'rafael'];
  const LIMITES = { confianca: [-2, 3], coesao: [0, 10], reputacao: [0, 10], dialogo: [0, 10], omissao: [0, 99] };
  const clamp = (n, [a, b]) => Math.max(a, Math.min(b, n));

  /** Estado inicial de uma leitura. */
  function novoEstado() {
    const confianca = {};
    PERSONAGENS.forEach((p) => (confianca[p] = 0));
    return {
      v: { confianca, coesao: 3, reputacao: 3, dialogo: 2, omissao: 0 },
      f: {},          // flags (as que começam com "_" são internas)
      c: {},          // escolhas feitas: { '1.2': 'A' }
      scene: 'inicio',
      i: 0,
      final: null,
    };
  }

  /** Aplica efeitos no formato { 'confianca.luca': 1, coesao: -1 } */
  function aplicar(s, ef) {
    if (!ef) return;
    Object.entries(ef).forEach(([k, d]) => {
      if (k.startsWith('confianca.')) {
        const p = k.split('.')[1];
        if (!(p in s.v.confianca)) throw new Error('confiança desconhecida: ' + p);
        s.v.confianca[p] = clamp(s.v.confianca[p] + d, LIMITES.confianca);
      } else {
        if (!(k in LIMITES)) throw new Error('variável desconhecida: ' + k);
        s.v[k] = clamp(s.v[k] + d, LIMITES[k]);
      }
    });
  }

  /** Calcula o final. A primeira regra que bater vence (ver tabela no README). */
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

  window.REGRAS = { PERSONAGENS, LIMITES, clamp, novoEstado, aplicar, calcularFinal };
})();
