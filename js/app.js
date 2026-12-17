(function () {
  'use strict';
  const U = window.ArenaUtil, P = window.Personagens;
  const CAPS = window.CAPITULOS || [];
  const NIVEIS = P.NIVEIS, nivelIdx = P.nivelIdx;
  const KEY = 'arena-ki-v1';
  const META_MIN = 30, ROUND = 5, IDLE_S = 120;
  const GOL = ['GOOOL! ⚽', 'Golaço! 🎯', 'Na rede! 🥅', 'Que chute! 🔥', 'Poder subindo! ⚡'];

  const $ = (s, r) => (r || document).querySelector(s);
  const app = $('#app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const dia = (d) => (d || new Date()).toLocaleDateString('sv-SE');
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  /* ---------- Estado salvo no aparelho ---------- */
  function padrao() { return { xp: 0, hero: null, vitorias: 0, daily: {}, caps: {}, settings: { sound: false, calm: false } }; }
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

  function diasSeguidos() {
    let n = 0; const d = new Date();
    for (let i = 0; i < 400; i++) {
      const r = S.daily[dia(d)];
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
    const i = nivelIdx(S.xp), n = NIVEIS[i], prox = NIVEIS[i + 1];
    const pct = prox ? Math.round(((S.xp - n.xp) / (prox.xp - n.xp)) * 100) : 100;
    const avatar = S.hero ? '<span class="emo mini">' + P.heroSVG(i, corHeroi(), 40, '') + '</span>' : '<span class="emo">' + n.emoji + '</span>';
    $('#topbar').innerHTML =
      '<div class="lvl' + (flash ? ' levelup' : '') + '">' + avatar + '<div class="txt"><b>' + esc(n.nome) + ' · ' + S.xp + ' XP</b>' +
      '<div class="xpbar" title="Progresso para a próxima forma"><i style="width:' + pct + '%"></i></div></div></div>' +
      '<span class="pill" title="Dias seguidos com 10+ minutos">🔥 ' + diasSeguidos() + ' dia(s)</span>';
  }

  /* ---------- Telas ---------- */
  let sess = null, timer = null, lastAct = Date.now();
  function pararRelogio() { if (timer) { clearInterval(timer); timer = null; } }

  function criarHeroi() {
    topo();
    let cor = 'azul';
    app.innerHTML =
      '<section class="card" style="text-align:center"><h1>Crie seu guerreiro!</h1><p class="muted">Ele vai lutar com a matemática e ganhar formas cada vez mais poderosas.</p>' +
      '<div class="prev" id="prev"></div>' +
      '<p><input id="nome" class="txt" maxlength="14" placeholder="Nome do guerreiro" aria-label="Nome do guerreiro"></p>' +
      '<p class="muted">Cor da camisa:</p><div class="row center" id="sws">' +
      Object.keys(P.CORES).map((c) => '<button class="sw" data-c="' + c + '" style="background:' + P.CORES[c] + '" aria-label="' + c + '"></button>').join('') +
      '</div><p><button class="btn big green" id="ok">⚡ Começar aventura</button></p></section>';
    const prev = () => { $('#prev').innerHTML = P.heroSVG(1, cor, 170, 'c2'); app.querySelectorAll('.sw').forEach((b) => b.classList.toggle('on', b.dataset.c === cor)); };
    app.querySelectorAll('.sw').forEach((b) => { b.onclick = () => { cor = b.dataset.c; prev(); }; });
    prev();
    $('#ok').onclick = () => {
      S.hero = { nome: ($('#nome').value.trim() || 'Guerreiro').slice(0, 14), cor: cor };
      salvar(); home();
    };
  }

  function home() {
    pararRelogio(); sess = null;
    if (!S.hero) { criarHeroi(); return; }
    const r = dayRec(), min = Math.floor(r.sec / 60), pct = Math.min(100, Math.round(r.sec / (META_MIN * 60) * 100));
    const i = nivelIdx(S.xp), n = NIVEIS[i], prox = NIVEIS[i + 1];
    topo();
    app.innerHTML =
      '<section class="card homehero"><div class="hv">' + P.heroSVG(i, corHeroi(), 170, 'c2') + '</div>' +
      '<div><h1>' + esc(S.hero.nome) + '</h1><p><b>' + esc(n.nome) + '</b> · ' + S.xp + ' XP · 🏆 ' + S.vitorias + ' vitórias</p>' +
      (prox ? '<p class="muted">Faltam <b>' + (prox.xp - S.xp) + ' XP</b> para a forma <b>' + esc(prox.nome) + '</b>!</p>' : '<p>Forma máxima alcançada! 🏆</p>') +
      '<button class="btn big" id="go">⚔️ Entrar em batalha</button> <button class="btn alt" id="formas">🌟 Formas</button></div></section>' +
      '<section class="card hero"><div class="ring' + (pct >= 100 ? ' full' : '') + '" style="--p:' + pct + '"><div><b>' + min + '</b><small>de ' + META_MIN + ' min</small></div></div>' +
      '<div><h2>Missão de hoje</h2><p>' + (pct >= 100 ? 'Missão cumprida! 🏆 Você já pode descansar, ou lutar mais uma rodada.' : 'Treine até ' + META_MIN + ' minutos para carregar seu poder.') + '</p></div></section>' +
      '<p class="foot"><button class="link" id="pais">Área dos pais</button> · ' +
      '<button class="link" id="som">Som: ' + (S.settings.sound ? 'ligado' : 'desligado') + '</button> · ' +
      '<button class="link" id="calmo">Modo calmo: ' + (S.settings.calm ? 'ligado' : 'desligado') + '</button></p>';
    $('#go').onclick = campeonatos;
    $('#formas').onclick = formas;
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
      h += '<div class="form' + (livre ? '' : ' locked') + (i === atual ? ' now' : '') + '">' + P.heroSVG(i, corHeroi(), 120, 'c2') +
        '<b>' + (livre ? esc(n.nome) : '???') + '</b><small>' + (livre ? (i === atual ? 'forma atual' : 'liberada') : n.xp + ' XP') + '</small></div>';
    });
    app.innerHTML = h + '</div>';
    $('#voltar').onclick = home;
  }

  function campeonatos() {
    topo();
    let h = '<button class="link" id="voltar">← Início</button><h1>Escolha o campeonato</h1><p class="muted">Cada campeonato é um capítulo do livro.</p><div class="grid">';
    if (!CAPS.length) h += '<div class="card">Nenhum capítulo cadastrado ainda.</div>';
    CAPS.forEach((c, i) => {
      const r = capRec(c.id), pct = r.ans ? Math.round(r.ok / r.ans * 100) : 0, st = estrelas(c);
      h += '<button class="cap" data-i="' + i + '"><span class="emo">' + c.emoji + '</span><span class="meta"><b>' + esc(c.titulo) + '</b>' +
        '<small>' + esc(c.tema) + ' · ' + esc(c.livro) + '</small><div class="mini"><i style="width:' + pct + '%"></i></div></span>' +
        '<span class="stars">' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</span></button>';
    });
    app.innerHTML = h + '</div>';
    $('#voltar').onclick = home;
    app.querySelectorAll('.cap').forEach((b) => { b.onclick = () => revisao(CAPS[+b.dataset.i]); });
  }

  function revisao(c) {
    topo();
    app.innerHTML = '<button class="link" id="voltar">← Campeonatos</button><h1>' + c.emoji + ' ' + esc(c.titulo) + '</h1>' +
      '<p class="muted">Aquecimento de 30 segundos. Leia e entre em batalha!</p>' +
      (c.resumo || []).map((t) => '<div class="rev">' + rich(t) + '</div>').join('') +
      '<div class="row center" style="margin-top:18px"><button class="btn big green" id="ini">⚔️ Começar treino de ' + META_MIN + ' min</button></div>';
    $('#voltar').onclick = campeonatos;
    $('#ini').onclick = () => iniciar(c);
  }

  /* ---------- Sessão de treino / batalha ---------- */
  const novoInimigo = (r) => ({ def: P.INIMIGOS[(r - 1) % P.INIMIGOS.length], hp: 100 });

  function iniciar(c) {
    sess = { cap: c, left: META_MIN * 60, paused: false, onBreak: false, timeUp: false, round: 1, rDots: [], rOk: 0, rXp: 0,
      sOk: 0, sAns: 0, sXp: 0, secs: 0, combo: 0, ki: 0, enemy: novoInimigo(1), enemyDown: false, seen: new Set(), q: null, tries: 0,
      locked: false, lastGen: -1, nivel0: nivelIdx(S.xp) };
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
    return '<section class="stage" id="stage"><div class="sbars">' +
      '<div class="sb"><b>' + esc(S.hero.nome) + '</b><div class="bar ki' + (sess.ki >= 100 ? ' full' : '') + '"><i id="kiFill" style="width:' + sess.ki + '%"></i></div>' +
      '<small id="kiTxt">' + (sess.ki >= 100 ? '⚡ KI CHEIO! Próximo acerto = Chute Meteoro!' : 'Ki ' + sess.ki + '%') + '</small></div>' +
      '<div class="sb right"><b>' + esc(e.def.nome) + '</b><div class="bar hp"><i id="hpFill" style="width:' + Math.max(0, e.hp) + '%"></i></div><small>Vida</small></div></div>' +
      '<svg viewBox="0 0 400 190" class="scene" role="img" aria-label="Batalha entre ' + esc(S.hero.nome) + ' e ' + esc(e.def.nome) + '">' + P.CENA +
      '<g transform="translate(305,166)"><g id="enemy" class="enemy"><g class="bob2">' + e.def.draw() + '</g></g></g>' +
      '<g transform="translate(95,166)"><g id="hero" class="' + classeHeroi() + '">' + P.heroG(t, corHeroi()) + '</g></g>' +
      '<g transform="translate(128,124)"><g id="proj" class="proj"><circle r="18" fill="' + P.NIVEIS[t].aura + '" opacity=".45" class="pglow"/><circle r="9" fill="#fff"/></g></g>' +
      '<g transform="translate(128,124)"><g id="projS" class="proj"><g class="spin">' +
      '<circle r="20" fill="#ff8a1a" opacity=".5" class="pglow"/><path d="M-30,0 Q-60,-8 -90,0 Q-60,8 -30,0Z" fill="#ffb347" opacity=".8"/>' +
      '<circle r="13" fill="#fff" stroke="#222" stroke-width="2"/><polygon points="0,-6 6,-2 4,5 -4,5 -6,-2" fill="#222"/>' +
      '<path d="M0,-6 V-13 M6,-2 L12,-5 M4,5 L8,11 M-4,5 L-8,11 M-6,-2 L-12,-5" stroke="#222" stroke-width="1.5"/></g></g></g>' +
      '<g transform="translate(296,112)"><g id="boom" class="boom"><circle r="10" fill="#fff6c8"/><circle r="16" fill="none" stroke="#ffd23d" stroke-width="4"/></g></g>' +
      '</svg><div id="fxl" class="fxl"></div></section>';
  }

  function desenharQuestao() {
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
      '<div id="ban">' + (sess.timeUp ? '<div class="banner">⏱ Tempo de hoje completo! Termine esta e feche com chave de ouro.</div>' : '') + '</div>' +
      palco() +
      '<section class="card"><p class="pg">Rodada ' + sess.round + (q.pagina ? ' · livro p. ' + esc(q.pagina) : '') + '</p>' +
      '<p class="enun">' + rich(q.enunciado) + '</p>' + corpo + '<div id="fb" aria-live="polite"></div></section>';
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
    const kt = $('#kiTxt'); if (kt) kt.textContent = sess.ki >= 100 ? '⚡ KI CHEIO! Próximo acerto = Chute Meteoro!' : 'Ki ' + sess.ki + '%';
    const h = $('#hero'); if (h) h.setAttribute('class', classeHeroi());
  }
  function fx(tipo, dano) {
    const h = $('#hero'), e = $('#enemy'); if (!h || !e) return;
    if (tipo === 'miss') {
      reiniciar(e, 'lunge');
      depois(() => { reiniciar(h, 'hurtH'); texto('Defendeu!', '#9ad7ff', 20); }, 260);
      return;
    }
    const especial = tipo === 'special';
    reiniciar(h, 'atk');
    depois(() => reiniciar($(especial ? '#projS' : '#proj'), tipo === 'whiff' ? 'goPast' : especial ? 'goS' : 'go'), 150);
    depois(() => {
      if (tipo === 'whiff') { reiniciar($('#enemy'), 'dodge'); texto('Esquivou! Tente de novo', '#ffd23d', 50); return; }
      reiniciar($('#enemy'), 'hurt'); reiniciar($('#boom'), especial ? 'bigboom' : 'boomgo');
      texto('-' + dano + (especial ? ' 💥' : ''), especial ? '#ff8a1a' : '#fff');
      atualizarBarras();
      if (sess && sess.enemy.hp <= 0) depois(() => { const x = $('#enemy'); if (x) x.classList.add('dead'); }, 350);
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
      fb.innerHTML = '<div class="fb ok pop"><h3>' + (especial ? '💥 CHUTE METEORO DE KI!' : U.pick(GOL)) + '</h3><p>Dano: <b>' + dano + '</b> · +' + (xp + bonusCombo + extra) + ' XP' +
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
    // O foco só vai para "Próxima" depois de um instante: assim o mesmo Enter que enviou a resposta não aciona o botão.
    const bt = $('#prox'); if (bt) { bt.onclick = avancar; setTimeout(() => { if (bt.isConnected) bt.focus(); }, 450); }
  }
  function atualizarBarrasKi() { const h = $('#hero'); if (h) h.setAttribute('class', classeHeroi()); const ki = $('#kiFill'); if (ki) { ki.style.width = sess.ki + '%'; ki.parentNode.classList.toggle('full', sess.ki >= 100); } const kt = $('#kiTxt'); if (kt) kt.textContent = sess.ki >= 100 ? '⚡ KI CHEIO! Próximo acerto = Chute Meteoro!' : 'Ki ' + sess.ki + '%'; }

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
      (subiu ? '<section class="card transf"><h1>⚡ TRANSFORMAÇÃO! ⚡</h1><div class="hv">' + P.heroSVG(idx, corHeroi(), 200, 'c4') + '</div><h2>' + esc(forma.emoji + ' ' + forma.nome) + '</h2><p>Seu poder acabou de subir de nível!</p></section>' : '') +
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
      '<section class="card" style="text-align:center"><div class="hv">' + P.heroSVG(nivelIdx(S.xp), corHeroi(), 150, 'c2') + '</div><h1>Treino concluído!</h1>' +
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
  function pais() {
    topo();
    const hoje = dayRec();
    let barras = '';
    const d = new Date(); d.setDate(d.getDate() - 6);
    const dias = [];
    for (let i = 0; i < 7; i++) { dias.push({ k: dia(d), lab: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '') }); d.setDate(d.getDate() + 1); }
    const maxSec = Math.max(META_MIN * 60, ...dias.map((x) => (S.daily[x.k] || { sec: 0 }).sec));
    dias.forEach((x) => {
      const sec = (S.daily[x.k] || { sec: 0 }).sec;
      barras += '<div><i style="height:' + Math.round(sec / maxSec * 90) + 'px" title="' + Math.round(sec / 60) + ' min"></i>' + esc(x.lab) + '<br>' + Math.round(sec / 60) + '′</div>';
    });
    const linhas = CAPS.map((c) => {
      const r = capRec(c.id);
      return '<tr><td>' + c.emoji + ' ' + esc(c.titulo) + '</td><td>' + r.ans + '</td><td>' + (r.ans ? Math.round(r.ok / r.ans * 100) + '%' : '—') + '</td><td>' + r.rounds + '</td></tr>';
    }).join('');
    app.innerHTML =
      '<button class="link" id="voltar">← Início</button><h1>Área dos pais</h1>' +
      '<div class="card"><h2>Hoje</h2><p>' + Math.round(hoje.sec / 60) + ' min de treino · ' + hoje.ok + ' acertos de primeira em ' + hoje.ans + ' questões.</p>' +
      '<h2>Últimos 7 dias (minutos)</h2><div class="bars">' + barras + '</div>' +
      '<p class="muted">Um dia vale para a sequência 🔥 com 10 min ou mais.</p></div>' +
      '<div class="card"><h2>Por capítulo</h2><table><tr><th>Capítulo</th><th>Questões</th><th>Acerto 1ª</th><th>Rodadas</th></tr>' + linhas + '</table>' +
      '<p class="muted">Capítulos com acerto abaixo de 75% merecem mais uma rodada.</p></div>' +
      '<div class="card"><h2>Dados</h2><p class="muted">O progresso fica só neste aparelho e navegador (nada é enviado para a internet). Para levar para outro aparelho:</p>' +
      '<div class="row"><button class="btn alt" id="exp">Gerar código</button><button class="btn alt" id="imp">Importar código</button><button class="btn alt" id="zero">Zerar tudo</button></div>' +
      '<textarea id="cod" placeholder="O código aparece aqui. Para importar, cole e toque em Importar código."></textarea></div>';
    $('#voltar').onclick = home;
    $('#exp').onclick = () => { $('#cod').value = JSON.stringify(S); };
    $('#imp').onclick = () => {
      try { const o = JSON.parse($('#cod').value); if (typeof o.xp !== 'number') throw 0; S = Object.assign(padrao(), o); salvar(); aplicarCalmo(); pais(); alert('Progresso importado!'); }
      catch (e) { alert('Código inválido.'); }
    };
    $('#zero').onclick = () => { if (confirm('Apagar todo o progresso deste aparelho?')) { S = padrao(); salvar(); aplicarCalmo(); home(); } };
  }

  aplicarCalmo();
  home();
})();
