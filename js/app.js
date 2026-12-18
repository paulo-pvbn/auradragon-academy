(function () {
  'use strict';
  const U = window.ArenaUtil, P = window.Personagens, L = window.Loja;
  const CAPS = window.CAPITULOS || [];
  const NIVEIS = P.NIVEIS, nivelIdx = P.nivelIdx;
  /* Perfis: cada criança tem o próprio guerreiro, XP, galeria e baús. O índice guarda a lista e a senha dos pais. */
  const IDX = 'arena-ki-perfis';
  const chaveDe = (id) => (id === 'v1' ? 'arena-ki-v1' : 'arena-ki-v1-' + id);
  function lerIdx() {
    try { const o = JSON.parse(localStorage.getItem(IDX)); if (o && o.ids && o.ids.length) return o; } catch (e) { /* novo */ }
    return { ids: ['v1'], atual: 'v1', pin: null };
  }
  let INDEX = lerIdx();
  if (INDEX.ids.indexOf(INDEX.atual) < 0) INDEX.atual = INDEX.ids[0];
  function salvarIdx() { try { localStorage.setItem(IDX, JSON.stringify(INDEX)); } catch (e) { /* ignora */ } }
  let KEY = chaveDe(INDEX.atual);
  const hashPin = (x) => { let h = 7; const t = 'ki:' + x; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return String(h); };
  function nomeDoPerfil(id) {
    try { const o = JSON.parse(localStorage.getItem(chaveDe(id))); return (o && o.hero && o.hero.nome) || 'Novo guerreiro'; } catch (e) { return 'Novo guerreiro'; }
  }
  const DISCS = [['Matemática', '🔢'], ['Ciências', '🔬']], ANOS = [5, 7];
  const META_MIN = 30, ROUND = 5, IDLE_S = 120, SIM_N = 10, SIM_BONUS = 70, BAU_DIA = 3;
  const GOL = ['GOOOL! ⚽', 'Golaço! 🎯', 'Na rede! 🥅', 'Que chute! 🔥', 'Poder subindo! ⚡'];

  const $ = (s, r) => (r || document).querySelector(s);
  const app = $('#app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const dia = (d) => (d || new Date()).toLocaleDateString('sv-SE');
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  /* ---------- Estado salvo no aparelho ---------- */
  function padrao() { return { xp: 0, hero: null, vitorias: 0, daily: {}, caps: {}, golpe: false, cristais: 0, baus: 0, pity: 0, cartas: {}, inv: [], eq: {}, settings: { sound: false, calm: false } }; }
  function carregar() {
    try {
      const r = localStorage.getItem(KEY);
      if (r) { const o = JSON.parse(r), p = padrao(); return Object.assign(p, o, { settings: Object.assign(p.settings, o.settings || {}) }); }
    } catch (e) { /* sem storage */ }
    return padrao();
  }
  let S = carregar();
  function salvar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignora */ } }
  const dayRec = (k) => { k = k || dia(); return (S.daily[k] = S.daily[k] || { sec: 0, ok: 0, ans: 0 }); };
  const capRec = (id) => (S.caps[id] = S.caps[id] || { ok: 0, ans: 0, rounds: 0, best: 0 });
  const corHeroi = () => (S.hero && S.hero.cor) || 'azul';
  const eqItem = (cat, pad) => L.item((S.eq || {})[cat]) || (pad ? L.item(pad) : null);
  const auraEq = () => { const i = eqItem('aura'); return i ? i.cor : undefined; };
  const bolaEq = () => eqItem('bola', 'bola-padrao');
  const poderEq = () => eqItem('poder', 'poder-padrao');
  const tem = (id) => !!L.item(id) && (L.item(id).custo === 0 || S.inv.indexOf(id) >= 0);

  function diasSeguidos(st) {
    st = st || S; let n = 0; const d = new Date();
    for (let i = 0; i < 400; i++) {
      const r = st.daily[dia(d)];
      if (r && r.sec >= 600) n++; else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function estrelas(c) {
    const r = capRec(c.id); if (r.ans < 5) return 0;
    const p = r.ok / r.ans; return p >= 0.9 ? 3 : p >= 0.75 ? 2 : p >= 0.5 ? 1 : 0;
  }

  /* ---------- Som ---------- */
  function bip(freqs, dur) {
    if (!S.settings.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = bip.ctx || (bip.ctx = new AC()); let t = ctx.currentTime;
      freqs.forEach((f) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur); t += dur * 0.8;
      });
    } catch (e) { /* ignora */ }
  }
  function aplicarCalmo() { document.body.classList.toggle('calm', !!S.settings.calm); }

  /* ---------- Barra superior ---------- */
  function topo(flash) {
    checarMissao();
    const i = nivelIdx(S.xp), n = NIVEIS[i], prox = NIVEIS[i + 1];
    const pct = prox ? Math.round(((S.xp - n.xp) / (prox.xp - n.xp)) * 100) : 100;
    const avatar = S.hero ? '<span class="emo mini">' + P.heroSVG(i, corHeroi(), 40, '', auraEq()) + '</span>' : '<span class="emo">' + n.emoji + '</span>';
    $('#topbar').innerHTML =
      '<div class="lvl' + (flash ? ' levelup' : '') + '">' + avatar + '<div class="txt"><b>' + esc(n.nome) + ' · ' + S.xp + ' XP</b>' +
      '<div class="xpbar" title="Progresso para a próxima forma"><i style="width:' + pct + '%"></i></div></div></div>' +
      '<span class="pill" title="Cristais de Ki: ganhos nos simulados">💎 ' + (S.cristais || 0) + '</span>' + (S.baus ? '<span class="pill" title="Baús do Ki para abrir">🎁 ' + S.baus + '</span>' : '') + '<span class="pill" title="Dias seguidos com 10+ minutos">🔥 ' + diasSeguidos() + ' dia(s)</span>';
  }

  /* ---------- Telas ---------- */
  let sess = null, timer = null, lastAct = Date.now();
  function pararRelogio() { if (timer) { clearInterval(timer); timer = null; } }

  function criarHeroi() {
    topo();
    let cor = 'azul', ano = (S.filtro && S.filtro.ano) || 7;
    app.innerHTML =
      '<section class="card" style="text-align:center"><h1>Crie seu guerreiro!</h1><p class="muted">Ele vai lutar com a matemática e ganhar formas cada vez mais poderosas.</p>' +
      '<div class="prev" id="prev"></div>' +
      '<p><input id="nome" class="txt" maxlength="14" placeholder="Nome do guerreiro" aria-label="Nome do guerreiro"></p>' +
      '<p class="muted">Cor da camisa:</p><div class="row center" id="sws">' +
      Object.keys(P.CORES).map((c) => '<button class="sw" data-c="' + c + '" style="background:' + P.CORES[c] + '" aria-label="' + c + '"></button>').join('') +
      '</div><p class="muted">Qual é o seu ano?</p><div class="tabs" style="justify-content:center" id="anos">' + ANOS.map((a) => '<button class="tab' + (a === ano ? ' on' : '') + '" data-ano="' + a + '">' + a + 'º ano</button>').join('') + '</div><p><button class="btn big green" id="ok">⚡ Começar aventura</button></p></section>';
    const prev = () => { $('#prev').innerHTML = P.heroSVG(1, cor, 170, 'c2'); app.querySelectorAll('.sw').forEach((b) => b.classList.toggle('on', b.dataset.c === cor)); };
    app.querySelectorAll('.sw').forEach((b) => { b.onclick = () => { cor = b.dataset.c; prev(); }; });
    app.querySelectorAll('[data-ano]').forEach((b) => { b.onclick = () => { ano = +b.dataset.ano; app.querySelectorAll('[data-ano]').forEach((x) => x.classList.toggle('on', x === b)); }; });
    prev();
    $('#ok').onclick = () => {
      S.filtro = Object.assign({ disc: 'Matemática' }, S.filtro || {}, { ano: ano });
      S.hero = { nome: ($('#nome').value.trim() || 'Guerreiro').slice(0, 14), cor: cor };
      salvar(); home();
    };
  }

  /* Escolha de matéria, ano e lição na tela inicial */
  function seletorHome() {
    S.filtro = S.filtro || { disc: 'Matemática', ano: 7 };
    const F = S.filtro;
    const chips = (lista, atual, attr) => lista.map((x) => '<button class="tab' + (String(x[0]) === String(atual) ? ' on' : '') + '" data-' + attr + '="' + x[0] + '">' + x[1] + '</button>').join('');
    const vis = CAPS.filter((c) => c.disciplina === F.disc && c.ano === F.ano);
    const licoes = vis.length ? vis.map((c) => {
      const r = capRec(c.id), st = estrelas(c);
      return '<button class="cap" data-cap="' + c.id + '"><span class="emo">' + c.emoji + '</span><span class="meta"><b>' + esc(c.titulo) + '</b><small>' + esc(c.tema) + '</small></span><span class="stars">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</span></button>';
    }).join('') : '<p class="muted">Ainda não há lições de <b>' + esc(F.disc) + '</b> do <b>' + F.ano + 'º ano</b>. Quando as páginas do livro chegarem, elas aparecem aqui!</p>';
    return '<div class="tabs">' + chips(ANOS.map((a) => [a, a + 'º ano']), F.ano, 'a') + '</div>' +
      '<div class="tabs">' + chips(DISCS.map((d) => [d[0], d[1] + ' ' + d[0]]), F.disc, 'd') + '</div>' +
      '<p class="muted" style="margin:6px 0">Escolha a lição:</p><div class="grid">' + licoes + '</div>';
  }
  function bindSeletor(volta) {
    const F = S.filtro;
    app.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { F.disc = b.dataset.d; salvar(); volta(); }; });
    app.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { F.ano = +b.dataset.a; salvar(); volta(); }; });
    app.querySelectorAll('[data-cap]').forEach((b) => { b.onclick = () => capitulo(CAPS.filter((c) => c.id === b.dataset.cap)[0]); });
  }

  function home() {
    pararRelogio(); sess = null;
    if (!S.hero) { criarHeroi(); return; }
    const r = dayRec(), min = Math.floor(r.sec / 60), pct = Math.min(100, Math.round(r.sec / (META_MIN * 60) * 100));
    const i = nivelIdx(S.xp), n = NIVEIS[i], prox = NIVEIS[i + 1];
    topo();
    pinLiberado = false;
    const barra = '<div class="perfis">' + INDEX.ids.map((id) => '<button class="tab' + (id === INDEX.atual ? ' on' : '') + '" data-perfil="' + id + '">👤 ' + esc(nomeDoPerfil(id)) + '</button>').join('') + '<button class="tab" id="addperfil" title="Novo perfil (pede a senha dos pais)">＋</button></div>';
    app.innerHTML = barra +
      '<section class="card homehero"><button class="link ednome" id="ednome" title="Mudar o nome do guerreiro">✏️ nome</button><div class="hv">' + P.heroSVG(i, corHeroi(), 170, 'c2', auraEq()) + '</div>' +
      '<div><h1 id="nm">' + esc(S.hero.nome) + '</h1><p><b>' + esc(n.nome) + '</b> · ' + S.xp + ' XP · 🏆 ' + S.vitorias + ' vitórias</p>' +
      (prox ? '<p class="muted">Faltam <b>' + (prox.xp - S.xp) + ' XP</b> para a forma <b>' + esc(prox.nome) + '</b>!</p>' : '<p>Forma máxima alcançada! 🏆</p>') +
      (S.golpe ? '<p class="golpe">⚡ Recarga de Ki guardada!</p>' : '') + '<button class="btn big" id="gal">🎁 Galeria do Ki</button> <button class="btn alt" id="bau">🎁 Baú do Ki' + (S.baus ? ' (' + S.baus + ')' : '') + '</button> <button class="btn alt" id="formas">🌟 Formas</button></div></section>' + (r.bauAviso ? '<div class="banner">🏆 Missão do dia cumprida! Você ganhou 1 Baú do Ki.</div>' : '') +
      '<section class="card escolha"><h2>📚 O que vamos estudar hoje?</h2>' + seletorHome() + '</section>' +
      '<section class="card hero"><div class="ring' + (pct >= 100 ? ' full' : '') + '" style="--p:' + pct + '"><div><b>' + min + '</b><small>de ' + META_MIN + ' min</small></div></div>' +
      '<div><h2>Missão de hoje</h2><p>' + (pct >= 100 ? 'Missão cumprida! 🏆 Você já pode descansar, ou lutar mais uma rodada.' : 'Treine até ' + META_MIN + ' minutos para carregar seu poder.') + '</p></div></section>' +
      '<p class="foot"><button class="link" id="pais">Área dos pais</button> · ' +
      '<button class="link" id="som">Som: ' + (S.settings.sound ? 'ligado' : 'desligado') + '</button> · ' +
      '<button class="link" id="calmo">Modo calmo: ' + (S.settings.calm ? 'ligado' : 'desligado') + '</button></p>';
    bindSeletor(home);
    app.querySelectorAll('[data-perfil]').forEach((b) => { b.onclick = () => { if (b.dataset.perfil !== INDEX.atual) trocarPerfil(b.dataset.perfil); }; });
    $('#addperfil').onclick = () => pedirPin(novoPerfil);
    $('#formas').onclick = formas; $('#bau').onclick = () => bau();
    if (r.bauAviso) { r.bauAviso = false; salvar(); }
    $('#gal').onclick = () => galeria();
    $('#ednome').onclick = () => {
      $('#nm').innerHTML = '<input id="novoNome" class="txt" maxlength="14" aria-label="Nome do guerreiro" value="' + esc(S.hero.nome) + '"> <button class="btn" id="svnome">Salvar</button>';
      const i = $('#novoNome'); i.focus(); i.select();
      const ok = () => { S.hero.nome = (i.value.trim() || S.hero.nome).slice(0, 14); salvar(); home(); };
      $('#svnome').onclick = ok; i.onkeydown = (e) => { if (e.key === 'Enter') ok(); };
    };
    $('#pais').onclick = pais;
    $('#som').onclick = () => { S.settings.sound = !S.settings.sound; salvar(); bip([660, 880], 0.12); home(); };
    $('#calmo').onclick = () => { S.settings.calm = !S.settings.calm; salvar(); aplicarCalmo(); home(); };
  }

  function formas() {
    topo();
    const atual = nivelIdx(S.xp);
    let h = '<button class="link" id="voltar">← Início</button><h1>Formas do guerreiro</h1><p class="muted">Ganhe XP para liberar cada transformação.</p><div class="forms">';
    NIVEIS.forEach((n, i) => {
      const livre = S.xp >= n.xp;
      h += '<div class="form' + (livre ? '' : ' locked') + (i === atual ? ' now' : '') + '">' + P.heroSVG(i, corHeroi(), 120, 'c2', auraEq()) +
        '<b>' + (livre ? esc(n.nome) : '???') + '</b><small>' + (livre ? (i === atual ? 'forma atual' : 'liberada') : n.xp + ' XP') + '</small></div>';
    });
    app.innerHTML = h + '</div>';
    $('#voltar').onclick = home;
  }

  /* ---------- Galeria do Ki: troque 💎 por skins ---------- */
  function previewItem(it) {
    if (it.cat === 'cor') return P.heroSVG(1, it.key, 84, '', auraEq());
    if (it.cat === 'aura') return P.heroSVG(3, corHeroi(), 84, 'c2', it.cor);
    const body = it.cat === 'bola' ? L.bolaSvg(it, '#8fd3ff') : L.poderSvg(it);
    return '<svg viewBox="-100 -28 140 56" width="130" height="52" aria-hidden="true">' + body + '</svg>';
  }
  function equipado(it) {
    if (it.cat === 'cor') return corHeroi() === it.key;
    if (it.cat === 'aura') return (S.eq || {}).aura === it.id;
    const atual = (S.eq || {})[it.cat] || (it.cat === 'bola' ? 'bola-padrao' : 'poder-padrao');
    return atual === it.id;
  }
  function equipar(it) {
    S.eq = S.eq || {};
    if (it.cat === 'cor') S.hero.cor = it.key; else S.eq[it.cat] = it.id;
    salvar();
  }
  function galeria(aba, msg) {
    pararRelogio(); sess = null; sim = null; topo();
    aba = aba || S.galAba || 'cor'; S.galAba = aba;
    const cat = L.CATS.filter((c) => c.id === aba)[0];
    const abas = L.CATS.map((c) => '<button class="tab' + (c.id === aba ? ' on' : '') + '" data-a="' + c.id + '">' + c.emoji + ' ' + c.nome + '</button>').join('');
    let itens = L.ITENS.filter((i) => i.cat === aba);
    if (aba === 'cor') {
      const base = [['azul', 'Camisa Azul'], ['amarelo', 'Camisa Amarela'], ['vermelho', 'Camisa Vermelha'], ['verde', 'Camisa Verde']].map((x) => ({ id: 'cor-' + x[0], cat: 'cor', nome: x[1], custo: 0, key: x[0], cor: P.CORES[x[0]], desc: 'Cor de início. Já é sua!' }));
      itens = base.concat(itens);
    }
    if (aba === 'aura') itens = [{ id: 'aura-padrao', cat: 'aura', nome: 'Aura da forma', custo: 0, cor: null, desc: 'A aura muda sozinha conforme a sua forma.' }].concat(itens);
    const cards = itens.map((it) => {
      const meu = it.custo === 0 || S.inv.indexOf(it.id) >= 0;
      const eq = it.id === 'aura-padrao' ? !(S.eq || {}).aura : equipado(it);
      let btn;
      if (eq) btn = '<button class="btn alt" disabled>✔ Equipado</button>';
      else if (meu) btn = '<button class="btn green" data-eq="' + it.id + '">Equipar</button>';
      else if ((S.cristais || 0) >= it.custo) btn = '<button class="btn" data-buy="' + it.id + '">Comprar · ' + it.custo + ' 💎</button>';
      else btn = '<button class="btn alt" disabled>Faltam ' + (it.custo - (S.cristais || 0)) + ' 💎</button>';
      const prev = it.id === 'aura-padrao' ? P.heroSVG(nivelIdx(S.xp), corHeroi(), 84, 'c2') : previewItem(it);
      return '<div class="item' + (meu ? ' meu' : '') + '"><div class="pv">' + prev + '</div><b>' + esc(it.nome) + '</b><small>' + esc(it.desc) + '</small>' +
        (meu ? '' : '<span class="preco">' + it.custo + ' 💎</span>') + btn + '</div>';
    }).join('');
    app.innerHTML = '<button class="link" id="voltar">← Início</button><h1>🎁 Galeria do Ki</h1>' +
      '<p class="saldo">Seus cristais: <b>💎 ' + (S.cristais || 0) + '</b></p>' + (msg ? '<div class="banner">' + msg + '</div>' : '') +
      '<p class="muted">Como ganhar 💎: faça o <b>📝 Simulado</b> de um capítulo e tire <b>' + SIM_BONUS + '% ou mais</b> (8 💎; 12 💎 com 90%; 16 💎 com 100%). Vale no 1º simulado do dia de cada capítulo. Também dá para ganhar itens no <button class="link" id="irbau">🎁 Baú do Ki</button>.</p>' +
      '<div class="tabs">' + abas + '</div><p class="muted">' + esc(cat.dica) + '</p><div class="itens">' + cards + '</div>';
    $('#voltar').onclick = home;
    app.querySelectorAll('.tab').forEach((b) => { b.onclick = () => galeria(b.dataset.a); });
    if ($('#irbau')) $('#irbau').onclick = () => bau();
    app.querySelectorAll('[data-eq]').forEach((b) => {
      b.onclick = () => { const id = b.dataset.eq; if (id === 'aura-padrao') { S.eq = S.eq || {}; delete S.eq.aura; salvar(); } else equipar(L.item(id) || itens.filter((x) => x.id === id)[0]); galeria(aba); };
    });
    app.querySelectorAll('[data-buy]').forEach((b) => {
      b.onclick = () => {
        const it = L.item(b.dataset.buy);
        if (!it || (S.cristais || 0) < it.custo || S.inv.indexOf(it.id) >= 0) return;
        S.cristais -= it.custo; S.inv.push(it.id); equipar(it); bip([523, 659, 784, 1047], 0.1);
        galeria(aba, '🎉 Você ganhou <b>' + esc(it.nome) + '</b> e já está usando!');
      };
    });
  }


  /* ---------- Baú do Ki: lootbox POSITIVA ----------
     Só se ganha estudando (nunca comprando). Máximo de BAU_DIA por dia. Sem perda, sem relógio, sem "quase".
     Todo baú traz um Cartão de Curiosidade (aprendizado). Garantia: a cada 5 baús, 1 item novo.
     Repetidos viram 💎. As chances ficam visíveis na tela. */
  function ganharBau() {
    const r = dayRec();
    if ((r.bausGanhos || 0) >= BAU_DIA) return false;
    r.bausGanhos = (r.bausGanhos || 0) + 1; S.baus = (S.baus || 0) + 1; return true;
  }
  function checarMissao() {
    if (!S.hero) return;
    const r = dayRec();
    if (r.sec >= META_MIN * 60 && !r.bauMissao) { r.bauMissao = true; if (ganharBau()) r.bauAviso = true; salvar(); }
  }
  const CHANCES = { epico: 0.08, raro: 0.32 };

  function sortearBau() {
    const livres = L.ITENS.filter((i) => i.custo > 0 && S.inv.indexOf(i.id) < 0);
    const garantido = (S.pity || 0) >= 4, x = Math.random();
    let tipo = x < CHANCES.epico ? 'epico' : x < CHANCES.epico + CHANCES.raro ? 'raro' : 'comum';
    if (garantido && tipo === 'comum') tipo = 'raro';
    let item = null, cris = 0;
    if (tipo === 'epico') item = U.pick(livres.filter((i) => i.custo >= 20)) || U.pick(livres);
    if (tipo === 'raro') item = U.pick(livres.filter((i) => i.custo < 20)) || U.pick(livres);
    if (item) { S.inv.push(item.id); S.pity = 0; } else { S.pity = (S.pity || 0) + 1; cris = tipo === 'comum' ? U.ri(3, 5) : 8; }
    const F = S.albF || S.filtro || { disc: 'Matemática', ano: 7 };
    const faltam = (window.Cartas || []).filter((c) => !(S.cartas || {})[c.id]);
    const carta = U.pick(faltam.filter((c) => c.disc === F.disc && c.ano === F.ano)) || U.pick(faltam) || null;
    if (carta) { S.cartas = S.cartas || {}; S.cartas[carta.id] = dia(); } else cris += 2;
    S.baus -= 1; S.cristais = (S.cristais || 0) + cris; salvar();
    return { tipo, item, cris, carta };
  }

  function bau(msg) {
    pararRelogio(); sess = null; sim = null; topo();
    const n = S.baus || 0, r = dayRec(), hoje = r.bausGanhos || 0, tot = (window.Cartas || []).length, tenho = Object.keys(S.cartas || {}).length;
    app.innerHTML = '<button class="link" id="voltar">← Início</button><h1>🎁 Baú do Ki</h1>' + (msg ? '<div class="banner">' + msg + '</div>' : '') +
      '<section class="card" style="text-align:center"><div class="bau-box' + (n ? ' tem' : '') + '">🎁</div>' +
      '<p style="font-size:1.2rem">' + (n ? 'Você tem <b>' + n + '</b> baú' + (n > 1 ? 's' : '') + ' para abrir!' : 'Nenhum baú agora. Estude para ganhar o próximo!') + '</p>' +
      '<div class="row center">' + (n ? '<button class="btn big green" id="abrir">✨ Abrir um baú</button>' : '') + '<button class="btn alt" id="alb">📒 Álbum de Curiosidades (' + tenho + '/' + tot + ')</button></div></section>' +
      '<section class="card"><h2>Como ganhar baús</h2><ul class="lista">' +
      '<li>📖 Concluir a <b>teoria</b> de um capítulo (1ª vez)</li><li>📝 <b>Simulado</b> com ' + SIM_BONUS + '% ou mais (1º do dia no capítulo) · 💯 com 100% vem outro</li>' +
      '<li>📈 <b>Superar</b> sua melhor nota num simulado</li><li>🏆 Completar a <b>missão de ' + META_MIN + ' min</b> do dia</li></ul>' +
      '<p class="muted">Hoje você ganhou <b>' + hoje + ' de ' + BAU_DIA + '</b> baús possíveis. O limite diário existe para você estudar com calma e depois descansar. 😊</p></section>' +
      '<section class="card"><h2>O que vem no baú (chances)</h2><ul class="lista">' +
      '<li>📜 <b>Sempre:</b> 1 Cartão de Curiosidade novo ("Você sabia?")</li>' +
      '<li>🟦 <b>Comum · 60%:</b> 3 a 5 💎</li><li>🟪 <b>Raro · 32%:</b> 1 item novo da Galeria (até 15 💎)</li><li>🟨 <b>Épico · 8%:</b> 1 item novo mais especial (20 💎 ou mais)</li></ul>' +
      '<p class="muted">🛡️ <b>Garantia:</b> a cada 5 baús você recebe pelo menos 1 item novo (faltam no máximo <b>' + Math.max(1, 5 - (S.pity || 0)) + '</b>). Itens e cartas que você já tem viram 💎. Nada é perdido e nunca custa dinheiro de verdade.</p></section>';
    $('#voltar').onclick = home; $('#alb').onclick = album;
    if ($('#abrir')) $('#abrir').onclick = abrirBau;
  }

  function abrirBau() {
    if (!(S.baus > 0)) { bau(); return; }
    const res = sortearBau(), calmo = S.settings.calm;
    topo();
    app.innerHTML = '<section class="card" style="text-align:center"><div class="bau-box abrindo">🎁</div><p>Abrindo o baú…</p></section>';
    bip([392, 523], 0.1);
    setTimeout(() => {
      const nome = { comum: '🟦 Comum', raro: '🟪 Raro', epico: '🟨 Épico!' }[res.tipo];
      let h = '<section class="card revela" style="text-align:center"><div class="big-emoji">🎉</div><h1>' + nome + '</h1>';
      if (res.item) h += '<p class="gem">Item novo: <b>' + esc(res.item.nome) + '</b></p><div class="pv" style="display:inline-block">' + previewItem(res.item) + '</div><p class="muted">' + esc(res.item.desc) + ' Equipe na Galeria!</p>';
      if (res.cris) h += '<p class="gem">+' + res.cris + ' 💎 Cristais de Ki</p>';
      if (res.carta) h += '<div class="carta"><span class="emo">' + res.carta.emoji + '</span><div><small>Cartão de Curiosidade · ' + esc(res.carta.disc) + ' · ' + res.carta.ano + 'º ano</small><b>' + esc(res.carta.titulo) + '</b><p>' + esc(res.carta.texto) + '</p></div></div>';
      h += '<div class="row center">' + (S.baus > 0 ? '<button class="btn green" id="outro">Abrir outro (' + S.baus + ')</button>' : '') +
        '<button class="btn alt" id="alb">📒 Álbum</button><button class="btn alt" id="gal">🎁 Galeria</button><button class="btn alt" id="ini">← Início</button></div></section>';
      app.innerHTML = h; bip([523, 659, 784], 0.1);
      if ($('#outro')) $('#outro').onclick = abrirBau;
      $('#alb').onclick = album; $('#gal').onclick = () => galeria(res.item ? res.item.cat : undefined); $('#ini').onclick = home;
    }, calmo ? 0 : 1100);
  }

  function album() {
    pararRelogio(); sess = null; sim = null; topo();
    S.albF = S.albF || { disc: 'Matemática', ano: 7 }; const F = S.albF;
    const todas = window.Cartas || [], tenho = S.cartas || {};
    const chips = (lista, atual, attr) => lista.map((x) => '<button class="tab' + (String(x[0]) === String(atual) ? ' on' : '') + '" data-' + attr + '="' + x[0] + '">' + x[1] + '</button>').join('');
    const vis = todas.filter((c) => c.disc === F.disc && c.ano === F.ano);
    const cards = vis.map((c) => tenho[c.id]
      ? '<div class="item meu"><div class="pv emo-g">' + c.emoji + '</div><b>' + esc(c.titulo) + '</b><small>' + esc(c.texto) + '</small></div>'
      : '<div class="item"><div class="pv emo-g">🔒</div><b>???</b><small>Carta escondida. Ela pode sair num Baú do Ki!</small></div>').join('');
    app.innerHTML = '<button class="link" id="voltar">← Baú</button><h1>📒 Álbum de Curiosidades</h1><p class="muted">Você tem <b>' + Object.keys(tenho).length + '</b> de ' + todas.length + ' cartas.</p>' +
      '<div class="tabs">' + chips(DISCS.map((d) => [d[0], d[1] + ' ' + d[0]]), F.disc, 'd') + '</div><div class="tabs">' + chips(ANOS.map((a) => [a, a + 'º ano']), F.ano, 'a') + '</div><div class="itens">' + cards + '</div>';
    $('#voltar').onclick = () => bau();
    app.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { S.albF.disc = b.dataset.d; salvar(); album(); }; });
    app.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { S.albF.ano = +b.dataset.a; salvar(); album(); }; });
  }

  function campeonatos() {
    pararRelogio(); sim = null; topo();
    S.filtro = S.filtro || { disc: 'Matemática', ano: 7 };
    const F = S.filtro;
    const chips = (lista, atual, attr) => lista.map((x) => '<button class="tab' + (String(x[0]) === String(atual) ? ' on' : '') + '" data-' + attr + '="' + x[0] + '">' + x[1] + '</button>').join('');
    let h = '<button class="link" id="voltar">← Início</button><h1>Escolha o campeonato</h1>' +
      '<div class="tabs">' + chips(DISCS.map((d) => [d[0], d[1] + ' ' + d[0]]), F.disc, 'd') + '</div>' +
      '<div class="tabs">' + chips(ANOS.map((a) => [a, a + 'º ano']), F.ano, 'a') + '</div>' +
      '<p class="muted">Cada campeonato é um capítulo do livro.</p><div class="grid">';
    const vis = CAPS.map((c, i) => [c, i]).filter((x) => x[0].disciplina === F.disc && x[0].ano === F.ano);
    if (!vis.length) h += '<div class="card">Ainda não há capítulos de <b>' + esc(F.disc) + '</b> do <b>' + F.ano + 'º ano</b>. Quando as páginas do livro chegarem, eles aparecem aqui!</div>';
    vis.forEach((x) => {
      const c = x[0], i = x[1], r = capRec(c.id), pct = r.ans ? Math.round(r.ok / r.ans * 100) : 0, st = estrelas(c);
      h += '<button class="cap" data-i="' + i + '"><span class="emo">' + c.emoji + '</span><span class="meta"><b>' + esc(c.titulo) + '</b>' +
        '<small>' + esc(c.tema) + ' · ' + esc(c.livro) + '</small><div class="mini"><i style="width:' + pct + '%"></i></div></span>' +
        '<span class="stars">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</span></button>';
    });
    app.innerHTML = h + '</div>';
    $('#voltar').onclick = home;
    app.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { F.disc = b.dataset.d; salvar(); campeonatos(); }; });
    app.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { F.ano = +b.dataset.a; salvar(); campeonatos(); }; });
    app.querySelectorAll('.cap').forEach((b) => { b.onclick = () => capitulo(CAPS[+b.dataset.i]); });
  }

  /* ---------- Capítulo: 3 etapas (Teoria → Batalha → Simulado) ---------- */
  function capitulo(c) {
    pararRelogio(); sess = null; topo();
    const r = capRec(c.id), pct = r.ans ? Math.round(r.ok / r.ans * 100) : 0;
    const n = (c.teoria && c.teoria.length) || 1;
    app.innerHTML = '<button class="link" id="voltar">← Capítulos</button><h1>' + c.emoji + ' ' + esc(c.titulo) + '</h1>' +
      '<p class="muted">' + esc(c.disciplina || '') + ' · ' + (c.ano || '') + 'º ano · ' + esc(c.tema) + ' · ' + esc(c.livro) + '</p>' +
      (S.golpe ? '<div class="banner">⚡ Recarga de Ki guardada! Sua próxima batalha começa com o poder especial pronto.</div>' : '') +
      '<div class="etapas">' +
      '<button class="etapa' + (r.teoria ? ' feita' : '') + '" id="e1"><span class="num">1</span><span class="meta"><b>📖 Aprender a teoria</b><small>' + n + ' telas curtas com exemplos passo a passo' + (r.teoria ? ' · ✅ feita' : '') + '</small></span></button>' +
      '<button class="etapa" id="e2"><span class="num">2</span><span class="meta"><b>⚔️ Treinar em batalha</b><small>' + META_MIN + ' min de exercícios gamificados' + (r.ans ? ' · acerto de primeira ' + pct + '%' : '') + '</small></span></button>' +
      '<button class="etapa" id="e3"><span class="num">3</span><span class="meta"><b>📝 Simulado de prova</b><small>' + SIM_N + ' questões, sem jogo e sem dicas, como em sala' + (r.simN ? ' · melhor nota ' + r.simBest + '%' : '') + '</small></span></button>' +
      '</div><p class="muted" style="margin-top:14px">Ordem sugerida: 1 → 2 → 3. Tirou <b>' + SIM_BONUS + '% ou mais</b> no simulado? Ganha uma <b>Recarga de Ki ⚡</b> e <b>💎 Cristais de Ki</b> para a Galeria.</p>';
    $('#voltar').onclick = campeonatos;
    $('#e1').onclick = () => teoria(c, 0);
    $('#e2').onclick = () => iniciar(c);
    $('#e3').onclick = () => simulado(c);
  }

  /* Relógio de estudo para teoria e simulado: conta para a missão de 30 min, pausa se a criança sair ou ficar parada */
  function estudoRelogio(onSec) {
    pararRelogio(); lastAct = Date.now(); let n = 0;
    timer = setInterval(() => {
      if (document.hidden || Date.now() - lastAct > IDLE_S * 1000) return;
      dayRec().sec++; if (++n % 15 === 0) salvar();
      if (onSec) onSec();
    }, 1000);
  }

  function reta(r) {
    const W = 360, x0 = 24, x1 = 336, n = r.ate - r.de, st = (x1 - x0) / n, X = (v) => x0 + (v - r.de) * st;
    let g = '<line x1="10" y1="46" x2="350" y2="46" stroke="#9fb4ff" stroke-width="3"/><polygon points="350,46 342,41 342,51" fill="#9fb4ff"/><polygon points="10,46 18,41 18,51" fill="#9fb4ff"/>';
    for (let v = r.de; v <= r.ate; v++) {
      g += '<line x1="' + X(v) + '" y1="40" x2="' + X(v) + '" y2="52" stroke="' + (v === 0 ? '#ffc83d' : '#9fb4ff') + '" stroke-width="' + (v === 0 ? 4 : 2) + '"/>' +
        '<text x="' + X(v) + '" y="70" text-anchor="middle" font-size="13" fill="' + (v === 0 ? '#ffc83d' : '#f4f7ff') + '">' + (v < 0 ? '−' + Math.abs(v) : v) + '</text>';
    }
    (r.marcar || []).forEach((v) => {
      g += '<circle cx="' + X(v) + '" cy="46" r="8" fill="#ff7a1a" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + X(v) + '" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#ffc83d">' + (v < 0 ? '−' + Math.abs(v) : v) + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' 80" class="reta" role="img" aria-label="Reta numérica de ' + r.de + ' a ' + r.ate + '">' + g + '</svg>';
  }

  function teoria(c, i) {
    i = i || 0;
    const T = c.teoria && c.teoria.length ? c.teoria : [{ titulo: c.titulo, texto: c.resumo || [] }];
    if (i === 0) estudoRelogio();
    topo(); window.scrollTo(0, 0);
    const s = T[i], ultimo = i === T.length - 1;
    const dots = T.map((_, k) => '<span class="' + (k < i ? 'ok' : k === i ? 'now' : '') + '">' + (k < i ? '✓' : k + 1) + '</span>').join('');
    app.innerHTML = '<button class="link" id="voltar">← ' + esc(c.titulo) + '</button><div class="dots">' + dots + '</div>' +
      '<section class="card slide"><h1>' + (s.emoji ? s.emoji + ' ' : '') + esc(s.titulo) + '</h1>' +
      (s.texto || []).map((t) => '<p class="tx">' + rich(t) + '</p>').join('') +
      (s.reta ? reta(s.reta) : '') +
      (s.exemplo ? '<div class="ex"><h3>✏️ Exemplo</h3><p class="exq">' + rich(s.exemplo.enunciado) + '</p><div id="passos"></div><button class="btn alt" id="pp">👀 Mostrar o 1º passo</button></div>' : '') +
      '<div class="row center" style="margin-top:18px">' + (i > 0 ? '<button class="btn alt" id="ant">◀ Voltar</button>' : '') +
      '<button class="btn green" id="nx"' + (s.exemplo ? ' disabled' : '') + '>' + (ultimo ? '🏁 Terminei a teoria' : 'Próximo ▶') + '</button></div></section>';
    $('#voltar').onclick = () => capitulo(c);
    const ant = $('#ant'); if (ant) ant.onclick = () => teoria(c, i - 1);
    $('#nx').onclick = () => (ultimo ? concluirTeoria(c) : teoria(c, i + 1));
    if (s.exemplo) {
      const ps = s.exemplo.passos || []; let k = 0;
      const pp = $('#pp');
      pp.onclick = () => {
        const d = document.createElement('div'); d.className = 'passo pop';
        d.innerHTML = '<b>Passo ' + (k + 1) + '.</b> ' + rich(ps[k]); $('#passos').appendChild(d); k++;
        if (k >= ps.length) { pp.remove(); $('#nx').disabled = false; $('#nx').focus(); }
        else pp.textContent = '👀 Mostrar o ' + (k + 1) + 'º passo';
      };
      if (!ps.length) { pp.remove(); $('#nx').disabled = false; }
    }
  }

  function concluirTeoria(c) {
    pararRelogio();
    const r = capRec(c.id), primeira = !r.teoria, xp = primeira ? 15 : 0, antes = nivelIdx(S.xp), ganhouBau = primeira && ganharBau();
    r.teoria = true; S.xp += xp; salvar(); topo(nivelIdx(S.xp) > antes);
    app.innerHTML = '<section class="card" style="text-align:center"><div class="big-emoji">📖</div><h1>Teoria concluída!</h1>' +
      (xp ? '<p style="font-size:1.2rem">+' + xp + ' XP de bônus por estudar a teoria ⚡</p>' : '<p>Revisão feita. Quem revisa, lembra!</p>') + (ganhouBau ? '<p class="gem">🎁 +1 Baú do Ki por estudar a teoria!</p>' : '') +
      '<p>Agora é hora de praticar. O que prefere?</p><div class="row center">' +
      '<button class="btn big green" id="b1">⚔️ Treinar em batalha</button><button class="btn alt" id="b2">📝 Ir direto ao simulado</button><button class="btn alt" id="b3">← Capítulo</button></div></section>';
    $('#b1').onclick = () => iniciar(c);
    $('#b2').onclick = () => simulado(c);
    $('#b3').onclick = () => capitulo(c);
  }

  /* ---------- Simulado de prova: sem jogo, sem dicas, sem resposta na hora ---------- */
  let sim = null;

  function montarSimulado(c, n) {
    const out = [], vistos = new Set();
    const add = (q) => { if (vistos.has(q.enunciado)) return false; vistos.add(q.enunciado); out.push(Object.assign({}, q)); return true; };
    U.shuffle((c.questoes || []).slice()).slice(0, Math.ceil(n / 2)).forEach(add);
    const gens = c.geradores || [];
    let guard = 0;
    while (out.length < n && gens.length && guard++ < 200) add(gens[guard % gens.length](U));
    U.shuffle((c.questoes || []).slice()).forEach((q) => { if (out.length < n) add(q); });
    return U.shuffle(out);
  }

  function simulado(c) {
    sim = { cap: c, qs: montarSimulado(c, SIM_N), secs: 0 };
    estudoRelogio(() => { sim.secs++; const e = $('#sclock'); if (e) e.textContent = '⏱ ' + mmss(sim.secs); });
    topo(); window.scrollTo(0, 0);
    const L = ['a', 'b', 'c', 'd'];
    const itens = sim.qs.map((q, k) => {
      let resp;
      if (q.tipo === 'multipla') {
        resp = '<div class="popts">' + q.opcoes.map((o, j) => '<label><input type="radio" name="q' + k + '" value="' + j + '"><span><b>' + L[j] + ')</b> ' + rich(o) + '</span></label>').join('') + '</div>';
      } else {
        resp = '<div class="pnum">Resposta: <button type="button" class="pm" data-k="' + k + '" title="Trocar sinal (+/−)">±</button><input type="text" id="n' + k + '" autocomplete="off" inputmode="text" aria-label="Resposta da questão ' + (k + 1) + '"></div>';
      }
      return '<li class="pq"><div class="pen">' + rich(q.enunciado) + '</div>' + resp + '</li>';
    }).join('');
    app.innerHTML = '<button class="link" id="voltar">← Sair do simulado</button>' +
      '<section class="prova"><header><div><h1>📝 Simulado — ' + esc(c.titulo) + '</h1><p>Aluno(a): <b>' + esc(S.hero ? S.hero.nome : '') + '</b></p></div><div class="sclock" id="sclock">⏱ 00:00</div></header>' +
      '<p class="regra">Como na prova: leia com calma, responda tudo e só no fim entregue. Não tem dica nem resposta na hora. Pode usar rascunho!</p>' +
      '<ol class="pl">' + itens + '</ol><div class="row center" style="margin-top:16px"><button class="btn big green" id="entrega">📨 Entregar a prova</button></div></section>';
    $('#voltar').onclick = () => { if (confirm('Sair do simulado? As respostas serão perdidas.')) capitulo(c); };
    app.querySelectorAll('.pm').forEach((b) => { b.onclick = () => { const i = $('#n' + b.dataset.k); const v = i.value.trim(); i.value = v.startsWith('-') || v.startsWith('−') ? v.slice(1) : '-' + v; i.focus(); }; });
    $('#entrega').onclick = entregarSimulado;
  }

  function entregarSimulado() {
    const c = sim.cap, brancos = [];
    const resp = sim.qs.map((q, k) => {
      if (q.tipo === 'multipla') { const el = app.querySelector('input[name="q' + k + '"]:checked'); if (!el) brancos.push(k); return el ? +el.value : null; }
      const v = numero($('#n' + k).value); if (v === null) brancos.push(k); return v;
    });
    if (brancos.length && !confirm('Faltam ' + brancos.length + ' questão(ões) em branco (' + brancos.map((b) => b + 1).join(', ') + '). Entregar assim mesmo?')) return;
    pararRelogio();
    const certas = sim.qs.map((q, k) => resp[k] !== null && (q.tipo === 'multipla' ? resp[k] === q.resposta : Math.abs(resp[k] - q.resposta) < 1e-9));
    const ok = certas.filter(Boolean).length, tot = sim.qs.length, pct = Math.round(ok / tot * 100);
    const r = capRec(c.id), hoje = dia(), primeiroHoje = r.simDia !== hoje, melhorAnt = r.simBest || 0, jaFez = (r.simN || 0) > 0;
    r.simN = (r.simN || 0) + 1; r.simBest = Math.max(r.simBest || 0, pct); r.simUlt = pct; r.simDia = hoje;
    let xp = primeiroHoje ? ok * 3 + (pct >= SIM_BONUS ? 20 : 0) : 0;
    const cristais = primeiroHoje && pct >= SIM_BONUS ? 8 + (pct >= 90 ? 4 : 0) + (pct === 100 ? 4 : 0) : 0;
    S.cristais = (S.cristais || 0) + cristais;
    let baus = 0;
    if (primeiroHoje && pct >= SIM_BONUS && ganharBau()) baus++;
    if (primeiroHoje && pct === 100 && ganharBau()) baus++;
    if (jaFez && pct > melhorAnt && pct >= SIM_BONUS && ganharBau()) baus++;
    const antes = nivelIdx(S.xp); S.xp += xp;
    const recarga = pct >= SIM_BONUS && !S.golpe; if (recarga) S.golpe = true;
    salvar(); topo(nivelIdx(S.xp) > antes);
    const nota = (ok / tot * 10).toFixed(1).replace('.', ',');
    const L = ['a', 'b', 'c', 'd'];
    const gab = sim.qs.map((q, k) => {
      const dado = resp[k] === null ? '<i>em branco</i>' : q.tipo === 'multipla' ? L[resp[k]] + ') ' + rich(q.opcoes[resp[k]]) : U.fmt(resp[k]);
      const cert = q.tipo === 'multipla' ? L[q.resposta] + ') ' + rich(q.opcoes[q.resposta]) : U.fmt(q.resposta);
      return '<li class="gab ' + (certas[k] ? 'c' : 'e') + '"><div>' + (certas[k] ? '✅' : '❌') + ' <b>Questão ' + (k + 1) + '.</b> ' + rich(q.enunciado) + '</div>' +
        (certas[k] ? '' : '<div class="gl">Sua resposta: ' + dado + ' · Correta: <b>' + cert + '</b></div>' + (q.explicacao ? '<div class="gl">' + rich(q.explicacao) + '</div>' : '')) + '</li>';
    }).join('');
    app.innerHTML = '<section class="card" style="text-align:center"><div class="big-emoji">' + (pct >= SIM_BONUS ? '🏆' : '💪') + '</div><h1>Nota: ' + nota + '</h1>' +
      '<p style="font-size:1.2rem"><b>' + ok + ' de ' + tot + '</b> certas (' + pct + '%) · ⏱ ' + Math.max(1, Math.round(sim.secs / 60)) + ' min</p>' +
      (xp ? '<p>+' + xp + ' XP de bônus pelo simulado ⚡</p>' : '<p class="muted">O bônus de XP vale no primeiro simulado do dia de cada capítulo.</p>') +
      (cristais ? '<p class="gem">+' + cristais + ' 💎 Cristais de Ki! Troque na Galeria por skins e poderes.</p>' : pct >= SIM_BONUS ? '<p class="muted">Os 💎 valem no 1º simulado do dia de cada capítulo. Amanhã tem mais!</p>' : '<p class="muted">Tire ' + SIM_BONUS + '% ou mais para ganhar 💎 Cristais de Ki.</p>') +
      (baus ? '<p class="gem">🎁 +' + baus + ' Baú' + (baus > 1 ? 's' : '') + ' do Ki! ' + (pct > melhorAnt && jaFez ? 'Você superou sua melhor nota! 📈' : '') + '</p>' : '') +
      (recarga ? '<div class="banner">⚡ RECARGA DE KI! Sua próxima batalha começa com o poder especial pronto.</div>' :
        pct >= SIM_BONUS ? '<p>Você já tem uma Recarga de Ki guardada. ⚡</p>' : '<p>Com ' + SIM_BONUS + '% ou mais você ganha uma Recarga de Ki. Revise os erros abaixo e tente outro simulado!</p>') +
      '<div class="row center"><button class="btn green" id="r1">⚔️ Batalha</button><button class="btn alt" id="r5">🎁 Galeria</button><button class="btn alt" id="r6">🎁 Baú do Ki' + (S.baus ? ' (' + S.baus + ')' : '') + '</button><button class="btn alt" id="r2">📝 Novo simulado</button><button class="btn alt" id="r3">📖 Rever teoria</button><button class="btn alt" id="r4">← Capítulo</button></div></section>' +
      '<section class="prova"><h2>Gabarito comentado</h2><ol class="pl">' + gab + '</ol></section>';
    window.scrollTo(0, 0);
    $('#r1').onclick = () => iniciar(c); $('#r2').onclick = () => simulado(c); $('#r3').onclick = () => teoria(c, 0); $('#r4').onclick = () => capitulo(c); $('#r5').onclick = () => galeria(); $('#r6').onclick = () => bau();
    sim = null;
  }

  /* ---------- Sessão de treino / batalha ---------- */
  const novoInimigo = (r) => ({ def: P.INIMIGOS[(r - 1) % P.INIMIGOS.length], hp: 100 });

  function iniciar(c) {
    sess = { cap: c, left: META_MIN * 60, paused: false, onBreak: false, timeUp: false, round: 1, rDots: [], rOk: 0, rXp: 0,
      sOk: 0, sAns: 0, sXp: 0, secs: 0, combo: 0, ki: S.golpe ? 100 : 0, aviso: S.golpe ? '⚡ Recarga de Ki! Seu primeiro acerto vira poder especial.' : '', enemy: novoInimigo(1), enemyDown: false, seen: new Set(), q: null, tries: 0,
      locked: false, lastGen: -1, nivel0: nivelIdx(S.xp) };
    S.golpe = false; salvar();
    lastAct = Date.now();
    proxima();
    pararRelogio(); timer = setInterval(tick, 1000);
  }

  function sortear() {
    const c = sess.cap, fixas = c.questoes || [], gens = c.geradores || [];
    const novas = fixas.filter((q) => !sess.seen.has(q.id));
    let q;
    if (novas.length && (!gens.length || Math.random() < 0.4)) {
      q = Object.assign({}, U.pick(novas));
    } else if (gens.length) {
      let gi = U.ri(0, gens.length - 1);
      if (gens.length > 1 && gi === sess.lastGen) gi = (gi + 1) % gens.length;
      sess.lastGen = gi;
      q = gens[gi](U); q.id = 'g' + Math.random().toString(36).slice(2, 9);
    } else { sess.seen.clear(); q = Object.assign({}, U.pick(fixas)); }
    sess.seen.add(q.id);
    return q;
  }

  function proxima() { sess.q = sortear(); sess.tries = 0; sess.locked = false; desenharQuestao(); }

  const rodadaFechada = () => sess.rDots.length >= ROUND || sess.enemyDown;

  function pontinhos() {
    let h = '';
    for (let i = 0; i < ROUND; i++) {
      const d = sess.rDots[i];
      h += '<span class="' + (d === 1 ? 'ok' : d === 0 ? 'bad' : i === sess.rDots.length ? 'now' : '') + '">' + (d === 1 ? '⚽' : d === 0 ? '·' : i + 1) + '</span>';
    }
    return '<div class="dots" aria-label="Progresso da rodada">' + h + '</div>';
  }

  function classeHeroi() {
    return 'hero' + (sess.combo >= 4 ? ' c4' : sess.combo >= 2 ? ' c2' : '') + (sess.ki >= 100 ? ' charged' : '');
  }

  function palco() {
    const t = nivelIdx(S.xp), e = sess.enemy;
    if (window.Fx) window.__kiCheio = sess.ki >= 100;
    return '<section class="stage" id="stage"><div class="sbars">' +
      '<div class="sb"><b>' + esc(S.hero.nome) + '</b><div class="bar ki' + (sess.ki >= 100 ? ' full' : '') + '"><i id="kiFill" style="width:' + sess.ki + '%"></i></div>' +
      '<small id="kiTxt">' + (sess.ki >= 100 ? '⚡ KI CHEIO! Próximo acerto = poder especial!' : 'Ki ' + sess.ki + '%') + '</small></div>' +
      '<div class="sb right"><b>' + esc(e.def.nome) + '</b><div class="bar hp"><i id="hpFill" style="width:' + Math.max(0, e.hp) + '%"></i></div><small>Vida</small></div></div>' +
      '<div class="arena" id="arena"><div class="cam" id="cam">' + P.BG3D + '<svg viewBox="0 0 400 190" class="scene" role="img" aria-label="Batalha entre ' + esc(S.hero.nome) + ' e ' + esc(e.def.nome) + '">' + P.CENA3D +
      '<g transform="translate(305,166)"><g id="enemy" class="enemy"><g class="bob2">' + e.def.draw() + '</g></g></g>' +
      '<g transform="translate(95,166)"><g id="hero" class="' + classeHeroi() + '">' + P.heroG(t, corHeroi(), auraEq()) + '</g></g>' +
      '<g transform="translate(128,124)"><g id="proj" class="proj">' + L.bolaSvg(bolaEq(), P.NIVEIS[t].aura) + '</g></g>' +
      '<g transform="translate(128,124)"><g id="projS" class="proj">' + L.poderSvg(poderEq()) + '</g></g>' +
      '<g transform="translate(296,112)"><g id="boom" class="boom"><circle r="10" fill="#fff6c8"/><circle r="16" fill="none" stroke="#ffd23d" stroke-width="4"/></g></g>' +
      '</svg></div><div id="fxl" class="fxl"></div><div class="speed" id="speed"></div><div class="flash" id="flash"></div><div class="kiai" id="kiai"></div><div class="foco" id="foco"></div></div></section>';
  }

  function desenharQuestao() {
    document.body.classList.remove('sheetOn');
    const q = sess.q;
    let corpo = '';
    if (q.tipo === 'multipla') {
      corpo = '<div class="opts">' + q.opcoes.map((o, i) => '<button class="opt" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + rich(o) + '</span></button>').join('') + '</div>';
    } else {
      corpo = '<div class="numrow"><button class="btn alt" id="pm" title="Trocar sinal (+/−)">±</button><input id="resp" type="text" inputmode="text" autocomplete="off" placeholder="sua resposta" aria-label="Resposta">' +
        '<button class="btn" id="chute">⚔️ Atacar!</button></div>';
    }
    app.innerHTML =
      '<div class="hud"><span class="chip" id="clock">⏱ ' + mmss(sess.left) + '</span>' + pontinhos() +
      '<span><button class="btn alt" id="pausa" style="padding:6px 12px" title="Pausar">⏸</button> <button class="btn alt" id="fim" style="padding:6px 12px" title="Encerrar">🏁</button></span></div>' +
      '<div id="ban">' + (sess.timeUp ? '<div class="banner">⏱ Tempo de hoje completo! Termine esta e feche com chave de ouro.</div>' : (sess.aviso && sess.sAns === 0 ? '<div class="banner">' + sess.aviso + '</div>' : '')) + '</div>' +
      palco() +
      '<section class="card"><p class="pg">Rodada ' + sess.round + (q.pagina ? ' · livro p. ' + esc(q.pagina) : '') + '</p>' +
      '<p class="enun">' + rich(q.enunciado) + '</p>' + corpo + '<div id="fb" aria-live="polite"></div></section>';
    window.scrollTo(0, 0);
    $('#pausa').onclick = () => pausar(false);
    $('#fim').onclick = () => { if (confirm('Encerrar o treino por agora? O progresso fica salvo.')) fim(); };
    if (q.tipo === 'multipla') {
      app.querySelectorAll('.opt').forEach((b) => { b.onclick = () => responder(+b.dataset.i); });
    } else {
      const inp = $('#resp');
      $('#pm').onclick = () => { const v = inp.value.trim(); inp.value = v.startsWith('-') || v.startsWith('−') ? v.slice(1) : '-' + v; inp.focus(); };
      $('#chute').onclick = () => responder(inp.value);
      inp.onkeydown = (e) => {
        if (e.key !== 'Enter') return;
        if (sess.locked) { const p = $('#prox'); if (p) p.click(); } else responder(inp.value);
      };
      inp.focus();
    }
  }

  /* ---------- Efeitos de batalha ---------- */
  function reiniciar(el, cls) { if (!el) return; el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }
  const depois = (fn, ms) => setTimeout(fn, ms);
  function texto(msg, cor, esq) {
    const f = $('#fxl'); if (!f) return;
    const d = document.createElement('div'); d.className = 'dmg'; d.textContent = msg; d.style.color = cor; d.style.left = (esq || 66) + '%';
    f.appendChild(d); setTimeout(() => d.remove(), 1200);
  }
  function atualizarBarras() {
    if (!sess) return;
    const hp = $('#hpFill'); if (hp) hp.style.width = Math.max(0, sess.enemy.hp) + '%';
    const ki = $('#kiFill'); if (ki) { ki.style.width = sess.ki + '%'; ki.parentNode.classList.toggle('full', sess.ki >= 100); }
    const kt = $('#kiTxt'); if (kt) kt.textContent = sess.ki >= 100 ? '⚡ KI CHEIO! Próximo acerto = poder especial!' : 'Ki ' + sess.ki + '%';
    const h = $('#hero'); if (h) h.setAttribute('class', classeHeroi());
    if (window.Fx) window.Fx.carga(sess.ki >= 100);
  }
  function fx(tipo, dano) {
    const h = $('#hero'), e = $('#enemy'); if (!h || !e) return;
    if (tipo === 'miss') {
      reiniciar(e, 'lunge');
      depois(() => { reiniciar(h, 'hurtH'); texto('Defendeu!', '#9ad7ff', 20); if (window.Fx) window.Fx.miss(); }, 260);
      return;
    }
    const especial = tipo === 'special';
    const pancada = () => {
      reiniciar($('#enemy'), 'hurt'); reiniciar($('#boom'), especial ? 'bigboom' : 'boomgo');
      texto('-' + dano + (especial ? ' 💥' : ''), especial ? '#ff8a1a' : '#fff');
      atualizarBarras();
      if (window.Fx && !especial) window.Fx.hit(dano);
      if (sess && sess.enemy.hp <= 0) depois(() => { const x = $('#enemy'); if (x) x.classList.add('dead'); if (window.Fx) window.Fx.ko(); }, 350);
    };
    reiniciar(h, 'atk');
    if (especial && window.Fx && window.Fx.ok() && document.getElementById('arena')) {
      // poder especial em 3 tempos: carga (toque na hora certa = golpe perfeito), raio e explosão
      window.Fx.especial(poderEq().nome, poderEq().glow || '#7fd6ff', pancada, () => {
        if (!sess) return; const b = 5; S.xp += b; sess.sXp += b; sess.rXp += b; salvar(); topo();
        texto('PERFEITO! +' + b + ' XP', '#7dffa8', 50);
      });
      return;
    }
    depois(() => reiniciar($(especial ? '#projS' : '#proj'), tipo === 'whiff' ? 'goPast' : especial ? 'goS' : 'go'), 150);
    depois(() => {
      if (tipo === 'whiff') { reiniciar($('#enemy'), 'dodge'); texto('Esquivou! Tente de novo', '#ffd23d', 50); return; }
      pancada();
    }, especial ? 800 : 560);
  }

  /* ---------- Resposta ---------- */
  function numero(s) {
    s = String(s).trim().replace(/\s/g, '').replace('−', '-').replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null;
  }

  function responder(entrada) {
    if (!sess || sess.locked || sess.paused) return;
    const q = sess.q;
    let certa;
    if (q.tipo === 'multipla') certa = entrada === q.resposta;
    else {
      const v = numero(entrada);
      if (v === null) { $('#fb').innerHTML = '<div class="fb hint">Digite só o número (use o botão ± para o sinal de menos).</div>'; return; }
      certa = Math.abs(v - q.resposta) < 1e-9;
    }
    const fb = $('#fb');
    if (certa) {
      const primeira = sess.tries === 0;
      let xp = primeira ? 10 : 5;
      sess.combo++;
      let bonusCombo = 0; if (sess.combo % 5 === 0) bonusCombo = 5;
      // golpe
      let dano = primeira ? 25 + (sess.combo >= 3 ? 10 : 0) : 12, especial = false;
      if (sess.ki >= 100) { especial = true; dano = 60; sess.ki = 0; } else sess.ki = Math.min(100, sess.ki + (primeira ? 25 : 10));
      sess.enemy.hp = Math.max(0, sess.enemy.hp - dano);
      let vitoria = false;
      if (sess.enemy.hp <= 0 && !sess.enemyDown) { sess.enemyDown = true; vitoria = true; S.vitorias++; }
      const extra = vitoria ? 20 : 0;
      resolver(primeira, xp + bonusCombo + extra);
      bip(especial ? [392, 523, 659, 784, 1047] : [523, 659, 784], 0.11);
      if (q.tipo === 'multipla') marcar(entrada, true);
      fb.innerHTML = '<div class="fb ok pop"><h3>' + (especial ? '💥 ' + poderEq().nome.toUpperCase() + '!' : U.pick(GOL)) + '</h3><p>Dano: <b>' + dano + '</b> · +' + (xp + bonusCombo + extra) + ' XP' +
        (bonusCombo ? ' · combo de 5! 🔥' : '') + (primeira ? '' : ' (2ª tentativa)') + '</p>' +
        (vitoria ? '<p><b>🏆 Você derrotou ' + esc(sess.enemy.def.nome) + '!</b> +20 XP</p>' : '') +
        (q.explicacao ? '<p>' + rich(q.explicacao) + '</p>' : '') + botaoProxima() + '</div>';
      fx(especial ? 'special' : 'hit', dano);
      atualizarBarrasKi();
    } else if (sess.tries === 0) {
      sess.tries = 1; sess.combo = 0; bip([300], 0.15);
      if (q.tipo === 'multipla') marcar(entrada, false);
      fb.innerHTML = '<div class="fb hint pop"><h3>Esquivou! Tente de novo 💪</h3><p>💡 ' + rich(q.dica || 'Releia o enunciado com calma.') + '</p></div>';
      fx('whiff', 0); atualizarBarrasKi();
      if (q.tipo === 'numero') { const i = $('#resp'); i.select(); i.focus(); }
    } else {
      sess.combo = 0; bip([260], 0.2);
      resolver(false, 0);
      const mostra = q.tipo === 'multipla' ? q.opcoes[q.resposta] : U.fmt(q.resposta);
      if (q.tipo === 'multipla') marcar(q.resposta, true);
      fb.innerHTML = '<div class="fb bad pop"><h3>Essa passou, mas você aprende com ela 💜</h3><p>Resposta: <b>' + rich(mostra) + '</b></p>' +
        (q.explicacao ? '<p>' + rich(q.explicacao) + '</p>' : '') + botaoProxima() + '</div>';
      fx('miss', 0); atualizarBarrasKi();
    }
    if (!app.querySelector('.fb.hint')) { document.body.classList.add('sheetOn'); window.scrollTo(0, 0); }
    // O foco só vai para "Próxima" depois de um instante: assim o mesmo Enter que enviou a resposta não aciona o botão.
    const bt = $('#prox'); if (bt) { bt.onclick = avancar; setTimeout(() => { if (bt.isConnected) bt.focus(); }, 450); }
  }
  function atualizarBarrasKi() { const h = $('#hero'); if (h) h.setAttribute('class', classeHeroi()); const ki = $('#kiFill'); if (ki) { ki.style.width = sess.ki + '%'; ki.parentNode.classList.toggle('full', sess.ki >= 100); } const kt = $('#kiTxt'); if (kt) kt.textContent = sess.ki >= 100 ? '⚡ KI CHEIO! Próximo acerto = poder especial!' : 'Ki ' + sess.ki + '%'; if (window.Fx) window.Fx.carga(sess.ki >= 100); }

  function marcar(i, ok) {
    const b = app.querySelector('.opt[data-i="' + i + '"]');
    if (b) b.classList.add(ok ? 'certa' : 'errada');
    if (ok) app.querySelectorAll('.opt').forEach((x) => { x.disabled = true; });
    else if (b) b.disabled = true;
  }

  function botaoProxima() {
    return '<div class="row center" style="margin-top:8px"><button class="btn green" id="prox">' + (rodadaFechada() ? '🏁 Ver o resultado' : 'Próxima ▶') + '</button></div>';
  }

  function resolver(primeiraTentativa, xp) {
    sess.locked = true; sess.sAns++;
    const ok = primeiraTentativa;
    if (ok) { sess.sOk++; sess.rOk++; }
    sess.rDots.push(ok ? 1 : 0);
    const antes = nivelIdx(S.xp);
    S.xp += xp; sess.sXp += xp; sess.rXp += xp;
    const cr = capRec(sess.cap.id); cr.ans++; if (ok) cr.ok++;
    const dr = dayRec(); dr.ans++; if (ok) dr.ok++;
    salvar();
    topo(nivelIdx(S.xp) > antes);
  }

  function avancar() {
    if (rodadaFechada()) { placar(); return; }
    if (sess.timeUp) { fim(); return; }
    proxima();
  }

  /* ---------- Resultado da rodada, pausa e fim ---------- */
  function placar() {
    sess.onBreak = true;
    const cr = capRec(sess.cap.id); cr.rounds++; cr.best = Math.max(cr.best, sess.rOk); salvar();
    const total = sess.rDots.length, campeao = total > 0 && sess.rOk === total && total >= 4;
    const idx = nivelIdx(S.xp), subiu = idx > sess.nivel0;
    sess.nivel0 = idx;
    const forma = NIVEIS[idx];
    app.innerHTML =
      (subiu ? '<section class="card transf"><h1>⚡ TRANSFORMAÇÃO! ⚡</h1><div class="hv">' + P.heroSVG(idx, corHeroi(), 200, 'c4', auraEq()) + '</div><h2>' + esc(forma.emoji + ' ' + forma.nome) + '</h2><p>Seu poder acabou de subir de nível!</p></section>' : '') +
      '<section class="card" style="text-align:center"><div class="big-emoji">' + (sess.enemyDown ? '🏆' : '💪') + '</div>' +
      '<h1>' + (sess.enemyDown ? 'Vitória sobre ' + esc(sess.enemy.def.nome) + '!' : esc(sess.enemy.def.nome) + ' fugiu ferido!') + '</h1>' +
      '<p style="font-size:1.3rem"><b>' + sess.rOk + ' de ' + total + '</b> de primeira · +' + sess.rXp + ' XP</p>' +
      (campeao ? '<p>Rodada perfeita! Poder máximo! ⚡</p>' : '<p>Cada erro é treino de pontaria. Bora pro próximo!</p>') +
      '<p class="muted">Tempo restante hoje: ' + mmss(sess.left) + '</p>' +
      '<div id="pausaBox"><p>🧘 Antes da próxima batalha: beba água e faça 10 polichinelos.</p></div>' +
      '<div class="row center">' +
      (sess.timeUp ? '<button class="btn big green" id="fim2">🏁 Encerrar por hoje</button><button class="btn alt" id="mais">+ mais uma batalha</button>'
        : '<button class="btn big green" id="seg">⚔️ Próxima batalha</button><button class="btn alt" id="br">🧘 Pausa de 1 min</button><button class="btn alt" id="fim2">🏁 Encerrar</button>') +
      '</div></section>';
    topo(subiu);
    const seg = $('#seg'); if (seg) seg.onclick = novaRodada;
    const mais = $('#mais'); if (mais) mais.onclick = () => { sess.timeUp = false; sess.left = ROUND * 60; novaRodada(); };
    $('#fim2').onclick = fim;
    const br = $('#br'); if (br) br.onclick = () => {
      let t = 60; const box = $('#pausaBox'); br.disabled = true;
      const iv = setInterval(() => {
        t--; if (!box || !document.body.contains(box)) { clearInterval(iv); return; }
        box.innerHTML = t > 0 ? '<p class="big-emoji">🧘</p><p style="font-size:1.6rem"><b>' + t + 's</b></p><p>Respire fundo e mexa o corpo.</p>' : '<p>⚡ Pausa completa! Pode seguir.</p>';
        if (t <= 0) clearInterval(iv);
      }, 1000);
    };
  }

  function novaRodada() {
    sess.onBreak = false; sess.round++; sess.rDots = []; sess.rOk = 0; sess.rXp = 0;
    sess.enemy = novoInimigo(sess.round); sess.enemyDown = false;
    lastAct = Date.now(); proxima();
  }

  function fim() {
    pararRelogio();
    const s = sess; sess = null; salvar();
    topo();
    const min = s ? Math.round(s.secs / 60) : 0;
    const pct = s && s.sAns ? Math.round(s.sOk / s.sAns * 100) : 0;
    app.innerHTML =
      '<section class="card" style="text-align:center"><div class="hv">' + P.heroSVG(nivelIdx(S.xp), corHeroi(), 150, 'c2', auraEq()) + '</div><h1>Treino concluído!</h1>' +
      (s ? '<p style="font-size:1.2rem">⏱ ' + min + ' min · ⚽ ' + s.sOk + '/' + s.sAns + ' de primeira (' + pct + '%) · ⚡ +' + s.sXp + ' XP</p>' : '') +
      '<p>Amanhã tem mais. Cérebro treinado todo dia fica mais forte. 💪</p><button class="btn big" id="h">Voltar ao início</button></section>';
    $('#h').onclick = home;
  }

  /* ---------- Relógio, pausa e inatividade ---------- */
  function tick() {
    if (!sess || sess.paused || sess.onBreak) return;
    if (Date.now() - lastAct > IDLE_S * 1000) { pausar(true); return; }
    sess.left = Math.max(0, sess.left - 1); sess.secs++; dayRec().sec++;
    if (sess.secs % 15 === 0) salvar();
    const c = $('#clock'); if (c) c.textContent = '⏱ ' + mmss(sess.left);
    if (sess.left === 0 && !sess.timeUp) {
      sess.timeUp = true;
      const b = $('#ban'); if (b) b.innerHTML = '<div class="banner">⏱ Tempo de hoje completo! Termine esta e feche com chave de ouro.</div>';
    }
  }

  function pausar(auto) {
    if (!sess || sess.paused) return;
    sess.paused = true; salvar();
    const o = document.createElement('div'); o.className = 'overlay'; o.id = 'ov';
    o.innerHTML = '<div class="box"><div class="big-emoji">⏸</div><h1>' + (auto ? 'Você ainda está aí?' : 'Pausado') + '</h1><p>' +
      (auto ? 'O relógio parou porque ficou um tempo sem mexer.' : 'O relógio está parado.') + '</p><button class="btn big" id="cont">▶ Continuar</button></div>';
    document.body.appendChild(o);
    $('#cont').onclick = () => { o.remove(); sess.paused = false; lastAct = Date.now(); const i = $('#resp'); if (i) i.focus(); };
    $('#cont').focus();
  }

  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.hidden && sess && !sess.onBreak) pausar(false); });
  document.addEventListener('keydown', (e) => {
    if (!sess || sess.paused) return;
    if (e.target && e.target.tagName === 'INPUT') return;
    if (sess.q && sess.q.tipo === 'multipla' && !sess.locked && /^[1-4]$/.test(e.key)) {
      const b = app.querySelector('.opt[data-i="' + (+e.key - 1) + '"]'); if (b && !b.disabled) b.click();
    } else if (e.key === 'Enter' && sess.locked) { const p = $('#prox'); if (p) p.click(); }
  });

  /* ---------- Área dos pais ---------- */

  /* ---------- Perfis e senha dos pais ---------- */
  function trocarPerfil(id) {
    if (INDEX.ids.indexOf(id) < 0) return;
    pararRelogio(); INDEX.atual = id; salvarIdx(); KEY = chaveDe(id); S = carregar(); aplicarCalmo(); home();
  }
  function novoPerfil() {
    pararRelogio();
    const id = 'p' + Date.now().toString(36);
    INDEX.ids.push(id); INDEX.atual = id; salvarIdx(); KEY = chaveDe(id); S = padrao(); salvar(); aplicarCalmo(); home();
  }
  function apagarPerfil(id) {
    if (INDEX.ids.length < 2) return;
    if (!confirm('Apagar o perfil de ' + nomeDoPerfil(id) + ' e todo o progresso dele? Não dá para desfazer.')) return;
    try { localStorage.removeItem(chaveDe(id)); } catch (e) { /* ignora */ }
    INDEX.ids = INDEX.ids.filter((x) => x !== id);
    if (INDEX.atual === id) { INDEX.atual = INDEX.ids[0]; KEY = chaveDe(INDEX.atual); S = carregar(); aplicarCalmo(); }
    salvarIdx(); paiVer = null; paisConteudo();
  }
  const pinValido = (v) => /^\d{4,6}$/.test(v);
  function definirPin(volta) {
    topo();
    app.innerHTML = '<button class="link" id="voltar">← Cancelar</button><section class="card" style="text-align:center"><div class="big-emoji">🔑</div><h1>Senha dos pais</h1>' +
      '<p class="muted">Escolha uma senha de 4 a 6 números. Ela protege a Área dos pais e a criação de perfis. Anote em lugar seguro.</p>' +
      '<p><input id="p1" class="txt" type="password" inputmode="numeric" maxlength="6" placeholder="Nova senha" aria-label="Nova senha"></p>' +
      '<p><input id="p2" class="txt" type="password" inputmode="numeric" maxlength="6" placeholder="Repita a senha" aria-label="Repita a senha"></p>' +
      '<p id="pmsg" class="muted"></p><button class="btn big green" id="psalva">Salvar senha</button></section>';
    $('#voltar').onclick = () => (INDEX.pin ? paisConteudo() : home());
    const ok = () => {
      const a = $('#p1').value.trim(), b = $('#p2').value.trim();
      if (!pinValido(a)) { $('#pmsg').textContent = 'Use de 4 a 6 números.'; return; }
      if (a !== b) { $('#pmsg').textContent = 'As duas senhas não são iguais.'; return; }
      INDEX.pin = hashPin(a); salvarIdx(); pinLiberado = true; volta();
    };
    $('#psalva').onclick = ok; $('#p2').onkeydown = (e) => { if (e.key === 'Enter') ok(); };
    $('#p1').focus();
  }
  let pinLiberado = false;
  function pedirPin(depois) {
    if (pinLiberado) { depois(); return; }
    if (!INDEX.pin) { definirPin(depois); return; }
    topo();
    app.innerHTML = '<button class="link" id="voltar">← Início</button><section class="card" style="text-align:center"><div class="big-emoji">🔒</div><h1>Área dos pais</h1>' +
      '<p class="muted">Digite a senha dos pais.</p><p><input id="pin" class="txt" type="password" inputmode="numeric" maxlength="6" placeholder="Senha" aria-label="Senha dos pais"></p>' +
      '<p id="pmsg" class="muted"></p><button class="btn big green" id="pok">Entrar</button>' +
      '<p class="muted" style="margin-top:14px">Esqueceu? Apague o item <b>arena-ki-perfis</b> nos dados do site (o progresso das crianças continua no aparelho).</p></section>';
    $('#voltar').onclick = home;
    const ok = () => {
      if (hashPin($('#pin').value.trim()) === INDEX.pin) { pinLiberado = true; depois(); }
      else { $('#pmsg').textContent = 'Senha incorreta. Tente de novo.'; $('#pin').value = ''; }
    };
    $('#pok').onclick = ok; $('#pin').onkeydown = (e) => { if (e.key === 'Enter') ok(); };
    $('#pin').focus();
  }
  const pais = () => pedirPin(() => paisConteudo(INDEX.atual));

  /* ---------- Área dos pais: gestão por criança (dashboard e indicadores) ---------- */
  function estadoDe(id) {
    if (id === INDEX.atual) return S;
    try { const o = JSON.parse(localStorage.getItem(chaveDe(id))); if (o) return Object.assign(padrao(), o); } catch (e) { /* vazio */ }
    return padrao();
  }
  function gravarEstado(id, st) {
    if (id === INDEX.atual) { S = st; salvar(); return; }
    try { localStorage.setItem(chaveDe(id), JSON.stringify(st)); } catch (e) { /* ignora */ }
  }
  let paiVer = null, paiTodos = false;

  function paisConteudo(idVer) {
    topo();
    if (idVer) paiVer = idVer;
    if (!paiVer || INDEX.ids.indexOf(paiVer) < 0) paiVer = INDEX.atual;
    const id = paiVer, st = estadoDe(id), nome = (st.hero && st.hero.nome) || 'Novo guerreiro';
    const ano = (st.filtro && st.filtro.ano) || 7;
    const rec = (c) => (st.caps && st.caps[c.id]) || {};
    const pct = (ok, n) => (n ? Math.round(ok / n * 100) : null);
    const fp = (v) => (v === null ? '—' : v + '%');

    // série de 14 dias
    const d0 = new Date(); d0.setDate(d0.getDate() - 13);
    const dias = [];
    for (let i = 0; i < 14; i++) { const r = st.daily[dia(d0)] || { sec: 0, ok: 0, ans: 0 }; dias.push({ lab: d0.toLocaleDateString('pt-BR', { day: '2-digit' }), sec: r.sec, ok: r.ok, ans: r.ans }); d0.setDate(d0.getDate() + 1); }
    const ult7 = dias.slice(7), sec7 = ult7.reduce((t, x) => t + x.sec, 0), sec14 = dias.reduce((t, x) => t + x.sec, 0);
    const meta7 = ult7.filter((x) => x.sec >= META_MIN * 60).length, estudo7 = ult7.filter((x) => x.sec >= 600).length;
    const ok7 = ult7.reduce((t, x) => t + x.ok, 0), ans7 = ult7.reduce((t, x) => t + x.ans, 0);
    const hojeRec = st.daily[dia()] || { sec: 0 };
    let semEstudo = 0; { const d = new Date(); for (let i = 0; i < 60; i++) { const r = st.daily[dia(d)]; if (r && r.sec > 0) break; semEstudo++; d.setDate(d.getDate() - 1); } }
    const maxSec = Math.max(META_MIN * 60, ...dias.map((x) => x.sec));
    const barras = dias.map((x) => '<div><i class="' + (x.sec >= META_MIN * 60 ? 'meta' : '') + '" style="height:' + Math.round(x.sec / maxSec * 90) + 'px" title="' + Math.round(x.sec / 60) + ' min"></i>' + x.lab + '<br>' + Math.round(x.sec / 60) + '′</div>').join('');

    // capítulos
    const todos = CAPS.filter((c) => paiTodos || c.ano === ano);
    const info = todos.map((c) => {
      const r = rec(c), ans = r.ans || 0, p1 = pct(r.ok || 0, ans), sb = r.simN ? r.simBest : null;
      let status = 'Em andamento', cls = 'warn';
      if (!r.teoria && !ans && !r.simN) { status = 'Não iniciado'; cls = 'mut'; }
      else if ((ans >= 5 && p1 < 75) || (r.simN && sb < SIM_BONUS)) { status = 'Atenção'; cls = 'bad'; }
      else if (r.teoria && ans >= 10 && p1 >= 85 && sb !== null && sb >= SIM_BONUS) { status = 'Dominado'; cls = 'ok'; }
      return { c, r, ans, p1, sb, status, cls };
    });
    const doAno = info.filter((x) => x.c.ano === ano);
    const teoriaOk = doAno.filter((x) => x.r.teoria).length, dominados = doAno.filter((x) => x.status === 'Dominado').length;
    const ansT = doAno.reduce((t, x) => t + x.ans, 0), okT = doAno.reduce((t, x) => t + (x.r.ok || 0), 0);
    const sims = doAno.filter((x) => x.r.simN), notaMedia = sims.length ? Math.round(sims.reduce((t, x) => t + (x.r.simUlt || 0), 0) / sims.length) / 10 : null;
    const simTot = doAno.reduce((t, x) => t + (x.r.simN || 0), 0);
    const i = nivelIdx(st.xp);

    const kpi = (ico, val, rot, sub, cls) => '<div class="kpi ' + (cls || '') + '"><span>' + ico + '</span><b>' + val + '</b><em>' + rot + '</em>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>';
    const kpis =
      kpi('⏱', Math.round(hojeRec.sec / 60) + ' min', 'Hoje', 'meta ' + META_MIN + ' min', hojeRec.sec >= META_MIN * 60 ? 'ok' : '') +
      kpi('📅', Math.round(sec7 / 60 / 7) + ' min', 'Média/dia (7 dias)', Math.round(sec7 / 60) + ' min no total') +
      kpi('✅', meta7 + '/7', 'Dias com meta cumprida', estudo7 + ' dias com 10+ min', meta7 >= 4 ? 'ok' : meta7 >= 2 ? '' : 'bad') +
      kpi('🔥', diasSeguidos(st), 'Sequência (dias)', semEstudo >= 60 ? 'ainda sem registro' : semEstudo > 0 ? 'sem estudar há ' + semEstudo + ' dia(s)' : 'estudou hoje', semEstudo >= 3 ? 'bad' : '') +
      kpi('🎯', fp(pct(okT, ansT)), 'Acerto de 1ª tentativa', ans7 ? fp(pct(ok7, ans7)) + ' nos últimos 7 dias' : ansT + ' questões', pct(okT, ansT) !== null && pct(okT, ansT) < 75 ? 'bad' : pct(okT, ansT) >= 85 ? 'ok' : '') +
      kpi('📝', notaMedia === null ? '—' : String(notaMedia).replace('.', ','), 'Nota média simulados', simTot + ' simulado(s)', notaMedia !== null && notaMedia < 7 ? 'bad' : notaMedia >= 8.5 ? 'ok' : '') +
      kpi('📖', teoriaOk + '/' + doAno.length, 'Teorias concluídas', 'capítulos do ' + ano + 'º ano') +
      kpi('🏁', dominados + '/' + doAno.length, 'Capítulos dominados', 'acerto 85%+ e simulado 70%+', dominados === doAno.length && doAno.length ? 'ok' : '');

    // por disciplina
    const porDisc = DISCS.map((d) => {
      const xs = doAno.filter((x) => x.c.disciplina === d[0]);
      if (!xs.length) return '<tr><td>' + d[1] + ' ' + d[0] + '</td><td colspan="4" class="muted">sem capítulos</td></tr>';
      const a = xs.reduce((t, x) => t + x.ans, 0), o = xs.reduce((t, x) => t + (x.r.ok || 0), 0), sm = xs.filter((x) => x.sb !== null);
      return '<tr><td>' + d[1] + ' ' + d[0] + '</td><td>' + xs.filter((x) => x.r.teoria).length + '/' + xs.length + '</td><td>' + fp(pct(o, a)) + '</td><td>' + (sm.length ? Math.round(sm.reduce((t, x) => t + x.sb, 0) / sm.length) + '%' : '—') + '</td><td>' + xs.filter((x) => x.status === 'Dominado').length + '/' + xs.length + '</td></tr>';
    }).join('');

    // pontos de atenção e sugestões
    const av = [];
    if (semEstudo >= 60) av.push(['mut', '🌱 ' + esc(nome) + ' ainda não começou a estudar por aqui.']);
    else if (semEstudo >= 3) av.push(['bad', '⚠️ ' + esc(nome) + ' está há ' + semEstudo + ' dias sem estudar.']);
    if (hojeRec.sec < META_MIN * 60 && semEstudo === 0) av.push(['mut', '⏱ Hoje: ' + Math.round(hojeRec.sec / 60) + ' de ' + META_MIN + ' min.']);
    doAno.filter((x) => x.status === 'Atenção').forEach((x) => av.push(['bad', '📉 ' + esc(x.c.titulo) + ': ' + (x.ans >= 5 && x.p1 < 75 ? 'acerto de 1ª ' + x.p1 + '%' : 'simulado ' + x.sb + '%') + '. Rever a teoria e repetir.']));
    const nao = doAno.filter((x) => x.status === 'Não iniciado');
    if (nao.length) av.push(['mut', '➡️ Próxima lição sugerida: <b>' + esc(nao[0].c.titulo) + '</b> (' + esc(nao[0].c.disciplina) + ')' + (nao.length > 1 ? ' · ainda faltam ' + nao.length + ' não iniciadas' : '') + '.']);
    if (doAno.length && dominados === doAno.length) av.push(['ok', '🏆 Todos os capítulos do ano estão dominados!']);
    if (!av.length) av.push(['ok', '👍 Sem alertas no momento.']);

    const linhas = info.map((x) => '<tr><td>' + x.c.emoji + ' ' + esc(x.c.titulo) + ' <small class="muted">' + esc(x.c.disciplina.slice(0, 4)) + '. ' + x.c.ano + 'º</small></td><td>' + (x.r.teoria ? '✔' : '—') + '</td><td>' + x.ans + '</td><td>' + fp(x.p1) + '</td><td>' + (x.sb === null ? '—' : x.sb + '% <small class="muted">(' + x.r.simN + 'x)</small>') + '</td><td><span class="bd ' + x.cls + '">' + x.status + '</span></td></tr>').join('');

    const chips = INDEX.ids.map((pid) => '<button class="tab' + (pid === id ? ' on' : '') + '" data-ver="' + pid + '">👤 ' + esc(nomeDoPerfil(pid)) + '</button>').join('');
    app.innerHTML =
      '<button class="link" id="voltar">← Início</button><h1>Área dos pais</h1>' +
      '<div class="tabs">' + chips + '</div>' +
      '<section class="card"><div class="row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0">' + esc(nome) + '</h2>' +
      '<p class="muted" style="margin:2px 0 0">' + esc(NIVEIS[i].nome) + ' · ' + st.xp + ' XP · 💎 ' + (st.cristais || 0) + ' · 🎁 ' + (st.baus || 0) + ' · 📒 ' + Object.keys(st.cartas || {}).length + '/' + (window.Cartas || []).length + ' cartas</p></div>' +
      '<div class="row"><label class="muted">Ano escolar: <select id="anoesc" aria-label="Ano escolar">' + ANOS.map((a) => '<option value="' + a + '"' + (a === ano ? ' selected' : '') + '>' + a + 'º ano</option>').join('') + '</select></label>' +
      (id !== INDEX.atual ? '<button class="btn alt" id="abrirp">Abrir este perfil</button>' : '') + '</div></div></section>' +
      '<section class="card"><h2>Indicadores (KPIs) · ' + ano + 'º ano</h2><div class="kpis">' + kpis + '</div></section>' +
      '<section class="card"><h2>Pontos de atenção e próximos passos</h2><ul class="alertas">' + av.map((a) => '<li class="' + a[0] + '">' + a[1] + '</li>').join('') + '</ul></section>' +
      '<section class="card"><h2>Tempo de estudo · últimos 14 dias (min)</h2><div class="bars">' + barras + '</div><p class="muted">Barras douradas = meta de ' + META_MIN + ' min cumprida · total em 14 dias: ' + Math.round(sec14 / 60) + ' min. Um dia vale para a sequência 🔥 com 10 min ou mais.</p></section>' +
      '<section class="card"><h2>Desempenho por disciplina</h2><table><tr><th>Disciplina</th><th>Teorias</th><th>Acerto 1ª</th><th>Simulado (média)</th><th>Dominados</th></tr>' + porDisc + '</table></section>' +
      '<section class="card"><h2>Por capítulo</h2><label class="muted"><input type="checkbox" id="todosanos"' + (paiTodos ? ' checked' : '') + '> mostrar também outros anos</label>' +
      '<div class="tw"><table><tr><th>Capítulo</th><th>Teoria</th><th>Questões</th><th>Acerto 1ª</th><th>Simulado (melhor)</th><th>Situação</th></tr>' + (linhas || '<tr><td colspan="6" class="muted">Sem capítulos para este ano.</td></tr>') + '</table></div>' +
      '<p class="muted">Dominado: teoria feita, 10+ questões com acerto de 1ª ≥ 85% e simulado ≥ ' + SIM_BONUS + '%. Atenção: acerto de 1ª abaixo de 75% (5+ questões) ou simulado abaixo de ' + SIM_BONUS + '%.</p></section>' +
      '<section class="card"><h2>Perfis e senha</h2><div class="row">' + INDEX.ids.map((pid) => '<span class="pf">' + (pid === INDEX.atual ? '✅ ' : '') + esc(nomeDoPerfil(pid)) + (INDEX.ids.length > 1 ? ' <button class="link" data-del="' + pid + '" title="Apagar este perfil">🗑</button>' : '') + '</span>').join('') + '</div>' +
      '<div class="row"><button class="btn alt" id="novop">＋ Novo perfil</button><button class="btn alt" id="mudapin">🔑 Trocar senha</button></div></section>' +
      '<section class="card"><h2>Dados de ' + esc(nome) + '</h2><p class="muted">O progresso fica só neste aparelho e navegador (nada é enviado para a internet). Para levar para outro aparelho:</p>' +
      '<div class="row"><button class="btn alt" id="exp">Gerar código</button><button class="btn alt" id="imp">Importar código</button><button class="btn alt" id="zero">Zerar este perfil</button></div>' +
      '<textarea id="cod" placeholder="O código aparece aqui. Para importar, cole e toque em Importar código."></textarea></section>';
    $('#voltar').onclick = home;
    app.querySelectorAll('[data-ver]').forEach((b) => { b.onclick = () => paisConteudo(b.dataset.ver); });
    $('#anoesc').onchange = (e) => { const t = estadoDe(id); t.filtro = Object.assign({ disc: 'Matemática' }, t.filtro, { ano: +e.target.value }); gravarEstado(id, t); paisConteudo(); };
    $('#todosanos').onchange = (e) => { paiTodos = e.target.checked; paisConteudo(); };
    if ($('#abrirp')) $('#abrirp').onclick = () => trocarPerfil(id);
    $('#novop').onclick = novoPerfil;
    $('#mudapin').onclick = () => definirPin(() => paisConteudo());
    app.querySelectorAll('[data-del]').forEach((b) => { b.onclick = () => apagarPerfil(b.dataset.del); });
    $('#exp').onclick = () => { $('#cod').value = JSON.stringify(estadoDe(id)); };
    $('#imp').onclick = () => {
      try { const o = JSON.parse($('#cod').value); if (typeof o.xp !== 'number') throw 0; gravarEstado(id, Object.assign(padrao(), o)); aplicarCalmo(); paisConteudo(); alert('Progresso importado!'); }
      catch (e) { alert('Código inválido.'); }
    };
    $('#zero').onclick = () => { if (confirm('Apagar todo o progresso de ' + nome + '?')) { gravarEstado(id, padrao()); aplicarCalmo(); paisConteudo(); } };
  }

  aplicarCalmo();
  home();
})();
