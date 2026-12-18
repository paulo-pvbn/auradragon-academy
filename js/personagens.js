/* Personagens ORIGINAIS desenhados em SVG: guerreiro (com camisa de time), formas, monstros e cenário. */
(function (w) {
  'use strict';

  const NIVEIS = [
    { xp: 0,    nome: 'Aprendiz do Ki',     emoji: '🌱', aura: '#dfefff', hair: '#2b2b3b', n: 3 },
    { xp: 60,   nome: 'Guerreiro',          emoji: '🥋', aura: '#8fd3ff', hair: '#2b2b3b', n: 4 },
    { xp: 180,  nome: 'Guerreiro de Elite', emoji: '⚡', aura: '#5cff9d', hair: '#26343f', n: 5 },
    { xp: 400,  nome: 'Aura Dourada',       emoji: '✨', aura: '#ffd23d', hair: '#ff9a1f', n: 6, big: true },
    { xp: 700,  nome: 'Aura Azul',          emoji: '🔷', aura: '#38b6ff', hair: '#38b6ff', n: 7, big: true },
    { xp: 1100, nome: 'Lendário',           emoji: '🔥', aura: '#ff5a2a', hair: '#ff3b2a', n: 8, big: true, bolt: true },
    { xp: 1700, nome: 'Craque Supremo',     emoji: '🏆', aura: '#c07bff', hair: '#f3eaff', n: 9, big: true, bolt: true }
  ];
  const CORES = { azul: '#2f7bff', amarelo: '#ffd23d', vermelho: '#ff4b4b', verde: '#2ecc71' };
  const NUM = { azul: '#fff', amarelo: '#3a2a00', vermelho: '#fff', verde: '#06260f' };

  function nivelIdx(xp) { let i = 0; NIVEIS.forEach((n, k) => { if (xp >= n.xp) i = k; }); return i; }

  /* Guerreiro: pés na origem (0,0), altura ~ -112 (-130 nas formas com cabelo grande). */
  function heroG(tier, cor, auraCor) {
    const T = NIVEIS[tier] || NIVEIS[0], AU = auraCor || T.aura;
    const jersey = CORES[cor] || CORES.azul, txt = NUM[cor] || '#fff', skin = '#f2c9a0', ink = '#0d1530';
    let flames = '';
    for (let i = 0; i < T.n; i++) {
      const t = T.n === 1 ? 0 : (i / (T.n - 1)) * 2 - 1;
      const x = Math.round(t * 32);
      const h = 66 + Math.round(Math.cos(t * 1.4) * 38) + (i % 2 ? 10 : 0);
      flames += '<path class="fl" style="animation-delay:-' + (i * 0.17).toFixed(2) + 's" d="M' + (x - 10) + ',-6 C' + (x - 17) + ',-' + Math.round(h * 0.5) +
        ' ' + (x - 4) + ',-' + Math.round(h * 0.8) + ' ' + x + ',-' + h + ' C' + (x + 4) + ',-' + Math.round(h * 0.8) + ' ' + (x + 17) + ',-' + Math.round(h * 0.5) +
        ' ' + (x + 10) + ',-6Z" fill="' + AU + '"/>';
    }
    let bolts = '';
    if (T.bolt) {
      bolts = '<path class="bolt" d="M-40,-30 l9,-12 l-5,0 l10,-14" stroke="' + AU + '" fill="none" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path class="bolt b2" d="M40,-60 l-9,-12 l5,0 l-10,-14" stroke="' + AU + '" fill="none" stroke-width="2.5" stroke-linecap="round"/>';
    }
    const hair = T.big
      ? '-20,-86 -34,-108 -14,-97 -16,-126 -3,-100 7,-132 14,-98 32,-124 24,-98 36,-106 20,-86 14,-96 0,-92 -14,-96'
      : '-20,-86 -27,-106 -13,-95 -8,-114 0,-97 9,-114 14,-95 27,-106 20,-86 14,-96 0,-92 -14,-96';
    return '<g class="bob">' +
      '<g class="aura"><ellipse class="glow" cx="0" cy="-55" rx="44" ry="64" fill="' + AU + '"/>' + flames + bolts + '</g>' +
      '<ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,.35)"/>' +
      '<rect x="-14" y="-34" width="11" height="30" rx="4" fill="#1d2b5a"/><rect x="3" y="-34" width="11" height="30" rx="4" fill="#1d2b5a"/>' +
      '<ellipse cx="-9" cy="-2" rx="9" ry="4.5" fill="#fff" stroke="#222" stroke-width="1.5"/><ellipse cx="10" cy="-2" rx="9" ry="4.5" fill="#fff" stroke="#222" stroke-width="1.5"/>' +
      '<rect x="-31" y="-62" width="10" height="28" rx="5" fill="' + skin + '" transform="rotate(12 -26 -60)"/>' +
      '<path d="M-21,-64 Q0,-70 21,-64 L19,-32 Q0,-28 -19,-32Z" fill="' + jersey + '" stroke="' + ink + '" stroke-width="2"/>' +
      '<text x="0" y="-41" text-anchor="middle" font-size="17" font-weight="800" fill="' + txt + '" font-family="system-ui,sans-serif">7</text>' +
      '<rect x="-19" y="-35" width="38" height="8" rx="3" fill="' + ink + '"/>' +
      '<g class="arm"><rect x="20" y="-62" width="10" height="28" rx="5" fill="' + skin + '"/><circle cx="25" cy="-33" r="6" fill="' + skin + '"/></g>' +
      '<circle cx="0" cy="-80" r="19" fill="' + skin + '" stroke="' + ink + '" stroke-width="2"/>' +
      '<polygon points="' + hair + '" fill="' + T.hair + '" stroke="rgba(0,0,0,.45)" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<ellipse cx="-8" cy="-78" rx="5" ry="6" fill="#fff"/><ellipse cx="8" cy="-78" rx="5" ry="6" fill="#fff"/>' +
      '<circle cx="-6.5" cy="-77" r="3" fill="' + (tier >= 3 ? '#0aa' : '#222') + '"/><circle cx="9.5" cy="-77" r="3" fill="' + (tier >= 3 ? '#0aa' : '#222') + '"/>' +
      '<path d="M-15,-88 L-3,-84 M15,-88 L3,-84" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M-4,-68 Q1,-65 6,-69" stroke="' + ink + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '</g>';
  }

  function heroSVG(tier, cor, size, cls, auraCor) {
    const T = NIVEIS[tier] || NIVEIS[0];
    const top = T.big ? -136 : -122;
    const h = 6 - top;
    return '<svg class="hsvg" viewBox="-58 ' + top + ' 116 ' + h + '" width="' + size + '" height="' + Math.round(size * h / 116) + '" aria-hidden="true">' +
      '<g class="hero ' + (cls || '') + '">' + heroG(tier, cor, auraCor) + '</g></svg>';
  }

  /* Monstros ORIGINAIS (pés em 0,0). */
  const INIMIGOS = [
    { nome: 'Sombra do Sinal', draw: function () {
      return '<ellipse cx="0" cy="2" rx="34" ry="6" fill="rgba(0,0,0,.35)"/>' +
        '<path d="M-34,0 C-42,-50 -20,-98 0,-98 C20,-98 42,-50 34,0 Q20,-12 10,0 Q0,-12 -10,0 Q-20,-12 -34,0Z" fill="#3b2a6b" stroke="#150d33" stroke-width="2.5"/>' +
        '<ellipse cx="-13" cy="-62" rx="7" ry="8" fill="#ffe14a"/><ellipse cx="13" cy="-62" rx="7" ry="8" fill="#ffe14a"/>' +
        '<rect x="-14.5" y="-68" width="3" height="12" rx="1.5" fill="#111"/><rect x="11.5" y="-68" width="3" height="12" rx="1.5" fill="#111"/>' +
        '<path d="M-14,-42 l5,6 l5,-6 l5,6 l5,-6 l5,6 l5,-6" stroke="#fff" stroke-width="2.5" fill="none"/>' +
        '<text x="0" y="-18" text-anchor="middle" font-size="26" font-weight="900" fill="#ff6bd6" font-family="system-ui">−</text>';
    } },
    { nome: 'Golem Negativo', draw: function () {
      return '<ellipse cx="0" cy="2" rx="38" ry="6" fill="rgba(0,0,0,.35)"/>' +
        '<rect x="-24" y="-30" width="18" height="30" rx="4" fill="#5d647c"/><rect x="6" y="-30" width="18" height="30" rx="4" fill="#5d647c"/>' +
        '<rect x="-42" y="-84" width="16" height="44" rx="6" fill="#6f7792"/><rect x="26" y="-84" width="16" height="44" rx="6" fill="#6f7792"/>' +
        '<rect x="-30" y="-86" width="60" height="58" rx="8" fill="#7a8199" stroke="#2a2f45" stroke-width="2.5"/>' +
        '<rect x="-20" y="-114" width="40" height="30" rx="7" fill="#8a92ad" stroke="#2a2f45" stroke-width="2.5"/>' +
        '<rect x="-14" y="-104" width="10" height="7" rx="2" fill="#ff4b4b"/><rect x="4" y="-104" width="10" height="7" rx="2" fill="#ff4b4b"/>' +
        '<path d="M-10,-91 H10" stroke="#2a2f45" stroke-width="3"/>' +
        '<text x="0" y="-48" text-anchor="middle" font-size="34" font-weight="900" fill="#ffd23d" font-family="system-ui">−</text>';
    } },
    { nome: 'Slime da Incógnita', draw: function () {
      return '<ellipse cx="0" cy="2" rx="42" ry="6" fill="rgba(0,0,0,.35)"/>' +
        '<path d="M-44,0 C-48,-34 -28,-78 0,-78 C28,-78 48,-34 44,0 Z" fill="#46c46a" stroke="#175a2c" stroke-width="2.5"/>' +
        '<ellipse cx="-14" cy="-44" rx="8" ry="10" fill="#fff"/><ellipse cx="14" cy="-44" rx="8" ry="10" fill="#fff"/>' +
        '<circle cx="-16" cy="-42" r="4" fill="#111"/><circle cx="12" cy="-42" r="4" fill="#111"/>' +
        '<path d="M-10,-22 Q0,-14 10,-22" stroke="#175a2c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<text x="0" y="-62" text-anchor="middle" font-size="22" font-weight="900" fill="#0b3d1a" font-family="system-ui">x</text>';
    } },
    { nome: 'Robô Zero', draw: function () {
      return '<ellipse cx="0" cy="2" rx="36" ry="6" fill="rgba(0,0,0,.35)"/>' +
        '<rect x="-20" y="-26" width="14" height="26" rx="3" fill="#3a4a6a"/><rect x="6" y="-26" width="14" height="26" rx="3" fill="#3a4a6a"/>' +
        '<rect x="-40" y="-80" width="12" height="38" rx="5" fill="#5a6c92"/><rect x="28" y="-80" width="12" height="38" rx="5" fill="#5a6c92"/>' +
        '<rect x="-28" y="-82" width="56" height="58" rx="10" fill="#6f84b3" stroke="#1d2744" stroke-width="2.5"/>' +
        '<rect x="-22" y="-112" width="44" height="30" rx="8" fill="#8ca2d4" stroke="#1d2744" stroke-width="2.5"/>' +
        '<path d="M0,-112 V-124" stroke="#1d2744" stroke-width="3"/><circle cx="0" cy="-126" r="4" fill="#ff4b4b"/>' +
        '<rect x="-16" y="-102" width="32" height="9" rx="4" fill="#0e1830"/><rect x="-12" y="-100" width="10" height="5" rx="2" fill="#5cff9d"/><rect x="2" y="-100" width="10" height="5" rx="2" fill="#5cff9d"/>' +
        '<text x="0" y="-45" text-anchor="middle" font-size="30" font-weight="900" fill="#fff" font-family="system-ui">0</text>';
    } },
    { nome: 'Fantasma do Erro', draw: function () {
      return '<ellipse cx="0" cy="2" rx="30" ry="5" fill="rgba(0,0,0,.25)"/>' +
        '<path d="M-34,-6 C-40,-60 -22,-100 0,-100 C22,-100 40,-60 34,-6 L24,-14 L12,-4 L0,-14 L-12,-4 L-24,-14 Z" fill="#e8e6ff" stroke="#6a62b8" stroke-width="2.5"/>' +
        '<ellipse cx="-12" cy="-66" rx="6" ry="8" fill="#2a2470"/><ellipse cx="12" cy="-66" rx="6" ry="8" fill="#2a2470"/>' +
        '<ellipse cx="0" cy="-46" rx="6" ry="8" fill="#2a2470"/>' +
        '<text x="0" y="-22" text-anchor="middle" font-size="22" font-weight="900" fill="#ff5d6c" font-family="system-ui">?</text>';
    } }
  ];

  /* Cenário: céu de energia, montanhas e campo de futebol. */
  const CENA =
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16276b"/><stop offset="1" stop-color="#6a3aa0"/></linearGradient>' +
    '<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27a557"/><stop offset="1" stop-color="#166b38"/></linearGradient></defs>' +
    '<rect width="400" height="190" fill="url(#sky)"/>' +
    '<g fill="#fff" opacity=".7"><circle cx="40" cy="22" r="1.3"/><circle cx="120" cy="40" r="1"/><circle cx="210" cy="18" r="1.4"/><circle cx="300" cy="36" r="1.1"/><circle cx="360" cy="14" r="1.3"/><circle cx="260" cy="60" r="1"/></g>' +
    '<path d="M0,150 L50,96 L90,130 L150,80 L210,134 L270,92 L330,128 L400,86 L400,155 L0,155Z" fill="#26307a"/>' +
    '<rect y="148" width="400" height="42" fill="url(#gr)"/>' +
    '<g stroke="#ffffff66" stroke-width="2" fill="none"><line x1="200" y1="148" x2="200" y2="190"/><ellipse cx="200" cy="172" rx="62" ry="11"/><path d="M0,150 H400"/></g>';

  /* Cenário 3D da batalha: só estrelas no SVG; céu, montanhas e campo em perspectiva ficam em camadas HTML atrás (ver style.css). */
  const CENA3D = '<g fill="#fff" opacity=".75"><circle cx="40" cy="22" r="1.3"/><circle cx="120" cy="40" r="1"/><circle cx="210" cy="18" r="1.4"/><circle cx="300" cy="36" r="1.1"/><circle cx="360" cy="14" r="1.3"/><circle cx="260" cy="60" r="1"/></g>';
  const BG3D = '<div class="bg3d" aria-hidden="true"><div class="sky"></div><div class="lua"></div><div class="aur"></div>' +
    '<div class="mt m3"></div><div class="mt m2"></div><div class="mt m1"></div>' +
    '<div class="luz l1"></div><div class="luz l2"></div>' +
    '<div class="chaowrap"><div class="chao"></div><div class="linha"></div></div><div class="cratera" id="cratera"></div></div>';
  w.Personagens = { NIVEIS, CORES, NUM, nivelIdx, heroG, heroSVG, INIMIGOS, CENA, CENA3D, BG3D };
})(typeof window !== 'undefined' ? window : globalThis);
