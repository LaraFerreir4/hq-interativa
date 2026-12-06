/* =========================================================
   cenarios.js — cenários detalhados (800 x 500)
   Perspectiva com ponto de fuga, luz direcional, sombras
   projetadas e perspectiva atmosférica. Traço fino e limpo
   no cenário; o traço grosso fica para os personagens.
   Carregar ANTES de art.js.
   ========================================================= */
(function () {
  'use strict';
  const W = 800, H = 500;

  /* ---------- traço do cenário: fino, cinza-azulado ---------- */
  const LN = 'stroke="#2E3040" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
  const LT = 'stroke="#2E3040" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"';
  const NO = 'stroke="none"';
  const pts = (a) => a.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const poly = (a, fill, st = LN, extra = '') => `<polygon points="${pts(a)}" fill="${fill}" ${st} ${extra}/>`;
  const rect = (x, y, w, h, fill, st = LN, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${st} ${extra}/>`;
  const line = (x1, y1, x2, y2, st = LT) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" ${st}/>`;
  const txt = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-family="Bangers, Impact, Arial Black, sans-serif" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${s}</text>`;
  const lerp = (a, b, t) => a + (b - a) * t;
  // gerador pseudoaleatório determinístico (cenas iguais a cada leitura)
  function rnd(seed) { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }

  /* ---------- gradientes e efeitos de luz ---------- */
  const DEFS = `
    <linearGradient id="cSkyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB7E6"/><stop offset="0.6" stop-color="#BFE2F4"/><stop offset="1" stop-color="#FCEFD9"/></linearGradient>
    <linearGradient id="cSkyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D3A7A"/><stop offset="0.45" stop-color="#C0587E"/><stop offset="0.8" stop-color="#F59E5B"/><stop offset="1" stop-color="#FFD58A"/></linearGradient>
    <linearGradient id="cSkyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1030"/><stop offset="1" stop-color="#2A3570"/></linearGradient>
    <radialGradient id="cSun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF8D6"/><stop offset="0.25" stop-color="#FFE9A3" stop-opacity="0.9"/><stop offset="1" stop-color="#FFE9A3" stop-opacity="0"/></radialGradient>
    <radialGradient id="cGlowWarm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE7A8" stop-opacity="0.85"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="cGlowCool" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#DDF3FF" stop-opacity="0.9"/><stop offset="1" stop-color="#DDF3FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="cGlowScreen" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#BFE6FF" stop-opacity="0.75"/><stop offset="1" stop-color="#BFE6FF" stop-opacity="0"/></radialGradient>
    <linearGradient id="cShaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></linearGradient>
    <linearGradient id="cShaftSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></linearGradient>
    <linearGradient id="cBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.02"/></linearGradient>
    <linearGradient id="cFloorShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
    <linearGradient id="cDepth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3FA" stop-opacity="0.28"/><stop offset="0.7" stop-color="#EAF3FA" stop-opacity="0.08"/><stop offset="1" stop-color="#EAF3FA" stop-opacity="0"/></linearGradient>
    <radialGradient id="cVignette" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0A0A1A" stop-opacity="0.38"/></radialGradient>
    <radialGradient id="cVignetteDark" cx="0.5" cy="0.45" r="0.72"><stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05050F" stop-opacity="0.7"/></radialGradient>
    <linearGradient id="cWallShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="cWallShadeR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="cHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.55"/></linearGradient>
    <pattern id="cCork" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#C99A63"/><circle cx="3" cy="4" r="1.2" fill="#A97A45"/><circle cx="10" cy="9" r="1" fill="#E0B57E"/><circle cx="7" cy="12" r="0.8" fill="#A97A45"/></pattern>
    <pattern id="cBrick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#C9775A"/><path d="M0,0.5 H40 M0,10.5 H40 M20,0.5 V10.5 M0,10.5 V20 M40,10.5 V20" stroke="#E7C2AE" stroke-width="1.2"/></pattern>
    <pattern id="cWood" width="60" height="12" patternUnits="userSpaceOnUse"><rect width="60" height="12" fill="#D9A46A"/><path d="M0,11.5 H60 M38,0 V12" stroke="#B9844C" stroke-width="1"/><path d="M4,6 q14,-3 28,0" stroke="#C99258" stroke-width="0.8" fill="none"/></pattern>
    <filter id="cBlur"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="cBlurSoft"><feGaussianBlur stdDeviation="2.2"/></filter>`;

  /* =========================================================
     FERRAMENTAS DE PERSPECTIVA (sala com 1 ponto de fuga)
     ========================================================= */
  function sala(o) {
    const b = o.back; // [x0, y0, x1, y1] parede do fundo
    const [bx0, by0, bx1, by1] = b;
    const lw = (t, f) => { const x = t * bx0, yt = t * by0, yb = H + t * (by1 - H); return [x, yt + f * (yb - yt)]; };
    const rw = (t, f) => { const x = W - t * (W - bx1), yt = t * by0, yb = H + t * (by1 - H); return [x, yt + f * (yb - yt)]; };
    const fl = (u, t) => { // ponto no piso: u = 0..1 da esquerda à direita, t = 0 frente .. 1 fundo
      const xl = lerp(0, bx0, t), xr = lerp(W, bx1, t), y = lerp(H, by1, t);
      return [lerp(xl, xr, u), y];
    };
    const cl = (u, t) => { const xl = lerp(0, bx0, t), xr = lerp(W, bx1, t), y = lerp(0, by0, t); return [lerp(xl, xr, u), y]; };
    const quadL = (t0, t1, f0, f1) => [lw(t0, f0), lw(t1, f0), lw(t1, f1), lw(t0, f1)];
    const quadR = (t0, t1, f0, f1) => [rw(t0, f0), rw(t1, f0), rw(t1, f1), rw(t0, f1)];
    const quadF = (u0, u1, t0, t1) => [fl(u0, t0), fl(u1, t0), fl(u1, t1), fl(u0, t1)];
    let s = '';
    s += poly([[0, 0], [W, 0], [bx1, by0], [bx0, by0]], o.teto || '#F1EEE8', LN);
    s += poly([[0, 0], [bx0, by0], [bx0, by1], [0, H]], o.lateral || '#DCD5C6', LN);
    s += poly([[W, 0], [bx1, by0], [bx1, by1], [W, H]], o.lateral2 || o.lateral || '#DCD5C6', LN);
    s += poly([[bx0, by1], [bx1, by1], [W, H], [0, H]], o.piso || '#C7B9A2', LN);
    s += rect(bx0, by0, bx1 - bx0, by1 - by0, o.fundo || '#E8E1D2', LN);
    // sombreamento das laterais (luz frontal suave)
    s += poly([[0, 0], [bx0, by0], [bx0, by1], [0, H]], 'url(#cWallShade)', NO);
    s += poly([[W, 0], [bx1, by0], [bx1, by1], [W, H]], 'url(#cWallShadeR)', NO);
    // rodapé
    if (o.rodape !== false) {
      s += poly(quadL(0, 1, 0.94, 1), o.rodapeCor || '#8E8270', LT);
      s += poly(quadR(0, 1, 0.94, 1), o.rodapeCor || '#8E8270', LT);
      s += rect(bx0, by1 - (by1 - by0) * 0.06, bx1 - bx0, (by1 - by0) * 0.06, o.rodapeCor || '#8E8270', LT);
    }
    // piso: linhas que fogem para o ponto de fuga + linhas transversais
    if (o.lajotas !== false) {
      for (let u = 0; u <= 1.001; u += 1 / (o.colunas || 10)) { const a = fl(u, 0), z = fl(u, 1); s += line(a[0], a[1], z[0], z[1], 'stroke="#2E3040" stroke-width="0.8" opacity="0.35"'); }
      for (let k = 1; k < (o.linhas || 9); k++) { const t = 1 - Math.pow(1 - k / (o.linhas || 9), 1.7); const a = fl(0, t), z = fl(1, t); s += line(a[0], a[1], z[0], z[1], 'stroke="#2E3040" stroke-width="0.8" opacity="0.35"'); }
    }
    // reflexo no piso
    if (o.brilho !== false) s += poly([fl(0.3, 1), fl(0.7, 1), fl(0.8, 0.2), fl(0.2, 0.2)], 'url(#cFloorShine)', NO, 'opacity="0.6"');
    // luminárias no teto
    if (o.luzes !== false) {
      [0.18, 0.45, 0.72].forEach((t) => {
        const a = cl(0.36, t), b2 = cl(0.64, t), c = cl(0.64, t + 0.07), d = cl(0.36, t + 0.07);
        s += poly([a, b2, c, d], '#FFFDF0', LT) + poly([a, b2, c, d], 'url(#cGlowCool)', NO, 'opacity="0.7"');
      });
    }
    return { s, lw, rw, fl, cl, quadL, quadR, quadF, b };
  }

  /* ---------- objetos reutilizáveis ---------- */
  function janelaFundo(x, y, w, h, ceu = 'url(#cSkyDay)') {
    let s = rect(x, y, w, h, ceu, LN);
    s += `<ellipse cx="${x + w * 0.7}" cy="${y + h * 0.3}" rx="${w * 0.5}" ry="${h * 0.5}" fill="url(#cSun)" opacity="0.8"/>`;
    s += `<path d="M${x},${y + h * 0.78} q${w * 0.25},${-h * 0.18} ${w * 0.5},0 t${w * 0.5},0 V${y + h} H${x}Z" fill="#9CC3B0" opacity="0.8"/>`;
    s += line(x + w / 2, y, x + w / 2, y + h, LN) + line(x, y + h / 2, x + w, y + h / 2, LN);
    s += rect(x - 4, y + h, w + 8, 6, '#E9E4DA', LT);
    return s;
  }
  function arvore(x, y, r, cor = '#5E9E6E', sombra = '#3F7A56') {
    let s = `<path d="M${x - 5},${y} L${x - 7},${y - r * 0.9} L${x + 7},${y - r * 0.9} L${x + 5},${y}Z" fill="#7A5638" ${LT}/>`;
    const c = [[0, -1.45, 0.9], [-0.7, -1.15, 0.7], [0.7, -1.15, 0.72], [-0.35, -1.75, 0.6], [0.4, -1.8, 0.6]];
    c.forEach(([dx, dy, rr]) => { s += `<circle cx="${x + dx * r}" cy="${y + dy * r}" r="${rr * r}" fill="${cor}" ${LT}/>`; });
    c.slice(0, 3).forEach(([dx, dy, rr]) => { s += `<path d="M${x + dx * r - rr * r * 0.7},${y + dy * r + rr * r * 0.2} a${rr * r},${rr * r} 0 0 0 ${rr * r * 1.4},0" fill="${sombra}" opacity="0.45"/>`; });
    return s;
  }
  function nuvem(x, y, k = 1, op = 0.85) {
    return `<g opacity="${op}" fill="#FFFFFF"><ellipse cx="${x}" cy="${y}" rx="${60 * k}" ry="${16 * k}"/><ellipse cx="${x - 22 * k}" cy="${y - 10 * k}" rx="${26 * k}" ry="${16 * k}"/><ellipse cx="${x + 16 * k}" cy="${y - 16 * k}" rx="${30 * k}" ry="${20 * k}"/></g>`;
  }
  function morros(cores, base = 300) {
    // camadas com perspectiva atmosférica: mais longe = mais claro e azulado
    const forms = [
      `M0,${base - 60} C120,${base - 120} 220,${base - 70} 320,${base - 105} C430,${base - 140} 560,${base - 80} 660,${base - 112} C720,${base - 128} 770,${base - 100} 800,${base - 96} V${base} H0Z`,
      `M0,${base - 30} C90,${base - 70} 200,${base - 40} 300,${base - 66} C420,${base - 96} 520,${base - 44} 640,${base - 70} C710,${base - 84} 760,${base - 60} 800,${base - 58} V${base} H0Z`,
    ];
    return forms.map((d, i) => `<path d="${d}" fill="${cores[i]}" ${i === 1 ? LT : NO}/>`).join('');
  }
  function predio(x, y, w, h, cor, janelas = [5, 2], corJ = '#BFD9EA') {
    let s = rect(x, y, w, h, cor, LN);
    s += rect(x - 6, y - 8, w + 12, 10, '#8C8378', LT);
    const [nc, nl] = janelas, gx = w / nc, gy = (h - 20) / nl;
    for (let i = 0; i < nc; i++) for (let j = 0; j < nl; j++) {
      const wx = x + i * gx + gx * 0.18, wy = y + 12 + j * gy + gy * 0.15, ww = gx * 0.64, wh = gy * 0.6;
      s += rect(wx, wy, ww, wh, corJ, LT) + line(wx, wy + wh * 0.5, wx + ww, wy + wh * 0.5) + `<polygon points="${wx},${wy} ${wx + ww * 0.45},${wy} ${wx},${wy + wh * 0.6}" fill="#FFFFFF" opacity="0.45"/>`;
    }
    return s;
  }
  function estante(q, cores, seed) {
    // q = quadrilátero [topo-esq, topo-dir, base-dir, base-esq] em perspectiva
    const r = rnd(seed); let s = poly(q, '#9B6B43', LN);
    const prat = 5;
    for (let k = 0; k < prat; k++) {
      const f0 = k / prat, f1 = (k + 1) / prat;
      const P = (u, f) => [lerp(lerp(q[0][0], q[1][0], u), lerp(q[3][0], q[2][0], u), f), lerp(lerp(q[0][1], q[1][1], u), lerp(q[3][1], q[2][1], u), f)];
      let u = 0.02;
      while (u < 0.97) {
        const w = 0.025 + r() * 0.035, hgt = 0.55 + r() * 0.35;
        const a = P(u, f1 - (f1 - f0) * hgt), b = P(u + w, f1 - (f1 - f0) * hgt), c = P(u + w, f1 - 0.02 * (f1 - f0)), d = P(u, f1 - 0.02 * (f1 - f0));
        s += poly([a, b, c, d], cores[Math.floor(r() * cores.length)], 'stroke="#2E3040" stroke-width="0.6"');
        u += w + 0.004;
      }
      const a = P(0, f1), b = P(1, f1); s += line(a[0], a[1], b[0], b[1], 'stroke="#5B3B22" stroke-width="3"');
    }
    return s;
  }
  function luminariaPendente(x, y, comp = 40, cor = '#2E3040') {
    return line(x, 0, x, y - 10, 'stroke="#2E3040" stroke-width="1.2"') +
      `<path d="M${x - comp / 2},${y} L${x - comp / 4},${y - 14} H${x + comp / 4} L${x + comp / 2},${y}Z" fill="${cor}" ${LT}/>` +
      `<ellipse cx="${x}" cy="${y + 30}" rx="${comp * 2.2}" ry="${comp * 1.4}" fill="url(#cGlowWarm)"/>`;
  }
  function cadeiraPlateia(x, y, k, cor) {
    return `<path d="M${x - 26 * k},${y} v${-34 * k} q${26 * k},${-14 * k} ${52 * k},0 v${34 * k}Z" fill="${cor}" stroke="#08080F" stroke-width="1.2"/>`;
  }
  const atmosfera = (tipo = 'dia') => (tipo === 'escuro' ? rect(0, 0, W, H, 'url(#cVignetteDark)', NO) : rect(0, 0, W, H, 'url(#cVignette)', NO));

  /* =========================================================
     CENÁRIOS
     ========================================================= */
  const C = {};

  C.portao = () => {
    let s = rect(0, 0, W, H, 'url(#cSkyDay)', NO);
    s += `<circle cx="660" cy="80" r="120" fill="url(#cSun)"/>` + nuvem(170, 70, 1.1) + nuvem(470, 46, 0.8, 0.7);
    s += morros(['#B9CFDC', '#A6C4B4'], 250);
    s += rect(0, 248, W, 6, '#9DB89F', NO);
    // prédio da escola
    s += predio(150, 120, 500, 140, '#F2EDE2', [8, 2]);
    s += rect(150, 120, 500, 140, 'url(#cWallShadeR)', NO, 'opacity="0.6"');
    s += rect(190, 148, 420, 32, '#2F6B4F', LN) + txt(400, 171, 'ESCOLA TÉCNICA INTEGRADA VALE VERDE', 17, '#FFFFFF', 'textLength="390" lengthAdjust="spacingAndGlyphs"');
    s += rect(350, 200, 100, 60, '#5D6B78', LN) + line(400, 200, 400, 260, LN);
    s += rect(0, 300, W, H - 300, 'none', NO); // espaço
    // grade e calçada
    s += rect(0, 258, W, 52, '#D8D2C6', LN);
    for (let x = 6; x < W; x += 16) s += line(x, 258, x, 300, 'stroke="#3A3C4C" stroke-width="2"');
    s += line(0, 266, W, 266, 'stroke="#3A3C4C" stroke-width="3"') + line(0, 298, W, 298, 'stroke="#3A3C4C" stroke-width="3"');
    s += rect(0, 300, W, 200, '#B9B6AE', LN);
    for (let k = 0; k < 6; k++) { const y = 312 + k * k * 6; s += line(0, y, W, y, 'stroke="#2E3040" stroke-width="0.8" opacity="0.3"'); }
    s += poly([[0, 360], [W, 360], [W, 372], [0, 372]], '#8E8B84', LT);
    s += rect(0, 372, W, 128, '#6E7178', NO);
    s += line(0, 436, W, 436, 'stroke="#F2F2F2" stroke-width="5" stroke-dasharray="40 30"');
    // ônibus
    s += `<g transform="translate(520,300)">` + rect(0, 0, 250, 110, '#FFD21F', LN) + rect(0, 70, 250, 14, '#2E3040', NO) +
      [12, 70, 128].map((x) => rect(x, 14, 50, 38, '#BFE0F2', LT) + `<polygon points="${x},14 ${x + 22},14 ${x},40" fill="#fff" opacity="0.5"/>`).join('') +
      rect(196, 14, 44, 70, '#9FC8DE', LT) + `<circle cx="50" cy="112" r="20" fill="#1E1E28"/><circle cx="50" cy="112" r="8" fill="#9A9AA6"/><circle cx="200" cy="112" r="20" fill="#1E1E28"/><circle cx="200" cy="112" r="8" fill="#9A9AA6"/>` +
      txt(110, 64, 'ESCOLAR', 16, '#2E3040', 'textLength="80" lengthAdjust="spacingAndGlyphs"') + `</g>`;
    s += `<ellipse cx="645" cy="420" rx="140" ry="10" fill="#000" opacity="0.18"/>`;
    s += arvore(70, 300, 70) + `<ellipse cx="110" cy="304" rx="110" ry="10" fill="#000" opacity="0.15"/>`;
    s += rect(0, 0, W, H, 'url(#cDepth)', NO) + atmosfera();
    return s;
  };

  C.onibus = () => {
    let s = rect(0, 0, W, H, 'url(#cSkyDay)', NO) + `<circle cx="120" cy="70" r="110" fill="url(#cSun)"/>` + nuvem(560, 60, 1);
    s += morros(['#BCD1DE', '#A9C7B6'], 230);
    s += predio(420, 110, 360, 120, '#F2EDE2', [6, 2]);
    s += rect(0, 228, W, 30, '#D8D2C6', LN) + rect(0, 258, W, 242, '#6E7178', NO);
    // ônibus grande, de lado
    s += `<g transform="translate(40,170)">` + rect(0, 0, 720, 230, '#FFD21F', LN) + `<path d="M0,0 h720 v20 h-720Z" fill="#F2B90F"/>` +
      rect(0, 150, 720, 22, '#2E3040', NO) + [20, 160, 300, 440].map((x) => rect(x, 36, 120, 90, '#BFE0F2', LN) + `<polygon points="${x},36 ${x + 55},36 ${x},96" fill="#fff" opacity="0.45"/>` + line(x + 60, 36, x + 60, 126)).join('') +
      rect(590, 36, 100, 170, '#9FC8DE', LN) + line(640, 36, 640, 206) + txt(270, 196, 'TRANSPORTE ESCOLAR', 24, '#2E3040', 'textLength="260" lengthAdjust="spacingAndGlyphs"') +
      `<circle cx="140" cy="232" r="38" fill="#1E1E28"/><circle cx="140" cy="232" r="15" fill="#9A9AA6"/><circle cx="580" cy="232" r="38" fill="#1E1E28"/><circle cx="580" cy="232" r="15" fill="#9A9AA6"/></g>`;
    s += `<ellipse cx="400" cy="440" rx="380" ry="18" fill="#000" opacity="0.22"/>` + atmosfera();
    return s;
  };

  C.corredor = () => {
    const R = sala({ back: [330, 150, 470, 290], teto: '#EEEAE2', lateral: '#E3DCCB', piso: '#CDBFA8', fundo: '#E8E1D2', linhas: 10, colunas: 8 });
    let s = R.s;
    // janela iluminada no fim do corredor
    s += janelaFundo(360, 170, 80, 80) + `<ellipse cx="400" cy="230" rx="160" ry="120" fill="url(#cGlowWarm)" opacity="0.9"/>`;
    // armários dos dois lados
    const cores = ['#3C86C6', '#3C86C6', '#E05A8C', '#3C86C6', '#F2C230'];
    for (let i = 0; i < 9; i++) {
      const t0 = 0.08 + i * 0.1, t1 = t0 + 0.095;
      if (t1 > 0.98) break;
      [R.quadL, R.quadR].forEach((Q, side) => {
        const q = Q(t0, t1, 0.36, 0.92);
        s += poly(q, cores[(i + side * 2) % cores.length], LT);
        const mid = Q(t0, t1, 0.5, 0.56); s += poly(mid, '#000', NO, 'opacity="0.12"');
        const tr = Q(t0 + 0.02, t0 + 0.03, 0.62, 0.66); s += poly(tr, '#2E3040', NO);
      });
    }
    // cartazes
    s += poly(R.quadL(0.12, 0.2, 0.14, 0.3), '#FFE45C', LT) + poly(R.quadL(0.25, 0.3, 0.16, 0.28), '#F7F7F2', LT) + poly(R.quadR(0.15, 0.24, 0.12, 0.3), '#F49AC1', LT);
    // feixes de luz vindos do fundo
    s += poly([[360, 250], [440, 250], [560, H], [240, H]], 'url(#cShaft)', NO, 'opacity="0.6"');
    s += rect(0, 0, W, H, 'url(#cDepth)', NO) + atmosfera();
    return s;
  };

  C.sala = () => {
    const R = sala({ back: [150, 70, 650, 300], teto: '#F0EDE6', lateral: '#DCE6EA', fundo: '#E5EDF0', piso: '#CDB89A', linhas: 8, colunas: 12 });
    let s = R.s;
    // quadro
    s += rect(220, 105, 360, 140, '#2D5C4E', LN) + rect(212, 245, 376, 10, '#B88E61', LT);
    s += `<text x="400" y="185" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="30" fill="#F2F2EA" opacity="0.92">O que a escola não vê?</text>`;
    s += `<path d="M240,225 q40,-6 80,0" stroke="#F2F2EA" stroke-width="2" fill="none" opacity="0.5"/>`;
    s += `<circle cx="615" cy="105" r="14" fill="#fff" ${LT}/>` + line(615, 105, 615, 96) + line(615, 105, 621, 108);
    // janelas na parede direita com luz entrando
    [[0.12, 0.34], [0.46, 0.66]].forEach(([a, b]) => {
      const q = R.quadR(a, b, 0.18, 0.6); s += poly(q, 'url(#cSkyDay)', LN);
      const m = R.quadR(a, b, 0.39, 0.4); s += poly(m, '#2E3040', NO);
      const piso = [R.fl(0.98 - a * 0.3, a + 0.1), R.fl(0.98 - b * 0.3, b + 0.1), R.fl(0.55 - b * 0.2, b), R.fl(0.55 - a * 0.2, a)];
      s += poly([q[0], q[1], piso[1], piso[0]], 'url(#cShaftSide)', NO, 'opacity="0.45"') + poly(piso, '#FFF4D0', NO, 'opacity="0.35"');
    });
    // carteiras em perspectiva
    for (let fila = 0; fila < 3; fila++) for (let col = 0; col < 4; col++) {
      const t = 0.55 + fila * 0.13, u = 0.12 + col * 0.22;
      const q = R.quadF(u, u + 0.13, t, t + 0.06);
      const up = q.map((p) => [p[0], p[1] - 26 * (1 - t * 0.6)]);
      s += poly(up, '#D6B07E', LT) + line(up[3][0], up[3][1], q[3][0], q[3][1]) + line(up[2][0], up[2][1], q[2][0], q[2][1]);
    }
    s += atmosfera();
    return s;
  };

  C.biblioteca = () => {
    const R = sala({ back: [250, 80, 550, 300], teto: '#EDE3D6', lateral: '#E9DCCB', fundo: '#EFE3D0', piso: '#B9946B', lajotas: false, luzes: false, rodape: false });
    let s = R.s;
    s += rect(0, 0, W, H, 'none', NO);
    // assoalho de tábuas
    for (let u = 0; u <= 1.001; u += 1 / 14) { const a = R.fl(u, 0), z = R.fl(u, 1); s += line(a[0], a[1], z[0], z[1], 'stroke="#7A5638" stroke-width="0.9" opacity="0.55"'); }
    // janela em arco no fundo, luz quente
    s += `<path d="M340,290 V150 a60,60 0 0 1 120,0 V290Z" fill="url(#cSkyDay)" ${LN}/>` + line(400, 90, 400, 290, LN) + line(340, 200, 460, 200, LN);
    s += `<ellipse cx="400" cy="200" rx="200" ry="150" fill="url(#cGlowWarm)"/>`;
    s += poly([[340, 290], [460, 290], [600, H], [200, H]], 'url(#cShaft)', NO, 'opacity="0.55"');
    // estantes em perspectiva dos dois lados
    const cores = ['#3C6FB0', '#C2463B', '#E3B23C', '#2F8A6E', '#7B4C9E', '#E9E2D0', '#D9774A'];
    s += estante(R.quadL(0.02, 0.98, 0.08, 0.95), cores, 7);
    s += estante(R.quadR(0.02, 0.98, 0.08, 0.95), cores, 13);
    s += estante([[255, 120], [335, 120], [335, 290], [255, 290]], cores, 21) + estante([[465, 120], [545, 120], [545, 290], [465, 290]], cores, 29);
    // luminárias pendentes
    s += luminariaPendente(300, 110, 30) + luminariaPendente(500, 110, 30);
    // planta
    s += `<path d="M520,300 l8,-30 h28 l8,30Z" fill="#B5603E" ${LT}/>` + [[-14, -50], [0, -64], [14, -52], [-6, -40], [8, -40]].map(([dx, dy]) => `<ellipse cx="${542 + dx}" cy="${270 + dy * 0.6}" rx="10" ry="20" fill="#4E8E5E" ${LT} transform="rotate(${dx * 2} ${542 + dx} ${270 + dy * 0.6})"/>`).join('');
    s += rect(0, 0, W, H, 'url(#cDepth)', NO) + atmosfera();
    return s;
  };

  C.livraria = () => {
    let s = C.biblioteca();
    s += rect(260, 34, 280, 46, '#2F3B5C', LN) + txt(400, 68, 'LIVRARIA PAPIRO', 30, '#FFE45C', 'letter-spacing="2"');
    s += `<ellipse cx="400" cy="60" rx="220" ry="60" fill="url(#cGlowWarm)" opacity="0.6"/>`;
    return s;
  };

  C.patio = () => {
    let s = rect(0, 0, W, H, 'url(#cSkyDay)', NO) + `<circle cx="130" cy="60" r="110" fill="url(#cSun)"/>` + nuvem(520, 50, 1) + nuvem(720, 80, 0.6, 0.6);
    s += morros(['#BED3E0', '#ABC9B9'], 200);
    // blocos laterais em perspectiva
    s += poly([[0, 40], [190, 110], [190, 300], [0, 360]], '#EFE8DA', LN) + poly([[0, 40], [190, 110], [190, 300], [0, 360]], 'url(#cWallShade)', NO);
    s += poly([[800, 40], [610, 110], [610, 300], [800, 360]], '#E7DFCF', LN) + poly([[800, 40], [610, 110], [610, 300], [800, 360]], 'url(#cWallShadeR)', NO);
    [[0.15, 0.4], [0.55, 0.8]].forEach(([a, b]) => {
      [0.18, 0.55].forEach((f) => {
        const L = (t, ff) => [t * 190, lerp(40, 110, t) + ff * lerp(320, 190, t)];
        const Rr = (t, ff) => [W - t * 190, lerp(40, 110, t) + ff * lerp(320, 190, t)];
        s += poly([L(a, f), L(b, f), L(b, f + 0.22), L(a, f + 0.22)], '#BFD9EA', LT) + poly([Rr(a, f), Rr(b, f), Rr(b, f + 0.22), Rr(a, f + 0.22)], '#BFD9EA', LT);
      });
    });
    // muro do mural ao fundo
    s += rect(190, 150, 420, 150, '#F4EFE4', LN) + rect(215, 168, 370, 110, 'url(#cCork)', LN);
    s += txt(400, 162, 'MURAL DO PÁTIO', 14, '#2E3040');
    const r = rnd(5); for (let i = 0; i < 9; i++) { const x = 225 + i * 40 + r() * 8, y = 176 + (i % 3) * 32; s += rect(x, y, 30, 26, ['#FFFFFF', '#FFE45C', '#F49AC1', '#9FD3F0'][i % 4], LT, `transform="rotate(${(r() - 0.5) * 10} ${x + 15} ${y + 13})"`) + `<circle cx="${x + 15}" cy="${y + 3}" r="2.2" fill="#C2463B"/>`; }
    // chão com lajotas em perspectiva
    s += poly([[190, 300], [610, 300], [800, 360], [800, H], [0, H], [0, 360]], '#D9D4CA', LN);
    for (let k = 0; k <= 16; k++) { const u = k / 16; s += line(lerp(190, 610, u), 300, lerp(-200, 1000, u), H, 'stroke="#2E3040" stroke-width="0.8" opacity="0.3"'); }
    for (let k = 1; k < 7; k++) { const y = 300 + (H - 300) * Math.pow(k / 7, 1.6); s += line(0, y, W, y, 'stroke="#2E3040" stroke-width="0.8" opacity="0.3"'); }
    // árvores e sombras salpicadas
    s += arvore(150, 330, 60) + arvore(680, 330, 54, '#6AA878', '#477F5A');
    const r2 = rnd(9); for (let i = 0; i < 14; i++) s += `<ellipse cx="${80 + r2() * 640}" cy="${360 + r2() * 120}" rx="${18 + r2() * 30}" ry="${5 + r2() * 6}" fill="#2E3040" opacity="0.12"/>`;
    // banco
    s += rect(500, 340, 120, 10, '#B88E61', LT) + rect(510, 350, 6, 22, '#5B4636', NO) + rect(604, 350, 6, 22, '#5B4636', NO);
    s += rect(0, 0, W, H, 'url(#cDepth)', NO) + atmosfera();
    return s;
  };

  function muralClose(rasgado) {
    let s = rect(0, 0, W, H, '#EAE3D6', NO) + rect(0, 380, W, 120, 'url(#cBrick)', LN);
    s += rect(40, 30, 720, 350, '#7A5638', LN) + rect(56, 46, 688, 318, 'url(#cCork)', LT);
    s += `<ellipse cx="200" cy="80" rx="380" ry="220" fill="url(#cGlowWarm)" opacity="0.55"/>`;
    const r = rnd(rasgado ? 3 : 4);
    const avisos = [['Monitoria de Matemática', '#FFFFFF'], ['Feira de Ciências', '#9FD3F0'], ['Cantina: cardápio', '#FFE45C'], ['Achados e perdidos', '#F49AC1']];
    avisos.forEach(([t, c], i) => {
      const x = [80, 560, 600, 90][i], y = [70, 70, 230, 240][i];
      s += `<g transform="rotate(${(r() - 0.5) * 8} ${x + 60} ${y + 50})"><rect x="${x + 4}" y="${y + 5}" width="120" height="96" fill="#000" opacity="0.18"/>` + rect(x, y, 120, 96, c, LT) +
        `<text x="${x + 60}" y="${y + 30}" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="12" fill="#2E3040">${t}</text>` +
        [44, 56, 68, 80].map((yy) => line(x + 14, y + yy, x + 106, y + yy, 'stroke="#2E3040" stroke-width="1" opacity="0.4"')).join('') + `<circle cx="${x + 60}" cy="${y + 6}" r="4" fill="#C2463B" ${LT}/></g>`;
    });
    // o cartaz do coletivo
    s += `<g transform="rotate(-3 400 200)"><rect x="236" y="76" width="330" height="240" fill="#000" opacity="0.2"/>`;
    if (rasgado) {
      s += `<path d="M230,70 H400 L388,110 L410,150 L392,190 L414,232 L396,270 L408,310 H230Z" fill="#FFFFFF" ${LN}/>`;
      s += `<path d="M430,96 L418,136 L440,176 L422,216 L444,258 L426,296 L436,336 H560 V96Z" fill="#FFFFFF" ${LN} transform="rotate(9 500 216)"/>`;
      s += `<text x="300" y="130" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="26" fill="#0B5FA5">Aqui cabe</text><text x="300" y="162" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="26" fill="#0B5FA5">todo</text>`;
      s += `<text x="312" y="262" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="20" fill="#1B3FA0" transform="rotate(-6 312 262)">menos os normais</text>`;
      s += `<path d="M262,200 q20,-24 40,0 q20,24 40,0" stroke="#E05A8C" stroke-width="5" fill="none"/>`;
      s += `<path d="M380,200 l40,-8 M386,214 l36,-2" stroke="#2E3040" stroke-width="1.2"/>`;
    } else {
      s += rect(230, 70, 340, 240, '#FFFFFF', LN);
      s += `<path d="M400,70 L388,110 L410,150 L392,190 L414,232 L396,270 L408,310" stroke="#FFE45C" stroke-width="14" fill="none" opacity="0.9"/>`;
      s += `<path d="M400,70 L388,110 L410,150 L392,190 L414,232 L396,270 L408,310" stroke="#2E3040" stroke-width="1" fill="none" stroke-dasharray="5 4"/>`;
      s += `<text x="400" y="122" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="30" fill="#0B5FA5">Aqui cabe todo mundo</text>`;
      ['#E05A8C', '#3C86C6', '#F2C230', '#2F8A6E', '#7B4C9E'].forEach((c, i) => { s += `<path d="M${260 + i * 60},${200 + (i % 2) * 20} q14,-26 28,0 q-14,14 -28,0Z" fill="${c}" ${LT}/>`; });
      const r3 = rnd(11); for (let i = 0; i < 16; i++) s += `<path d="M${250 + r3() * 300},${250 + r3() * 50} q8,-6 16,0" stroke="${['#2E3040', '#E05A8C', '#3C86C6'][i % 3]}" stroke-width="1.5" fill="none"/>`;
    }
    s += `</g>`;
    s += atmosfera();
    return s;
  }
  C.mural_rasgado = () => muralClose(true);
  C.mural_remendado = () => muralClose(false);

  C.quadra = () => {
    const R = sala({ back: [140, 60, 660, 250], teto: '#C9CED6', lateral: '#B9C2CD', fundo: '#D3D8DF', piso: '#D9A46A', lajotas: false, luzes: false, rodape: false, brilho: false });
    let s = R.s;
    // tábuas e linhas da quadra
    for (let u = 0; u <= 1.001; u += 1 / 22) { const a = R.fl(u, 0), z = R.fl(u, 1); s += line(a[0], a[1], z[0], z[1], 'stroke="#B9844C" stroke-width="0.8" opacity="0.7"'); }
    const c1 = R.fl(0.5, 0), c2 = R.fl(0.5, 1); s += line(c1[0], c1[1], c2[0], c2[1], 'stroke="#FFFFFF" stroke-width="4"');
    s += `<ellipse cx="400" cy="${R.fl(0.5, 0.45)[1]}" rx="150" ry="34" fill="none" stroke="#FFFFFF" stroke-width="4"/>`;
    s += poly(R.quadF(0.05, 0.95, 0.02, 0.98), 'none', 'stroke="#FFFFFF" stroke-width="4"');
    // arquibancadas laterais com torcida
    const torcida = (Q, seed) => {
      const r = rnd(seed); let t = '';
      for (let k = 0; k < 5; k++) {
        const q = Q(0.05, 0.95, 0.3 + k * 0.1, 0.4 + k * 0.1); t += poly(q, k % 2 ? '#8892A0' : '#9AA4B2', LT);
        for (let i = 0; i < 16; i++) { const tt = 0.08 + i * 0.055, p = Q(tt, tt, 0.33 + k * 0.1, 0.33 + k * 0.1)[0]; t += `<circle cx="${p[0]}" cy="${p[1]}" r="${(1 - tt * 0.6) * 9}" fill="${['#E05A8C', '#3C86C6', '#F2C230', '#2F8A6E', '#C99572', '#5A3A28'][Math.floor(r() * 6)]}" ${'stroke="#2E3040" stroke-width="0.6"'}/>`; }
      }
      return t;
    };
    s += torcida(R.quadL, 3) + torcida(R.quadR, 8);
    // janelas altas com feixes de luz
    for (let i = 0; i < 5; i++) { const x = 170 + i * 96; s += rect(x, 72, 70, 50, 'url(#cSkyDay)', LT) + poly([[x, 122], [x + 70, 122], [x + 130, H], [x - 40, H]], 'url(#cBeam)', NO, 'opacity="0.35"'); }
    // tabela de basquete
    s += rect(370, 140, 60, 40, '#FFFFFF', LN) + rect(388, 160, 24, 14, 'none', LT) + `<ellipse cx="400" cy="184" rx="14" ry="4" fill="none" stroke="#E0592A" stroke-width="3"/>`;
    s += rect(240, 196, 320, 26, '#2F6B4F', LT) + txt(400, 216, 'CAMPEONATO INTERNO 2026', 18, '#FFE45C');
    s += atmosfera();
    return s;
  };
  C.banco_quadra = () => C.quadra() + rect(60, 360, 680, 22, '#C08A52', LN) + rect(60, 382, 680, 8, '#8E6238', LT) + rect(90, 390, 12, 70, '#3A3C4C', NO) + rect(698, 390, 12, 70, '#3A3C4C', NO) + `<ellipse cx="400" cy="470" rx="360" ry="14" fill="#000" opacity="0.18"/>`;

  C.lab = () => {
    const R = sala({ back: [160, 80, 640, 290], teto: '#EEF1F0', lateral: '#DCE9E4', fundo: '#E6F0EC', piso: '#BFC7CC', colunas: 12 });
    let s = R.s;
    // tela com código
    s += rect(200, 110, 230, 130, '#1C2533', LN);
    const r = rnd(2); for (let i = 0; i < 9; i++) s += rect(214 + (i % 3 === 0 ? 0 : 16), 124 + i * 12, 60 + r() * 120, 5, ['#55D6BE', '#F2C230', '#9FD3F0', '#F49AC1'][i % 4], NO, 'rx="2"');
    s += `<ellipse cx="315" cy="175" rx="170" ry="110" fill="url(#cGlowScreen)" opacity="0.5"/>`;
    // janela à direita
    s += janelaFundo(470, 110, 140, 110);
    s += poly([[470, 220], [610, 220], [700, 330], [520, 330]], '#FFF4D0', NO, 'opacity="0.35"');
    // bancadas
    s += poly([R.fl(0.04, 0.42), R.fl(0.96, 0.42), R.fl(0.96, 0.55), R.fl(0.04, 0.55)].map((p) => [p[0], p[1] - 40]), '#E9EEF0', LN);
    s += poly([R.fl(0.04, 0.42), R.fl(0.96, 0.42)].map((p) => [p[0], p[1] - 40]).concat([R.fl(0.96, 0.42), R.fl(0.04, 0.42)]), '#9AA7B4', LN);
    // equipamentos (osciloscópio, protoboard, ferro de solda)
    const topo = (u) => { const p = R.fl(u, 0.5); return [p[0], p[1] - 40]; };
    const o = topo(0.22); s += rect(o[0] - 34, o[1] - 50, 68, 46, '#3A4656', LN) + rect(o[0] - 28, o[1] - 44, 40, 30, '#1C2533', LT) + `<path d="M${o[0] - 26},${o[1] - 28} q6,-10 12,0 t12,0 t12,0" stroke="#55D6BE" stroke-width="2" fill="none"/>` + `<circle cx="${o[0] + 22}" cy="${o[1] - 34}" r="4" fill="#F2C230"/>`;
    const p2 = topo(0.62); s += rect(p2[0] - 44, p2[1] - 14, 88, 18, '#F4F4EE', LT) + [...Array(10)].map((_, i) => `<circle cx="${p2[0] - 38 + i * 8.5}" cy="${p2[1] - 5}" r="1.4" fill="#2E3040"/>`).join('') + `<path d="M${p2[0] - 30},${p2[1] - 8} q20,-26 50,-4" stroke="#E05A8C" stroke-width="2.5" fill="none"/><path d="M${p2[0] - 10},${p2[1] - 8} q20,-20 40,0" stroke="#3C86C6" stroke-width="2.5" fill="none"/>`;
    s += atmosfera();
    return s;
  };

  function auditorioBase(textoTela) {
    let s = rect(0, 0, W, H, '#14152B', NO);
    // palco e cortinas
    s += poly([[90, 40], [710, 40], [760, 300], [40, 300]], '#1E2042', NO);
    s += `<path d="M0,0 H170 C150,90 140,200 120,320 H0Z" fill="#8E1B3A" ${LN}/><path d="M800,0 H630 C650,90 660,200 680,320 H800Z" fill="#8E1B3A" ${LN}/>`;
    for (let i = 0; i < 6; i++) { s += line(20 + i * 24, 0, 10 + i * 20, 320, 'stroke="#5E0F25" stroke-width="2"') + line(780 - i * 24, 0, 790 - i * 20, 320, 'stroke="#5E0F25" stroke-width="2"'); }
    s += rect(0, 0, W, 26, '#6E1430', LN);
    // telão
    s += rect(170, 50, 460, 220, textoTela != null ? '#0D1020' : '#2A2D55', LN);
    if (textoTela != null) {
      s += `<rect x="170" y="50" width="460" height="220" fill="url(#cGlowScreen)" opacity="0.25"/>`;
      s += `<text x="400" y="170" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-size="${textoTela.length > 30 ? 24 : 32}" letter-spacing="1" fill="#F4F6FF">${textoTela}</text>`;
      // feixe do projetor e poeira no ar
      s += poly([[392, 0], [408, 0], [630, 270], [170, 270]], 'url(#cBeam)', NO, 'opacity="0.22"');
      const r = rnd(17); for (let i = 0; i < 26; i++) s += `<circle cx="${250 + r() * 300}" cy="${30 + r() * 220}" r="${0.8 + r() * 1.4}" fill="#FFFFFF" opacity="${0.3 + r() * 0.4}"/>`;
    } else {
      // canhões de luz
      s += poly([[250, 0], [270, 0], [420, 300], [240, 300]], 'url(#cBeam)', NO, 'opacity="0.3"') + poly([[530, 0], [550, 0], [560, 300], [380, 300]], 'url(#cBeam)', NO, 'opacity="0.3"');
    }
    s += rect(30, 300, 740, 26, '#3A2A2E', LN);
    // plateia em silhueta, fileiras em curva
    for (let r2 = 0; r2 < 4; r2++) {
      const y = 360 + r2 * 46, k = 0.8 + r2 * 0.18;
      for (let i = 0; i < 12; i++) {
        const x = 30 + i * 68 + (r2 % 2) * 30;
        s += `<circle cx="${x}" cy="${y - 44 * k}" r="${14 * k}" fill="#08080F"/>` + cadeiraPlateia(x, y, k, '#2B1D33');
      }
    }
    s += atmosfera('escuro');
    return s;
  }
  C.auditorio = () => auditorioBase(null);
  C.telao = (t) => auditorioBase((t || 'FESTIVAL DE CONVIVÊNCIA').replace(/&/g, '&amp;').replace(/</g, '&lt;'));

  C.planilha = () => {
    let s = rect(0, 0, W, H, '#1A1D2E', NO) + `<ellipse cx="400" cy="250" rx="460" ry="300" fill="url(#cGlowScreen)" opacity="0.35"/>`;
    s += rect(40, 14, 720, 430, '#2B2E3C', LN) + rect(56, 30, 688, 398, '#FFFFFF', LT);
    const rows = [['ALEX', 'Comportamento incompatível com o gênero', '#F45B7A'], ['HELENA', 'Questionamento recorrente de professores', '#F7D046'], ['MAYA', 'Liderança de grupo de reivindicação', '#F7D046'], ['SOFIA', 'Verificar possível gravidez', '#F7D046'], ['PEDRO', '—', '#7DD3A8'], ['█████', '█████████████', '#F45B7A']];
    s += rect(56, 30, 688, 34, '#E9ECF1', LT) + `<text x="72" y="53" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#2E3040">FAROL — CONVIVÊNCIA 2026</text>`;
    s += rect(56, 64, 688, 24, '#F4F6F9', LT) + ['Nome', 'Motivo', 'Cor'].map((h, i) => `<text x="${[72, 232, 652][i]}" y="81" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#5A5F73">${h}</text>`).join('');
    rows.forEach(([n, m, c], i) => {
      const y = 88 + i * 52;
      s += line(56, y + 52, 744, y + 52, 'stroke="#D5D9E2" stroke-width="1"') + line(220, 64, 220, 400, 'stroke="#D5D9E2" stroke-width="1"') + line(640, 64, 640, 400, 'stroke="#D5D9E2" stroke-width="1"');
      s += `<text x="72" y="${y + 32}" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#2E3040">${n}</text><text x="232" y="${y + 32}" font-family="Arial, sans-serif" font-size="14" fill="#2E3040">${m}</text>` + rect(652, y + 12, 80, 28, c, NO, 'rx="3"');
    });
    s += `<path d="M560,240 l0,26 l7,-7 l6,13 l5,-2 l-6,-13 l10,0Z" fill="#fff" stroke="#000" stroke-width="1.4"/>`;
    s += rect(0, 444, W, 56, '#3A3022', NO) + rect(300, 452, 200, 26, '#2B2E3C', LT);
    s += atmosfera('escuro');
    return s;
  };

  C.coordenacao = () => {
    const R = sala({ back: [180, 70, 620, 300], teto: '#EDE8E0', lateral: '#E2D8CA', fundo: '#EAE2D5', piso: '#B9AE9F', colunas: 10 });
    let s = R.s;
    // janela com persiana: listras de luz na parede
    s += rect(420, 100, 170, 130, 'url(#cSkyDay)', LN);
    for (let i = 0; i < 12; i++) s += rect(420, 100 + i * 11, 170, 6, '#E9E2D2', 'stroke="#2E3040" stroke-width="0.6"');
    for (let i = 0; i < 8; i++) s += poly([[190, 120 + i * 22], [400, 150 + i * 22], [400, 158 + i * 22], [190, 128 + i * 22]], '#FFF2C8', NO, 'opacity="0.45"');
    // arquivos e diplomas
    s += rect(200, 140, 90, 160, '#9AA1AE', LN) + [0, 1, 2, 3].map((i) => rect(208, 150 + i * 38, 74, 30, '#B4BAC5', LT) + rect(236, 162 + i * 38, 18, 4, '#2E3040', NO)).join('');
    s += rect(310, 110, 60, 44, '#FFFFFF', LT) + rect(316, 116, 48, 32, '#F2E3B8', NO);
    // mesa em perspectiva com computador
    const m = [R.fl(0.12, 0.38), R.fl(0.88, 0.38), R.fl(0.88, 0.62), R.fl(0.12, 0.62)].map((p) => [p[0], p[1] - 70]);
    s += poly(m, '#8E6B4A', LN) + poly([m[0], m[1], [m[1][0], m[1][1] + 60], [m[0][0], m[0][1] + 60]], '#6E5136', LN);
    s += rect(340, m[3][1] - 96, 120, 80, '#1C2533', LN) + rect(348, m[3][1] - 88, 104, 64, '#FFFFFF', NO) + ['#F45B7A', '#F7D046', '#7DD3A8', '#F7D046', '#F45B7A'].map((c, i) => rect(352, m[3][1] - 84 + i * 12, 96, 8, c, NO)).join('');
    s += rect(392, m[3][1] - 16, 16, 14, '#2E3040', NO);
    s += `<ellipse cx="400" cy="${m[3][1] - 56}" rx="120" ry="70" fill="url(#cGlowScreen)" opacity="0.35"/>`;
    // planta
    s += `<path d="M560,300 l6,-26 h30 l6,26Z" fill="#B5603E" ${LT}/>` + [[-12, -46], [2, -60], [16, -48]].map(([dx, dy]) => `<ellipse cx="${581 + dx}" cy="${262 + dy * 0.5}" rx="9" ry="22" fill="#4E8E5E" ${LT} transform="rotate(${dx * 2} ${581 + dx} ${262 + dy * 0.5})"/>`).join('');
    s += atmosfera();
    return s;
  };

  C.cantina = () => {
    const R = sala({ back: [150, 80, 650, 290], teto: '#F6EBDD', lateral: '#F2DCC4', fundo: '#F7E6D2', piso: '#D8C3A8', luzes: false });
    let s = R.s;
    s += rect(190, 96, 260, 90, '#2B3A33', LN) + txt(320, 124, 'CARDÁPIO', 22, '#FFE45C');
    ['Pão de queijo', 'Suco natural', 'Tapioca', 'Salada de frutas'].forEach((t, i) => { s += `<text x="${210 + (i % 2) * 120}" y="${150 + Math.floor(i / 2) * 22}" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="13" fill="#F2F2EA">${t}</text>`; });
    s += rect(480, 100, 120, 170, '#E9EEF2', LN) + rect(488, 108, 104, 154, '#CFE7F2', LT) + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => rect(494 + c * 25, 116 + r * 48, 16, 34, ['#F45B7A', '#F7D046', '#7DD3A8', '#3C86C6'][(r + c) % 4], 'stroke="#2E3040" stroke-width="0.6"', 'rx="3"')).join('')).join('');
    // balcão
    s += rect(150, 230, 500, 60, '#C46A42', LN) + rect(140, 222, 520, 12, '#E9D6BD', LN);
    s += luminariaPendente(260, 70, 36, '#2F6B4F') + luminariaPendente(400, 70, 36, '#2F6B4F') + luminariaPendente(540, 70, 36, '#2F6B4F');
    // mesas
    [[0.2, 0.5], [0.75, 0.55]].forEach(([u, t]) => { const q = R.quadF(u - 0.1, u + 0.1, t, t + 0.1).map((p) => [p[0], p[1] - 40]); s += poly(q, '#E3C9A3', LN) + line(lerp(q[3][0], q[2][0], 0.5), q[3][1], lerp(q[3][0], q[2][0], 0.5), q[3][1] + 40, 'stroke="#5B4636" stroke-width="4"'); });
    s += atmosfera();
    return s;
  };

  C.escada = () => {
    let s = rect(0, 0, W, H, '#E2E6ED', NO);
    s += rect(0, 0, W, H, 'url(#cWallShade)', NO);
    // janela alta com luz
    s += janelaFundo(560, 50, 150, 120);
    s += poly([[560, 170], [710, 170], [520, H], [260, H]], 'url(#cShaft)', NO, 'opacity="0.55"');
    // degraus subindo para a direita
    for (let i = 0; i < 9; i++) {
      const x = -40 + i * 92, y = 470 - i * 46;
      s += poly([[x, y], [x + 92, y - 12], [x + 92, y + 34], [x, y + 46]], '#C9CFD8', LT) + poly([[x + 92, y - 12], [x + 184, y - 12], [x + 184, y - 4], [x + 92, y - 4]], '#DCE1E8', NO);
      s += rect(x, y, 820, 4, '#9AA3B0', NO, 'opacity="0.6"');
    }
    // corrimão
    s += line(0, 360, 800, -10, 'stroke="#5A6474" stroke-width="7"') + line(0, 368, 800, -2, 'stroke="#2E3040" stroke-width="1.2"');
    for (let i = 0; i < 9; i++) s += line(40 + i * 92, 342 - i * 46, 40 + i * 92, 420 - i * 46, 'stroke="#5A6474" stroke-width="3"');
    s += `<ellipse cx="300" cy="320" rx="260" ry="80" fill="#000" opacity="0.08" filter="url(#cBlur)"/>`;
    s += atmosfera();
    return s;
  };

  C.estacionamento = () => {
    let s = rect(0, 0, W, H, 'url(#cSkyDusk)', NO) + `<circle cx="600" cy="210" r="160" fill="url(#cSun)"/>` + `<circle cx="600" cy="210" r="32" fill="#FFE9A3"/>`;
    s += nuvem(180, 80, 1.2, 0.35) + nuvem(420, 120, 0.8, 0.3);
    s += morros(['#B06A86', '#8D5679'], 230);
    // muro e prédio em contraluz
    s += predio(40, 120, 320, 110, '#6E5A7A', [5, 2], '#FFD58A');
    s += rect(0, 228, W, 52, '#7D6A80', LN) + rect(0, 228, W, 52, 'url(#cBrick)', NO, 'opacity="0.25"');
    s += rect(0, 280, W, 220, '#5C5A68', NO);
    for (let k = 0; k < 7; k++) { const x0 = 60 + k * 120; s += poly([[x0, 300], [x0 + 6, 300], [x0 - 60 + k * 20, H], [x0 - 72 + k * 20, H]], '#E8E2D8', NO, 'opacity="0.75"'); }
    // carros em silhueta com reflexo
    [[110, 300, '#2E3550'], [470, 296, '#3B2F45']].forEach(([x, y, c]) => {
      s += `<path d="M${x},${y + 50} l20,-30 q10,-14 30,-14 h90 q20,0 34,14 l26,30 h20 v28 h-240 v-28Z" fill="${c}" ${LN}/>` + rect(x + 60, y + 10, 50, 22, '#F6B88A', LT, 'opacity="0.7"') + rect(x + 120, y + 10, 46, 22, '#F6B88A', LT, 'opacity="0.7"') +
        `<circle cx="${x + 50}" cy="${y + 80}" r="18" fill="#141418"/><circle cx="${x + 190}" cy="${y + 80}" r="18" fill="#141418"/>`;
    });
    // poste com luz acesa
    s += rect(700, 120, 8, 200, '#2E3040', NO) + `<path d="M704,122 q30,-10 50,8" stroke="#2E3040" stroke-width="6" fill="none"/><ellipse cx="754" cy="134" rx="80" ry="60" fill="url(#cGlowWarm)"/>`;
    // sombras longas do fim de tarde
    s += poly([[0, 420], [800, 380], [800, 500], [0, 500]], '#1A1730', NO, 'opacity="0.25"');
    s += atmosfera('escuro');
    return s;
  };

  C.quarto = () => {
    let s = rect(0, 0, W, H, '#2C3166', NO);
    s += rect(0, 0, W, H, 'url(#cWallShade)', NO);
    // janela noturna com cidade
    s += rect(470, 50, 250, 200, 'url(#cSkyNight)', LN);
    const r = rnd(6); for (let i = 0; i < 22; i++) s += `<circle cx="${475 + r() * 240}" cy="${55 + r() * 100}" r="${0.6 + r()}" fill="#FFFFFF" opacity="0.8"/>`;
    s += `<circle cx="650" cy="95" r="20" fill="#FFF3C4"/><circle cx="660" cy="90" r="18" fill="#1B2350"/>`;
    for (let i = 0; i < 9; i++) { const h = 30 + r() * 60, x = 470 + i * 28; s += rect(x, 250 - h, 26, h, '#141A3E', NO); for (let j = 0; j < 3; j++) if (r() > 0.4) s += rect(x + 6 + (j % 2) * 9, 250 - h + 8 + j * 14, 5, 6, '#FFD58A', NO); }
    s += line(595, 50, 595, 250, LN) + line(470, 150, 720, 150, LN);
    s += poly([[470, 250], [720, 250], [800, 420], [420, 420]], '#9FB4FF', NO, 'opacity="0.12"');
    // pôsteres e mural de fotos
    s += rect(80, 60, 120, 160, '#E05A8C', LN) + `<circle cx="140" cy="120" r="30" fill="#FFE45C"/>` + rect(220, 80, 100, 70, '#F7F7F2', LT, 'transform="rotate(-4 270 115)"');
    // escrivaninha com luminária acesa
    s += rect(60, 300, 380, 18, '#7A5638', LN) + rect(80, 318, 14, 182, '#5B3F28', NO) + rect(406, 318, 14, 182, '#5B3F28', NO);
    s += `<path d="M120,300 l8,-60 l40,-30" stroke="#2E3040" stroke-width="6" fill="none"/><path d="M150,200 l50,10 l-14,26Z" fill="#F2C230" ${LT}/>`;
    s += `<ellipse cx="220" cy="300" rx="190" ry="120" fill="url(#cGlowWarm)" opacity="0.95"/>`;
    s += rect(240, 284, 70, 14, '#F7F7F2', LT, 'transform="rotate(-6 275 291)"') + rect(330, 270, 50, 30, '#3C86C6', LT);
    s += rect(0, 420, W, 80, '#22264F', NO);
    s += atmosfera('escuro');
    return s;
  };

  C.noite = () => {
    let s = rect(0, 0, W, H, 'url(#cSkyNight)', NO);
    const r = rnd(12); for (let i = 0; i < 70; i++) s += `<circle cx="${r() * W}" cy="${r() * 260}" r="${0.5 + r() * 1.3}" fill="#FFFFFF" opacity="${0.4 + r() * 0.5}"/>`;
    s += `<circle cx="640" cy="90" r="26" fill="#FFF3C4"/><circle cx="640" cy="90" r="80" fill="url(#cGlowCool)" opacity="0.4"/>`;
    s += `<path d="M0,300 C150,250 300,290 460,260 C600,236 700,270 800,250 V500 H0Z" fill="#1A2152"/>`;
    // casas com janelas acesas
    for (let i = 0; i < 7; i++) {
      const x = 20 + i * 112, h = 80 + r() * 50;
      s += rect(x, 360 - h, 96, h + 140, '#121738', LT) + `<polygon points="${x - 6},${360 - h} ${x + 48},${330 - h} ${x + 102},${360 - h}" fill="#0E1230" ${LT}/>`;
      for (let j = 0; j < 4; j++) if (r() > 0.35) { const wx = x + 12 + (j % 2) * 44, wy = 380 - h + Math.floor(j / 2) * 40; s += rect(wx, wy, 28, 22, '#FFD58A', NO) + `<ellipse cx="${wx + 14}" cy="${wy + 11}" rx="40" ry="30" fill="url(#cGlowWarm)" opacity="0.35"/>`; }
    }
    s += rect(340, 200, 6, 300, '#0B0E24', NO) + `<ellipse cx="343" cy="204" rx="90" ry="70" fill="url(#cGlowWarm)" opacity="0.7"/>`;
    s += atmosfera('escuro');
    return s;
  };

  C.celular = () => {
    // mão segurando o celular com notificações, fundo desfocado
    let s = C.vazio();
    s += `<g transform="translate(400,250) rotate(-6)">` + rect(-120, -230, 240, 470, '#16161E', LN, 'rx="26"') + rect(-108, -214, 216, 440, '#F4F6FB', NO, 'rx="18"');
    s += rect(-108, -214, 216, 40, '#FFFFFF', NO) + txt(0, -188, '@corredorsabe2', 18, '#2E3040');
    [-160, -70, 20, 110].forEach((y, i) => {
      s += rect(-96, y, 192, 76, '#FFFFFF', 'stroke="#D5D9E2" stroke-width="1.5"', 'rx="10"') + `<circle cx="-72" cy="${y + 24}" r="13" fill="${['#E05A8C', '#3C86C6', '#F2C230', '#2F8A6E'][i]}"/>` +
        rect(-52, y + 16, 110, 8, '#2E3040', NO, 'rx="4" opacity="0.75"') + rect(-52, y + 32, 130, 6, '#9AA0B2', NO, 'rx="3"') + rect(-52, y + 46, 90, 6, '#9AA0B2', NO, 'rx="3"') + `<text x="76" y="${y + 66}" font-family="Arial, sans-serif" font-size="11" fill="#E05A8C" text-anchor="end">♥ ${[312, 128, 87, 56][i]}</text>`;
    });
    s += `</g>`;
    s += `<path d="M318,500 C312,452 340,418 372,404 C392,398 420,404 430,418 C440,440 426,470 432,500Z" fill="#C99572" ${LN}/><path d="M372,404 C360,388 372,372 388,380 C398,386 404,396 404,402" fill="#C99572" ${LN}/>`;
    s += `<ellipse cx="400" cy="250" rx="300" ry="260" fill="url(#cGlowScreen)" opacity="0.35"/>`;
    return s;
  };

  C.vazio = () => {
    // fundo atmosférico desfocado (bokeh de luzes)
    let s = rect(0, 0, W, H, '#262A4F', NO) + `<ellipse cx="400" cy="230" rx="420" ry="300" fill="#3B4280" opacity="0.6" filter="url(#cBlur)"/>`;
    const r = rnd(31); const cs = ['#FFD58A', '#9FD3F0', '#F49AC1', '#FFFFFF'];
    // um único filtro de desfoque para o grupo todo (antes eram 24 filtros, um por círculo)
    s += '<g filter="url(#cBlurSoft)">';
    for (let i = 0; i < 24; i++) s += `<circle cx="${r() * W}" cy="${r() * H}" r="${12 + r() * 40}" fill="${cs[i % 4]}" opacity="${0.08 + r() * 0.18}"/>`;
    s += '</g>';
    s += atmosfera('escuro');
    return s;
  };

  window.CENARIOS = C;
  window.CENARIOS_DEFS = DEFS;
})();
