/* =========================================================
   art.js — ilustrações em SVG gerado por código
   Estilo de HQ clássica: nanquim, cores chapadas, pontilhado
   Ben-Day, closes e linhas de ação.
   ========================================================= */
(function () {
  'use strict';

  const INK = '#141414';     // nanquim
  const PAPER = '#FFFEF8';
  const BLUE = '#0096D6';   // ciano
  const PINK = '#E6007E';   // magenta
  const YELLOW = '#FFE500';
  const TEAL = '#00A79D';
  const W = 800, H = 500;

  /* ---------- utilidades ---------- */
  const sw = 3.6; // espessura do traço (nanquim)
  const S = `stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;
  const s2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

  /* ---------- definições compartilhadas (filtros e padrões) ---------- */
  const DEFS = `
  <defs>
    <filter id="riso" x="-10%" y="-10%" width="120%" height="120%">
      <feOffset in="SourceAlpha" dx="3" dy="2" result="off"/>
      <feFlood flood-color="${PINK}" flood-opacity="0.45"/>
      <feComposite in2="off" operator="in" result="shift"/>
      <feMerge><feMergeNode in="shift"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.15  0 0 0 0 0.29  0 0 0 0.18 0"/>
    </filter>
    <pattern id="dotsInk" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.9" fill="${INK}" opacity="0.38"/></pattern>
    <pattern id="dotsFine" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="${INK}" opacity="0.45"/></pattern>
    <pattern id="dotsPink" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="${PINK}" opacity="0.5"/></pattern>
    <pattern id="dotsBlue" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="${BLUE}" opacity="0.45"/></pattern>
    <pattern id="dotsYellow" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.4" fill="${YELLOW}"/></pattern>
    <pattern id="lines" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${INK}" stroke-width="2" opacity="0.18"/></pattern>
  ${window.CENARIOS_DEFS || ''}
  </defs>`;

  /* =========================================================
     PERSONAGENS
     ========================================================= */
  const CHARS = {
    luca:     { nome: 'Luca',     pele: '#B9825A', cabelo: '#1E1A1D', estilo: 'lateral',  roupa: TEAL,     acc: ['moletom', 'lapis'] },
    maya:     { nome: 'Maya',     pele: '#6B4126', cabelo: '#1B1210', estilo: 'afro',     roupa: PINK,     acc: ['faixa'] },
    alex:     { nome: 'Alex',     pele: '#F1C6A5', cabelo: '#8A5A35', estilo: 'ondulado', roupa: '#F7F7F2', acc: ['listras', 'camera', 'sardas'] },
    helena:   { nome: 'Helena',   pele: '#D9A16E', cabelo: '#141217', estilo: 'rabo',     roupa: BLUE,     acc: ['oculos'] },
    pedro:    { nome: 'Pedro',    pele: '#8D5A3B', cabelo: '#16110F', estilo: 'raspado',  roupa: YELLOW,   acc: ['camisa7'] },
    sofia:    { nome: 'Sofia',    pele: '#E3B48C', cabelo: '#5A3420', estilo: 'tranca',   roupa: '#9FD3C7', acc: ['cardigan'] },
    rafael:   { nome: 'Rafael',   pele: '#C68B5E', cabelo: '#16110F', estilo: 'raspado',  roupa: BLUE,     acc: ['bone', 'jaqueta'] },
    vinicius: { nome: 'Vinícius', pele: '#EBC3A0', cabelo: '#D9B45A', estilo: 'topete',   roupa: BLUE,     acc: ['jaqueta'] },
    bruno:    { nome: 'Bruno',    pele: '#A86F48', cabelo: '#1A1411', estilo: 'curto',    roupa: BLUE,     acc: ['jaqueta'] },
    caio:     { nome: 'Caio',     pele: '#F0CDB0', cabelo: '#3B2A1E', estilo: 'cacheado', roupa: BLUE,     acc: ['jaqueta'] },
    joao:     { nome: 'João',     pele: '#E8BE98', cabelo: '#2A1E16', estilo: 'cacheado', roupa: '#C9CDD6', acc: [] },
    julia:    { nome: 'Júlia',    pele: '#F3CDB4', cabelo: '#C8502E', estilo: 'chanel',   roupa: YELLOW,   acc: ['presilha'] },
    camila:   { nome: 'Camila',   pele: '#9C6644', cabelo: '#1C1512', estilo: 'raspadolado', roupa: '#2E3A59', acc: ['cracha', 'brinco'] },
    clara:    { nome: 'Profa. Clara', pele: '#7A4A2E', cabelo: '#C9C6C2', estilo: 'locs', roupa: '#E35D3A', acc: ['lenco', 'brinco'], adulto: true },
    beatriz:  { nome: 'Beatriz',  pele: '#EDC9AA', cabelo: '#7C6A5C', estilo: 'chanel',   roupa: '#5B5F73', acc: ['blazer', 'oculos'], adulto: true },
    henrique: { nome: 'Diretor Henrique', pele: '#B07A55', cabelo: '#BDB8B2', estilo: 'careca', roupa: '#F3F3EE', acc: ['gravata', 'barba'], adulto: true },
    marcos:   { nome: 'Prof. Marcos', pele: '#F0C9A8', cabelo: '#4A3A2C', estilo: 'curto', roupa: '#3E8E5A', acc: ['barba'], adulto: true },
    lourdes:  { nome: 'Dona Lourdes', pele: '#D8A982', cabelo: '#F2F2F2', estilo: 'cacheado', roupa: '#B5578F', acc: ['oculos', 'cardigan'], adulto: true },
    rosa:     { nome: 'Rosa',     pele: '#D5A47E', cabelo: '#3A2618', estilo: 'coque',    roupa: '#7AA6D8', acc: [], adulto: true },
    aluno:    { nome: 'Aluno',    pele: '#C99572', cabelo: '#2A211B', estilo: 'curto',    roupa: '#C9CDD6', acc: [] },
    aluna:    { nome: 'Aluna',    pele: '#8E5B3C', cabelo: '#17110E', estilo: 'coque',    roupa: '#F6A6C8', acc: [] },
    funcionaria: { nome: 'Funcionária', pele: '#A0694A', cabelo: '#2B1E17', estilo: 'coque', roupa: '#F3F3EE', acc: ['cracha'], adulto: true },
    calouro:  { nome: 'Calouro',  pele: '#E2B48F', cabelo: '#4B3424', estilo: 'curto',    roupa: '#9FD3C7', acc: [] },
  };

  /* ---------- cabelo atrás da cabeça ---------- */
  function hairBack(c) {
    const f = c.cabelo;
    switch (c.estilo) {
      case 'afro':     return `<circle cx="0" cy="-222" r="88" fill="${f}" ${S}/>`;
      case 'ondulado': return `<path d="M-64,-205 C-78,-280 78,-280 64,-205 C72,-170 66,-150 58,-138 C40,-150 -40,-150 -58,-138 C-66,-150 -72,-170 -64,-205Z" fill="${f}" ${S}/>`;
      case 'rabo':     return `<path d="M50,-235 C95,-230 105,-170 85,-120 C78,-150 70,-180 52,-200Z" fill="${f}" ${S}/>`;
      case 'tranca':   return `<path d="M40,-170 C62,-150 66,-120 58,-80 C52,-60 44,-50 40,-40 C34,-60 36,-90 34,-120Z" fill="${f}" ${S}/><path d="M42,-130 l14,6 M40,-105 l15,6 M40,-80 l13,5" ${s2} fill="none"/>`;
      case 'chanel':   return `<path d="M-66,-205 C-74,-285 74,-285 66,-205 L66,-160 C40,-150 -40,-150 -66,-160Z" fill="${f}" ${S}/>`;
      case 'locs':     return `<circle cx="0" cy="-268" r="34" fill="${f}" ${S}/>`;
      case 'coque':    return `<circle cx="0" cy="-268" r="24" fill="${f}" ${S}/>`;
      default: return '';
    }
  }
  /* ---------- cabelo na frente ----------
     A parte de cima do cabelo segue um arco de elipse um pouco maior
     que a cabeça (rx 59, ry 64, centro em 0,-200). Assim o topo da
     cabeça fica sempre coberto, e a linha do cabelo na testa é
     desenhada à parte, conforme o estilo. */
  const HX = 59, HY = 64, HC = -200;
  const hx = (y) => +(HX * Math.sqrt(Math.max(0, 1 - Math.pow((y - HC) / HY, 2)))).toFixed(1);
  // calota: arco do lado esquerdo (y1) ao direito (y2) passando pelo topo; "linha" volta pela testa
  function calota(f, y1, y2, linha, extra = '') {
    const x1 = -hx(y1), x2 = hx(y2);
    const grande = (y1 + y2) / 2 > HC ? 1 : 0;
    return `<path d="M${x1},${y1} A${HX},${HY} 0 ${grande} 1 ${x2},${y2} ${linha(x1, x2)}Z" fill="${f}" ${S} ${extra}/>`;
  }
  function hairFront(c) {
    const f = c.cabelo;
    switch (c.estilo) {
      case 'lateral':  return calota(f, -200, -192, (x1) => `C40,-230 2,-238 -28,-224 C-42,-216 -52,-208 ${x1},-200`);
      case 'afro':     return `<path d="M-52,-215 C-40,-250 40,-250 52,-215 C30,-232 -30,-232 -52,-215Z" fill="${f}" ${S}/>`;
      case 'ondulado': return calota(f, -200, -200, (x1) => `C46,-234 22,-226 0,-238 C-22,-226 -46,-234 ${x1},-200`);
      case 'rabo':     return calota(f, -204, -204, (x1) => `C40,-238 -40,-238 ${x1},-204`);
      case 'tranca':   return calota(f, -198, -198, (x1) => `C46,-236 6,-244 -10,-236 C-30,-230 -50,-220 ${x1},-198`);
      case 'raspado':  return calota(f, -212, -212, (x1) => `C40,-234 -40,-234 ${x1},-212`);
      case 'curto':    return calota(f, -204, -204, (x1) => `C46,-226 30,-236 0,-232 C-30,-236 -46,-226 ${x1},-204`);
      case 'topete':   return calota(f, -206, -206, (x1) => `C40,-236 -30,-236 ${x1},-206`) +
                         `<path d="M-30,-252 C-10,-290 40,-292 62,-246 C40,-262 0,-266 -30,-252Z" fill="${f}" ${S}/>`;
      case 'cacheado': return calota(f, -206, -206, (x1) => `C40,-228 -40,-228 ${x1},-206`) +
                         [[-42, -240], [-20, -254], [2, -258], [24, -254], [44, -240], [-54, -218], [56, -218]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${f}" ${S}/>`).join('');
      case 'chanel':   return calota(f, -200, -200, (x1) => `C50,-226 20,-232 6,-226 C-12,-236 -46,-230 ${x1},-200`);
      case 'locs':     return calota(f, -208, -208, (x1) => `C40,-230 -40,-230 ${x1},-208`) + `<path d="M-30,-252 l-6,30 M-10,-258 l-3,30 M12,-258 l3,30 M32,-252 l6,30" ${s2} fill="none"/>`;
      case 'coque':    return calota(f, -204, -204, (x1) => `C40,-232 -40,-232 ${x1},-204`);
      case 'careca':   return `<path d="M-56,-205 C-58,-190 -54,-178 -52,-172 M56,-205 C58,-190 54,-178 52,-172" stroke="${f}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
      case 'raspadolado':
        // lado esquerdo raspado (penugem translúcida) e volume do lado direito
        return calota(f, -210, -210, (x1) => `C40,-232 -40,-232 ${x1},-210`, 'opacity="0.45"') +
               calota(f, -230, -204, () => `C50,-232 20,-240 -10,-238 C-24,-238 -34,-236 -40,-228`);
      default: return '';
    }
  }

  /* ---------- rosto e expressões ---------- */
  function face(expr) {
    const eyeY = -205, mouthY = -173;
    let eyes = '', brows = '', mouth = '', extra = '';
    const dot = (x, r = 5) => `<ellipse cx="${x}" cy="${eyeY}" rx="${r - 1}" ry="${r + 1}" fill="${INK}"/>`;
    switch (expr) {
      case 'feliz':
        eyes = `<path d="M-28,${eyeY + 2} q8,-10 16,0 M12,${eyeY + 2} q8,-10 16,0" ${S} fill="none"/>`;
        brows = `<path d="M-30,-224 q10,-6 20,0 M10,-224 q10,-6 20,0" ${s2} fill="none"/>`;
        mouth = `<path d="M-18,${mouthY - 4} q18,22 36,0 Z" fill="${INK}" ${s2}/><path d="M-10,${mouthY + 4} q10,6 20,0" stroke="${PINK}" stroke-width="3" fill="none"/>`;
        break;
      case 'triste':
        eyes = dot(-20) + dot(20);
        brows = `<path d="M-32,-218 l18,-8 M32,-218 l-18,-8" ${s2} fill="none"/>`;
        mouth = `<path d="M-14,${mouthY + 6} q14,-12 28,0" ${S} fill="none"/>`;
        break;
      case 'choro':
        eyes = `<path d="M-28,${eyeY} q8,6 16,0 M12,${eyeY} q8,6 16,0" ${S} fill="none"/>`;
        brows = `<path d="M-32,-218 l18,-8 M32,-218 l-18,-8" ${s2} fill="none"/>`;
        mouth = `<path d="M-14,${mouthY + 6} q14,-12 28,0" ${S} fill="none"/>`;
        extra = `<path d="M-22,-196 q-5,12 0,16 q5,-4 0,-16Z M24,-196 q-5,12 0,16 q5,-4 0,-16Z" fill="${BLUE}" opacity="0.85"/>`;
        break;
      case 'bravo':
        eyes = dot(-20, 4) + dot(20, 4);
        brows = `<path d="M-32,-226 l20,8 M32,-226 l-20,8" ${S} fill="none"/>`;
        mouth = `<path d="M-14,${mouthY + 2} h28" ${S}/>`;
        break;
      case 'surpreso':
        eyes = `<circle cx="-20" cy="${eyeY}" r="7" fill="#fff" ${s2}/><circle cx="20" cy="${eyeY}" r="7" fill="#fff" ${s2}/><circle cx="-20" cy="${eyeY}" r="3" fill="${INK}"/><circle cx="20" cy="${eyeY}" r="3" fill="${INK}"/>`;
        brows = `<path d="M-30,-228 q10,-8 20,0 M10,-228 q10,-8 20,0" ${s2} fill="none"/>`;
        mouth = `<ellipse cx="0" cy="${mouthY}" rx="7" ry="9" fill="${INK}"/>`;
        break;
      case 'preocupado':
        eyes = dot(-20) + dot(20);
        brows = `<path d="M-30,-220 q10,-8 18,-4 M30,-220 q-10,-8 -18,-4" ${s2} fill="none"/>`;
        mouth = `<path d="M-14,${mouthY + 2} q7,-6 14,0 q7,6 14,0" ${S} fill="none"/>`;
        break;
      case 'ironico':
        eyes = `<path d="M-28,${eyeY} h16" ${S}/>` + dot(20);
        brows = `<path d="M-30,-220 h18 M10,-230 q10,-6 20,2" ${s2} fill="none"/>`;
        mouth = `<path d="M-12,${mouthY} q16,8 26,-6" ${S} fill="none"/>`;
        break;
      case 'serio':
        eyes = dot(-20, 4) + dot(20, 4);
        brows = `<path d="M-30,-222 h18 M12,-222 h18" ${s2}/>`;
        mouth = `<path d="M-10,${mouthY + 2} h20" ${S}/>`;
        break;
      default: // neutro
        eyes = dot(-20) + dot(20);
        brows = `<path d="M-30,-223 q10,-4 18,0 M12,-223 q10,-4 18,0" ${s2} fill="none"/>`;
        mouth = `<path d="M-12,${mouthY} q12,8 24,0" ${S} fill="none"/>`;
    }
    const blush = (expr === 'feliz' || expr === 'surpreso') ? `<ellipse cx="-34" cy="-186" rx="9" ry="5" fill="url(#dotsPink)"/><ellipse cx="34" cy="-186" rx="9" ry="5" fill="url(#dotsPink)"/>` : '';
    return brows + eyes + mouth + blush + extra;
  }

  /* ---------- emanatas: sinais gráficos de emoção típicos de HQ ---------- */
  function emanata(expr) {
    switch (expr) {
      case 'surpreso': return `<path d="M-86,-262 l-18,-16 M-62,-290 l-8,-22 M62,-290 l8,-22 M86,-262 l18,-16" ${S} fill="none"/>`;
      case 'bravo': return `<g transform="translate(46,-262)"><path d="M-10,-2 q-2,-8 6,-10 M2,-12 q8,-2 10,6 M10,2 q2,8 -6,10 M-2,12 q-8,2 -10,-6" stroke="#E63323" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
      case 'preocupado': return `<path d="M-70,-250 q-12,18 -2,26 q12,-2 2,-26Z" fill="#9ED8F5" ${s2}/>`;
      default: return '';
    }
  }

  /* ---------- corpo e acessórios ---------- */
  let clipSeq = 0;
  function body(c, o) {
    let back = '', front = '';
    const has = (a) => c.acc.includes(a);
    // capuz atrás do pescoço
    if (has('moletom')) back += `<path d="M-60,-120 C-70,-160 70,-160 60,-120Z" fill="${c.roupa}" ${S}/>`;
    // tronco
    const wide = o.gravida ? 110 : 96;
    const tronco = `M-${wide},2 C-${wide},-70 -62,-114 0,-118 C62,-114 ${wide},-70 ${wide},2 Z`;
    front += `<path d="${tronco}" fill="${c.roupa}" ${S}/>`;
    if (o.gravida) front += `<path d="M-46,2 C-50,-40 50,-40 46,2" fill="${c.roupa}" ${S}/><path d="M-30,-14 q30,-18 60,0" stroke="${INK}" stroke-width="2" fill="none" opacity="0.4"/>`;
    if (has('listras')) {
      const id = 'tronco' + (++clipSeq);
      front += `<clipPath id="${id}"><path d="${tronco}"/></clipPath><g clip-path="url(#${id})">` +
        [-96, -76, -56, -36, -16].map((y) => `<rect x="-120" y="${y}" width="240" height="9" fill="${PINK}"/>`).join('') +
        `</g><path d="${tronco}" fill="none" ${S}/>`;
    }
    // pescoço
    front += `<path d="M-18,-150 L-18,-112 C-6,-104 6,-104 18,-112 L18,-150Z" fill="${c.pele}" ${S}/>`;
    if (has('moletom')) front += `<path d="M0,-108 V2" ${S}/><path d="M-14,-108 l2,40 M14,-108 l-2,40" ${s2}/>`;
    if (has('camisa7')) front += `<text x="0" y="-36" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="48" fill="${INK}">7</text><path d="M-22,-112 L0,-88 L22,-112" ${S} fill="none"/>`;
    if (has('cardigan')) front += `<path d="M-30,-110 L-14,2 M30,-110 L14,2" stroke="#E3896B" stroke-width="16" opacity="0.85"/>`;
    if (has('jaqueta')) front += `<path d="M-24,-112 L-6,2 M24,-112 L6,2" ${S}/><path d="M-80,-40 h28 M52,-40 h28" stroke="#fff" stroke-width="6"/><circle cx="-56" cy="-70" r="9" fill="${YELLOW}" ${s2}/>`;
    if (has('blazer')) front += `<path d="M-20,-112 L-40,-60 L-10,2 M20,-112 L40,-60 L10,2" fill="none" ${S}/>`;
    if (has('gravata')) front += `<path d="M0,-110 l-9,12 l9,60 l9,-60Z" fill="${BLUE}" ${s2}/>`;
    if (has('lenco')) front += `<path d="M-28,-118 q28,30 56,0 q-10,26 -28,30 q-18,-4 -28,-30Z" fill="${YELLOW}" ${s2}/>`;
    if (has('cracha')) front += `<path d="M-14,-112 L0,-60 L14,-112" stroke="${PINK}" stroke-width="3" fill="none"/><rect x="-14" y="-60" width="28" height="34" rx="4" fill="#fff" ${s2}/><rect x="-8" y="-52" width="16" height="10" fill="${BLUE}"/>`;
    if (has('camera')) front += `<path d="M-70,-100 L60,-30" stroke="${INK}" stroke-width="4"/><rect x="36" y="-50" width="48" height="34" rx="6" fill="${INK}"/><circle cx="60" cy="-33" r="11" fill="${PAPER}" ${s2}/><circle cx="60" cy="-33" r="5" fill="${BLUE}"/>`;
    if (has('lapis')) front += `<rect x="-86" y="-40" width="40" height="40" rx="3" fill="#fff" ${s2} transform="rotate(-12 -66 -20)"/><path d="M-76,-30 q10,-8 20,0" stroke="${PINK}" stroke-width="3" fill="none"/>`;
    return { back, front };
  }

  function headAcc(c) {
    let s = '';
    const has = (a) => c.acc.includes(a);
    if (has('oculos')) s += `<circle cx="-20" cy="-204" r="14" fill="none" ${S}/><circle cx="20" cy="-204" r="14" fill="none" ${S}/><path d="M-6,-206 h12" ${S}/>`;
    if (has('sardas')) s += [[-32, -190], [-26, -186], [-36, -184], [32, -190], [26, -186], [36, -184]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#B5652E"/>`).join('');
    if (has('faixa')) s += `<path d="M-62,-226 C-30,-252 30,-252 62,-226 L60,-214 C30,-238 -30,-238 -60,-214Z" fill="${YELLOW}" ${s2}/>`;
    if (has('presilha')) s += `<rect x="30" y="-246" width="22" height="8" rx="3" fill="${PINK}" ${s2} transform="rotate(-20 41 -242)"/>`;
    if (has('brinco')) s += `<circle cx="-56" cy="-176" r="5" fill="${YELLOW}" ${s2}/><circle cx="56" cy="-176" r="5" fill="${YELLOW}" ${s2}/>`;
    if (has('barba')) s += `<path d="M-50,-196 C-50,-150 -20,-138 0,-138 C20,-138 50,-150 50,-196 C40,-170 20,-164 0,-164 C-20,-164 -40,-170 -50,-196Z" fill="${c.cabelo}" ${S}/>`;
    if (has('bone')) s += `<path d="M-60,-212 A60,66 0 0 1 60,-212 C30,-220 -30,-220 -60,-212Z" fill="${BLUE}" ${S}/><path d="M-50,-214 C-70,-212 -96,-206 -98,-198 C-70,-204 -54,-206 -40,-210" fill="${BLUE}" ${S}/><text x="8" y="-226" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="20" fill="#fff">VV</text>`;
    return s;
  }

  /** Desenha um personagem em busto. x = centro horizontal (0..800). */
  function character(id, opts = {}) {
    const c = CHARS[id];
    if (!c) return '';
    const expr = opts.expr || 'neutro';
    const scale = (opts.scale || 1) * (c.adulto ? 1.04 : 1);
    const flip = opts.flip ? -1 : 1;
    const x = opts.x == null ? 400 : opts.x;
    const y = opts.y == null ? H + 4 : opts.y;
    const b = body(c, opts);
    const ears = `<ellipse cx="-56" cy="-196" rx="9" ry="13" fill="${c.pele}" ${S}/><ellipse cx="56" cy="-196" rx="9" ry="13" fill="${c.pele}" ${S}/>`;
    const head = `<ellipse cx="0" cy="-200" rx="56" ry="60" fill="${c.pele}" ${S}/>`;
    const nose = `<path d="M-3,-192 q6,8 0,10" ${s2} fill="none"/>`;
    const dim = opts.dim ? ` opacity="0.35"` : '';
    // sombra em pontilhado Ben-Day (lado direito, luz vindo da esquerda)
    const shadeHead = `<path d="M18,-259 C76,-244 78,-158 18,-141 C50,-168 52,-232 18,-259Z" fill="#1A1440" opacity="0.16"/>`;
    const shadeBody = `<path d="M34,-112 C78,-96 ${opts.gravida ? 110 : 96},-44 ${opts.gravida ? 110 : 96},2 L46,2 C54,-40 52,-80 34,-112Z" fill="#1A1440" opacity="0.16"/>`;
    return `<g transform="translate(${x},${y}) scale(${scale * flip},${scale})"${dim} class="char char-${id}">
      ${hairBack(c)}${b.back}${b.front}${shadeBody}${ears}${head}${shadeHead}<path d="M-50,-232 C-62,-206 -60,-178 -44,-156" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="0.5"/>${hairFront(c)}${nose}${face(expr)}${headAcc(c)}${emanata(expr)}
    </g>`;
  }

  /* =========================================================
     CENÁRIOS (800 x 500)
     ========================================================= */
  const floor = (y, fill = '#C9CFD8') => rect(0, y, W, H - y, fill) + rect(0, y, W, H - y, 'url(#dotsInk)', 'opacity="0.6"') + `<line x1="0" y1="${y}" x2="${W}" y2="${y}" ${S}/>`;
  const windowSq = (x, y, w, h, sky = '#BFE3F5') => `<g>${rect(x, y, w, h, sky, S)}<line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" ${S}/><line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" ${S}/><circle cx="${x + w * 0.75}" cy="${y + h * 0.28}" r="${Math.min(w, h) * 0.12}" fill="${YELLOW}"/></g>`;

  const BG = {
    portao() {
      return rect(0, 0, W, H, '#BFE3F5') + `<circle cx="660" cy="90" r="46" fill="${YELLOW}"/>` +
        `<path d="M0,250 L120,170 L230,230 L360,150 L500,220 L640,160 L800,230 V500 H0Z" fill="#8FC9A8" ${S}/>` +
        rect(60, 210, 680, 140, '#F3F3EE', S) + rect(60, 210, 680, 140, 'url(#lines)') +
        `<text x="400" y="262" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="30" fill="${INK}">ESCOLA TÉCNICA INTEGRADA VALE VERDE</text>` +
        [100, 220, 340, 460, 580, 700].map((x) => `<line x1="${x}" y1="290" x2="${x}" y2="350" ${S}/>`).join('') +
        floor(350, '#B8BEC9') + rect(520, 300, 220, 120, YELLOW, S) + rect(540, 318, 50, 40, '#BFE3F5', S) + rect(600, 318, 50, 40, '#BFE3F5', S) + rect(660, 318, 50, 40, '#BFE3F5', S) + `<circle cx="560" cy="425" r="18" fill="${INK}"/><circle cx="700" cy="425" r="18" fill="${INK}"/>`;
    },
    corredor() {
      return rect(0, 0, W, H, '#F3E9D8') + rect(0, 0, W, 300, 'url(#dotsYellow)', 'opacity="0.35"') +
        [40, 300, 560].map((x) => rect(x, 90, 180, 220, '#E1E5EC', S) + rect(x + 20, 110, 60, 80, BLUE, 'opacity="0.18"') + `<circle cx="${x + 160}" cy="210" r="6" fill="${INK}"/>`).join('') +
        rect(240, 120, 40, 60, PINK, S + ' transform="rotate(-4 260 150)"') + rect(500, 110, 46, 56, YELLOW, S + ' transform="rotate(5 523 138)"') +
        floor(330);
    },
    sala() {
      return rect(0, 0, W, H, '#E6EEF2') + rect(140, 50, 520, 200, '#2F5D50', S) + `<text x="400" y="140" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="40" fill="#F3F3EE">O que a escola não vê?</text>` +
        rect(140, 250, 520, 12, '#C8A27A', S) + windowSq(20, 70, 100, 150) + windowSq(680, 70, 100, 150) +
        floor(320, '#D2C2A8') + [60, 250, 440, 630].map((x) => rect(x, 360, 120, 18, '#C8A27A', S)).join('');
    },
    biblioteca() {
      let s = rect(0, 0, W, H, '#EFE4F2');
      [20, 290, 560].forEach((x) => {
        s += rect(x, 40, 220, 300, '#B98A5E', S);
        [70, 140, 210, 280].forEach((y) => {
          s += `<line x1="${x}" y1="${y}" x2="${x + 220}" y2="${y}" ${S}/>`;
          let bx = x + 8; const cols = [BLUE, PINK, YELLOW, TEAL, '#F3F3EE'];
          for (let i = 0; i < 9; i++) { const w = 14 + (i * 7) % 11; s += rect(bx, y - 52 + (i % 3) * 4, w, 52 - (i % 3) * 4, cols[(i + x) % 5], s2); bx += w + 4; }
        });
      });
      return s + floor(340, '#C7B5A2') + rect(240, 380, 320, 20, '#C8A27A', S);
    },
    patio() {
      return rect(0, 0, W, H, '#BFE3F5') + `<circle cx="120" cy="80" r="40" fill="${YELLOW}"/>` +
        rect(40, 120, 720, 200, '#F3F3EE', S) + rect(80, 150, 300, 150, '#fff', S) + rect(80, 150, 300, 150, 'url(#dotsBlue)', 'opacity="0.4"') +
        `<text x="230" y="185" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="20" fill="${INK}">MURAL DO PÁTIO</text>` +
        rect(420, 150, 300, 150, '#fff', S) + `<path d="M440,170 h120 M440,200 h200 M440,230 h160" stroke="${PINK}" stroke-width="10" opacity="0.6"/>` +
        `<path d="M700,330 C700,240 660,210 700,180 C740,210 700,240 700,330" fill="#5FB08A" ${S}/>` + floor(330, '#D5D9DF');
    },
    mural_rasgado() {
      return BG.patio() + `<g transform="translate(130,160)">` + rect(0, 0, 200, 130, '#fff', S + ' transform="rotate(-6)"') + `<path d="M100,-6 l-14,30 l18,24 l-16,30 l20,26 l-12,30" ${S} fill="none"/>` +
        `<text x="20" y="40" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="22" fill="${BLUE}" transform="rotate(-6)">Aqui cabe</text><text x="16" y="66" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="22" fill="${BLUE}" transform="rotate(-6)">todo mundo</text><text x="18" y="112" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="18" fill="${INK}" transform="rotate(-6)">...menos os normais</text></g>`;
    },
    mural_remendado() {
      return BG.patio() + `<g transform="translate(110,155)">` + rect(0, 0, 240, 140, '#fff', S) + `<path d="M120,0 l-10,30 l14,24 l-12,30 l16,26 l-8,30" stroke="${YELLOW}" stroke-width="10" fill="none"/>` +
        [[30, 40], [60, 90], [180, 50], [200, 110], [40, 120]].map(([x, y], i) => `<path d="M${x},${y} q10,-10 20,0" stroke="${[PINK, BLUE, TEAL][i % 3]}" stroke-width="4" fill="none"/>`).join('') +
        `<text x="120" y="80" text-anchor="middle" font-family="Comic Neue, Comic Sans MS, sans-serif" font-weight="700" font-size="24" fill="${INK}">Aqui cabe todo mundo</text></g>`;
    },
    quadra() {
      return rect(0, 0, W, H, '#DCE6EE') + rect(0, 60, W, 120, '#B8C2CE', S) + [0, 1, 2].map((r) => [...Array(16)].map((_, i) => `<circle cx="${25 + i * 50}" cy="${85 + r * 35}" r="12" fill="${[PINK, BLUE, YELLOW, TEAL][(i + r) % 4]}" opacity="0.7"/>`).join('')).join('') +
        rect(0, 300, W, 200, '#E58F5A', S) + `<line x1="400" y1="300" x2="400" y2="500" stroke="#fff" stroke-width="5"/><circle cx="400" cy="420" r="60" fill="none" stroke="#fff" stroke-width="5"/>` +
        rect(0, 300, W, 200, 'url(#dotsInk)', 'opacity="0.35"');
    },
    lab() {
      return rect(0, 0, W, H, '#E3F1EC') + windowSq(560, 50, 200, 140) +
        rect(40, 60, 200, 120, '#1D2A3A', S) + `<path d="M60,90 h80 M60,110 h120 M60,130 h60 M60,150 h100" stroke="${TEAL}" stroke-width="5"/>` +
        floor(320, '#C4CCD3') + rect(0, 300, W, 40, '#9AA7B4', S) + rect(300, 250, 140, 50, '#fff', S) + `<path d="M320,270 h40 M370,270 h50" stroke="${PINK}" stroke-width="4"/><circle cx="330" cy="285" r="6" fill="${YELLOW}" ${s2}/><circle cx="410" cy="285" r="6" fill="${BLUE}" ${s2}/>`;
    },
    auditorio() {
      return rect(0, 0, W, H, '#2B2E55') + rect(120, 30, 560, 230, '#3D4176', S) +
        `<path d="M0,0 L120,30 L120,260 L0,300Z M800,0 L680,30 L680,260 L800,300Z" fill="${PINK}" opacity="0.65" ${S}/>` +
        [0, 1, 2].map((r) => [...Array(12)].map((_, i) => `<path d="M${30 + i * 66},${340 + r * 55} q30,-30 60,0" fill="#1A1C3A" ${s2}/>`).join('')).join('');
    },
    telao(texto = 'FESTIVAL DE CONVIVÊNCIA') {
      const t = (texto || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
      return rect(0, 0, W, H, '#1F2142') + rect(110, 25, 580, 250, '#0E0F22', S) +
        `<text x="400" y="160" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="30" fill="#F3F3EE">${t}</text>` +
        `<path d="M0,0 L110,25 L110,275 L0,310Z M800,0 L690,25 L690,275 L800,310Z" fill="${PINK}" opacity="0.5" ${S}/>` +
        [0, 1, 2].map((r) => [...Array(12)].map((_, i) => `<path d="M${30 + i * 66},${340 + r * 55} q30,-30 60,0" fill="#14152E" ${s2}/>`).join('')).join('');
    },
    planilha() {
      const rows = [['ALEX', 'Comportamento incompatível com o gênero', PINK], ['HELENA', 'Questionamento recorrente de professores', YELLOW], ['MAYA', 'Liderança de grupo de reivindicação', YELLOW], ['SOFIA', 'Verificar possível gravidez', YELLOW], ['PEDRO', '—', '#7DD3A8'], ['█████', '█████████████', PINK]];
      let s = rect(0, 0, W, H, '#DDE3EA') + rect(60, 30, 680, 440, '#fff', S) + rect(60, 30, 680, 40, '#E9ECF1', S) +
        `<text x="80" y="57" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="${INK}">FAROL — CONVIVÊNCIA 2026</text>`;
      rows.forEach(([n, m, c], i) => {
        const y = 90 + i * 60;
        s += rect(80, y, 140, 44, '#F6F7F9', s2) + `<text x="92" y="${y + 28}" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${INK}">${n}</text>` +
          rect(230, y, 400, 44, '#F6F7F9', s2) + `<text x="242" y="${y + 28}" font-family="Arial, sans-serif" font-size="14" fill="${INK}">${m}</text>` + rect(640, y, 80, 44, c, s2);
      });
      return s;
    },
    coordenacao() {
      return rect(0, 0, W, H, '#ECE7E1') + windowSq(560, 60, 180, 130, '#CFE3EE') + rect(60, 60, 140, 200, '#B98A5E', S) +
        [90, 130, 170, 210].map((y) => rect(70, y, 120, 30, '#F3F3EE', s2)).join('') +
        floor(330, '#BFB3A6') + rect(220, 280, 360, 50, '#8E6B4A', S) + rect(330, 210, 130, 80, '#1D2A3A', S) +
        rect(340, 220, 110, 60, '#fff') + [0, 1, 2, 3].map((i) => rect(345, 225 + i * 14, 100, 10, [PINK, YELLOW, '#7DD3A8', YELLOW][i])).join('');
    },
    cantina() {
      return rect(0, 0, W, H, '#FFF1E0') + rect(0, 60, W, 140, '#F7C6A3', S) + `<text x="400" y="145" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="44" fill="${INK}">CANTINA</text>` +
        floor(320, '#E8D5C2') + rect(100, 360, 600, 20, '#C8A27A', S);
    },
    livraria() {
      return BG.biblioteca().replace('#EFE4F2', '#F6E7D8') + rect(250, 40, 300, 50, YELLOW, S) + `<text x="400" y="74" text-anchor="middle" font-family="Bangers, Impact, Arial Black, sans-serif" font-weight="400" font-size="28" fill="${INK}">LIVRARIA PAPIRO</text>`;
    },
    escada() {
      let s = rect(0, 0, W, H, '#E4E8EF');
      for (let i = 0; i < 8; i++) s += rect(i * 100 - 20, 380 - i * 45, 900, 500, i % 2 ? '#C9CFD8' : '#D7DCE3', S);
      return s + rect(0, 0, W, H, 'url(#dotsInk)', 'opacity="0.25"') + windowSq(600, 40, 140, 110, '#CFE3EE');
    },
    estacionamento() {
      return rect(0, 0, W, H, '#F7D8B5') + `<circle cx="650" cy="110" r="60" fill="${PINK}" opacity="0.7"/>` + rect(0, 220, W, 100, '#B9A99A', S) + rect(0, 220, W, 100, 'url(#lines)') +
        floor(320, '#9DA5B0') + [80, 300, 520].map((x) => `<line x1="${x}" y1="360" x2="${x + 120}" y2="360" stroke="#fff" stroke-width="6"/>`).join('');
    },
    quarto() {
      return rect(0, 0, W, H, '#2F3466') + windowSq(520, 50, 200, 160, '#11143A') + `<circle cx="660" cy="100" r="18" fill="${YELLOW}"/>` +
        rect(60, 70, 160, 110, '#fff', S + ' transform="rotate(-4 140 125)"') + `<path d="M90,110 q40,-30 80,0" stroke="${PINK}" stroke-width="4" fill="none" transform="rotate(-4 140 125)"/>` +
        floor(340, '#4A4F80') + rect(80, 330, 640, 60, '#6E74B0', S);
    },
    banco_quadra() {
      return BG.quadra() + rect(80, 320, 640, 30, '#C8A27A', S) + rect(100, 350, 20, 60, INK) + rect(680, 350, 20, 60, INK);
    },
    onibus() {
      return rect(0, 0, W, H, '#BFE3F5') + rect(0, 120, W, 260, YELLOW, S) + [40, 230, 420, 610].map((x) => rect(x, 150, 150, 110, '#CFE3EE', S)).join('') + floor(380, '#9DA5B0');
    },
    noite() {
      return rect(0, 0, W, H, '#1C1F45') + [...Array(30)].map((_, i) => `<circle cx="${(i * 137) % 800}" cy="${(i * 71) % 260}" r="${1 + (i % 3)}" fill="#fff" opacity="0.7"/>`).join('') + floor(360, '#2B2F5E');
    },
    vazio() { return rect(0, 0, W, H, PAPER) + rect(0, 0, W, H, 'url(#dotsBlue)', 'opacity="0.35"'); },
  };

  /** Monta um quadro completo: cenário + personagens + textura. */
  function speedLines() {
    let s = '';
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2, w = (i % 3 === 0) ? 10 : 4;
      const x1 = 400 + Math.cos(a) * 190, y1 = 250 + Math.sin(a) * 140;
      const x2 = 400 + Math.cos(a) * 760, y2 = 250 + Math.sin(a) * 760;
      const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
      s += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} L${(x2 + nx).toFixed(1)},${(y2 + ny).toFixed(1)} L${(x2 - nx).toFixed(1)},${(y2 - ny).toFixed(1)}Z" fill="${INK}"/>`;
    }
    return `<g opacity="0.55">${s}</g>`;
  }

  function panel(bg, chars, bgArg, opts = {}) {
    const draw = (window.CENARIOS && window.CENARIOS[bg]) || BG[bg] || (window.CENARIOS && window.CENARIOS.vazio) || BG.vazio;
    const n = chars.length;
    // enquadramento: 1 personagem = close; 2 = plano médio; 3 = americano; 4+ = conjunto
    const plano = n === 1 ? { s: 1.5, y: H + 200 } : n === 2 ? { s: 1.16, y: H + 70 } : n === 3 ? { s: 1, y: H + 4 } : { s: 0.82, y: H + 4 };
    const parts = chars.map((ch, i) => {
      const x = ch.x != null ? ch.x * W : (n === 1 ? 400 : 140 + (i * (520 / (n - 1 || 1))));
      return character(ch.id, { ...ch, x, y: plano.y, scale: ch.scale || plano.s });
    });
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g class="bg">${draw(bgArg)}</g>${opts.impacto ? speedLines() : ''}${parts.join('')}
    </svg>`;
  }

  /** Retrato pequeno para galeria e créditos. */
  function portrait(id, expr) {
    return `<svg viewBox="-110 -300 220 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${character(id, { x: 0, y: 0, expr: expr || 'neutro' })}</svg>`;
  }

  /* Definições (filtros, padrões) ficam num único SVG sempre renderizado.
     O Safari resolve url(#id) pelo primeiro id do documento e falha se ele
     estiver dentro de um elemento display:none (ex.: a capa oculta). */
  if (typeof document !== 'undefined' && document.body) {
    const defsHost = document.createElement('div');
    defsHost.setAttribute('aria-hidden', 'true');
    defsHost.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    defsHost.innerHTML = `<svg width="0" height="0" focusable="false" xmlns="http://www.w3.org/2000/svg">${DEFS}</svg>`;
    document.body.insertBefore(defsHost, document.body.firstChild);
  }

  window.ART = { panel, portrait, CHARS, BG: [...new Set([...Object.keys(BG), ...Object.keys(window.CENARIOS || {})])], W, H };
})();
