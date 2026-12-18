/* Efeitos visuais (só entrada e batalha). Simulado, teoria e demais telas ficam sem efeito.
   Tudo é desenhado aqui; o app só chama Fx.hit / Fx.special / Fx.ko / Fx.carga. Modo calmo desliga tudo. */
(function (w) {
  'use strict';
  const reduz = () => w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ok = () => !document.body.classList.contains('calm') && !reduz();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  let cv = null, cx = null, parts = [], rings = [], beams = [], raf = 0, cargaOn = false, ro = null, jaEntrou = false;
  let ac = null; // AbortController dos ouvintes da tela atual

  /* ---------- Canvas ---------- */
  function montarCanvas(host, cls) {
    const c = document.createElement('canvas'); c.className = cls; c.setAttribute('aria-hidden', 'true');
    host.appendChild(c);
    const ajusta = () => {
      const r = host.getBoundingClientRect(), d = Math.min(2, w.devicePixelRatio || 1);
      c.width = Math.max(1, Math.round(r.width * d)); c.height = Math.max(1, Math.round(r.height * d));
      c._d = d; c._w = r.width; c._h = r.height;
    };
    ajusta();
    if (w.ResizeObserver) { ro = new ResizeObserver(ajusta); ro.observe(host); }
    return c;
  }

  function parar() {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    if (ac) ac.abort(); ac = null;
    if (ro) ro.disconnect(); ro = null;
    cv = null; cx = null; parts = []; rings = []; beams = []; cargaOn = false;
  }

  function laco(modo) {
    if (raf) return;
    let ult = performance.now();
    const passo = (agora) => {
      raf = 0;
      if (!cv || !cv.isConnected) return;
      const dt = Math.min(0.05, (agora - ult) / 1000); ult = agora;
      cx.setTransform(cv._d, 0, 0, cv._d, 0, 0);
      cx.clearRect(0, 0, cv._w, cv._h);
      if (modo === 'entrada') entradaQuadro(dt); else batalhaQuadro(dt);
      const vivo = modo === 'entrada' || parts.length || rings.length || beams.length || cargaOn;
      if (vivo) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
  }

  /* ---------- Entrada (home) ---------- */
  function entrada(card) {
    if (!ok()) return;
    cv = montarCanvas(card, 'hfx'); cx = cv.getContext && cv.getContext('2d'); if (!cx) { parar(); return; }
    ac = new AbortController();
    const hv = card.querySelector('.hv');
    // brasas de ki subindo atrás do guerreiro
    parts = [];
    for (let i = 0; i < 34; i++) parts.push(brasa(true));
    if (hv) {
      const mover = (e) => {
        const r = card.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.3) * 2, ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        hv.style.setProperty('--ry', (nx * 14).toFixed(1) + 'deg');
        hv.style.setProperty('--rx', (-ny * 8).toFixed(1) + 'deg');
      };
      card.addEventListener('pointermove', mover, { signal: ac.signal });
      card.addEventListener('pointerleave', () => { hv.style.setProperty('--ry', '0deg'); hv.style.setProperty('--rx', '0deg'); }, { signal: ac.signal });
      if (!jaEntrou) { hv.classList.add('poweron'); }
    }
    jaEntrou = true;
    laco('entrada');
  }
  function brasa(inicio) {
    const W = cv._w, H = cv._h;
    return { x: rnd(0, W), y: inicio ? rnd(0, H) : H + 6, vy: rnd(14, 38), vx: rnd(-6, 6), r: rnd(1, 2.6), a: rnd(0.25, 0.8),
      cor: Math.random() < 0.6 ? '255,200,61' : '120,200,255', t: rnd(0, 6.3) };
  }
  function entradaQuadro(dt) {
    for (const p of parts) {
      p.y -= p.vy * dt; p.t += dt * 2; p.x += (p.vx + Math.sin(p.t) * 8) * dt;
      if (p.y < -8) Object.assign(p, brasa(false));
      cx.fillStyle = 'rgba(' + p.cor + ',' + p.a + ')';
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
    }
  }

  /* ---------- Batalha ---------- */
  function ponto(svgEl, arena, x, y) {
    const m = svgEl.getScreenCTM(), r = arena.getBoundingClientRect();
    if (!m) return { x: r.width * x / 400, y: r.height * y / 190 };
    return { x: m.a * x + m.e - r.left, y: m.d * y + m.f - r.top };
  }
  function batalha(arena) {
    if (!ok()) return;
    cv = montarCanvas(arena, 'fxc'); cx = cv.getContext && cv.getContext('2d'); if (!cx) { parar(); return; }
    ac = new AbortController();
    arena.addEventListener('pointermove', (e) => {
      const r = arena.getBoundingClientRect(), nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      arena.style.setProperty('--px', nx.toFixed(2));
    }, { signal: ac.signal });
    posicoes(); carga(w.__kiCheio === true);
  }
  function carga(on) { cargaOn = !!on && !!cv; if (cargaOn) laco('batalha'); }

  function fagulhas(x, y, n, cores, vel, vida) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.283), v = rnd(vel * 0.3, vel);
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - vel * 0.2, g: 260, r: rnd(1.2, 3.2), v: vida * rnd(0.6, 1), t: 0,
        cor: cores[(Math.random() * cores.length) | 0] });
    }
  }
  function anel(x, y, max, cor, dur, larg) { rings.push({ x, y, max, cor, dur, t: 0, larg: larg || 3 }); }

  function batalhaQuadro(dt) {
    // aura de ki cheio: faíscas subindo em volta do guerreiro
    if (cargaOn && cv._hero && Math.random() < 0.55) {
      const h = cv._hero;
      parts.push({ x: h.x + rnd(-22, 22), y: h.y + rnd(-60, 0), vx: rnd(-8, 8), vy: rnd(-70, -30), g: 0, r: rnd(1.2, 2.6), v: rnd(0.5, 0.9), t: 0,
        cor: Math.random() < 0.5 ? '#9be7ff' : '#ffe27a' });
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t += dt;
      if (p.t >= p.v) { parts.splice(i, 1); continue; }
      p.vy += (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      cx.globalAlpha = 1 - p.t / p.v; cx.fillStyle = p.cor;
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
    }
    cx.globalAlpha = 1;
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.t += dt;
      if (r.t >= r.dur) { rings.splice(i, 1); continue; }
      const k = ease(r.t / r.dur);
      cx.globalAlpha = 1 - k; cx.strokeStyle = r.cor; cx.lineWidth = r.larg * (1 - k * 0.6);
      cx.beginPath(); cx.ellipse(r.x, r.y, r.max * k, r.max * k * 0.45, 0, 0, 6.283); cx.stroke();
    }
    cx.globalAlpha = 1;
    for (let i = beams.length - 1; i >= 0; i--) {
      const b = beams[i]; b.t += dt;
      if (b.t >= b.dur) { beams.splice(i, 1); continue; }
      const k = b.t / b.dur;
      if (b.tipo === 'esfera') {              // esfera de energia crescendo na mão
        const rr = b.r * (0.3 + 0.7 * ease(k));
        const g = cx.createRadialGradient(b.x0, b.y0, 1, b.x0, b.y0, rr * 1.8);
        g.addColorStop(0, '#fff'); g.addColorStop(0.35, b.cor); g.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(b.x0, b.y0, rr * 1.8, 0, 6.283); cx.fill();
        if (Math.random() < 0.9) { const a = rnd(0, 6.283), d = rr * 3.2; parts.push({ x: b.x0 + Math.cos(a) * d, y: b.y0 + Math.sin(a) * d, vx: -Math.cos(a) * d * 2.6, vy: -Math.sin(a) * d * 2.6, g: 0, r: 1.8, v: 0.38, t: 0, cor: b.cor }); }
      } else {                                // raio de energia indo até o inimigo
        const x = b.x0 + (b.x1 - b.x0) * ease(Math.min(1, k * 1.6)), esp = b.esp * (k < 0.8 ? 1 : (1 - k) * 5);
        cx.lineCap = 'round';
        cx.strokeStyle = b.cor; cx.globalAlpha = 0.55; cx.lineWidth = esp * 1.9;
        cx.beginPath(); cx.moveTo(b.x0, b.y0); cx.lineTo(x, b.y1); cx.stroke();
        cx.globalAlpha = 1; cx.strokeStyle = '#fff'; cx.lineWidth = esp * 0.7;
        cx.beginPath(); cx.moveTo(b.x0, b.y0); cx.lineTo(x, b.y1); cx.stroke();
        const g = cx.createRadialGradient(x, b.y1, 1, x, b.y1, esp * 1.8);
        g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = g;
        cx.beginPath(); cx.arc(x, b.y1, esp * 1.8, 0, 6.283); cx.fill();
      }
    }
  }

  const el = (id) => document.getElementById(id);
  function cam(cls, ms) {
    const c = el('cam'); if (!c) return;
    c.classList.remove('cam-hit', 'cam-esp', 'cam-ko'); void c.offsetWidth; c.classList.add(cls);
    setTimeout(() => c && c.classList.remove(cls), ms);
  }
  function flash(cls, ms) {
    const f = el('flash'); if (!f) return; f.className = 'flash'; void f.offsetWidth; f.className = 'flash ' + cls; setTimeout(() => { f.className = 'flash'; }, ms);
  }
  function posicoes() {
    const svg = document.querySelector('#arena svg.scene'), ar = el('arena');
    if (!svg || !ar || !cv) return null;
    const hero = ponto(svg, ar, 128, 124), alvo = ponto(svg, ar, 296, 112), pe = ponto(svg, ar, 95, 166);
    cv._hero = { x: pe.x, y: pe.y };
    return { hero, alvo, esc: cv._w / 400 };
  }

  const Fx = {
    ok,
    entrada, batalha, parar,
    carga(on) { w.__kiCheio = !!on; if (cv) { posicoes(); carga(on); } },
    hit(dano) {
      if (!cv) return; const p = posicoes(); if (!p) return;
      fagulhas(p.alvo.x, p.alvo.y, 16, ['#fff', '#ffd23d', '#ff9a3d'], 190 * p.esc, 0.5);
      anel(p.alvo.x, p.alvo.y + 20, 46 * p.esc, '#fff', 0.45);
      cam('cam-hit', 380); laco('batalha');
    },
    miss() { if (!cv) return; const p = posicoes(); if (!p) return; anel(p.hero.x - 24, p.hero.y + 40, 40 * p.esc, '#9ad7ff', 0.4); laco('batalha'); },
    /* Poder especial: carga (aperte na hora certa!) → raio → explosão. onImpacto roda na hora da pancada. */
    especial(nome, cor, onImpacto, onPerfeito) {
      if (!cv) { onImpacto(); return; }
      const p = posicoes(); if (!p) { onImpacto(); return; }
      const ar = el('arena'), kiai = el('kiai'), speed = el('speed');
      ar.classList.add('modo-esp');
      if (kiai) { kiai.textContent = nome.toUpperCase() + '!'; kiai.classList.remove('on'); void kiai.offsetWidth; kiai.classList.add('on'); }
      if (speed) { speed.classList.remove('on'); void speed.offsetWidth; speed.classList.add('on'); }
      beams.push({ tipo: 'esfera', x0: p.hero.x, y0: p.hero.y, r: 15 * p.esc, cor: cor || '#7fd6ff', dur: 0.5, t: 0 });
      // anel de foco: toque quando ele fechar (opcional, sem punição)
      const foco = el('foco'); let perfeito = false;
      if (foco) {
        foco.style.left = p.alvo.x + 'px'; foco.style.top = p.alvo.y + 'px';
        foco.classList.remove('on'); void foco.offsetWidth; foco.classList.add('on');
        const t0 = performance.now();
        const tocar = () => {
          const k = (performance.now() - t0) / 560;
          if (k > 0.55 && k < 1.25 && !perfeito) { perfeito = true; foco.classList.add('certo'); if (onPerfeito) onPerfeito(); }
        };
        ar.addEventListener('pointerdown', tocar, { once: true });
      }
      laco('batalha');
      setTimeout(() => {
        if (!cv) return; const q = posicoes() || p;
        beams.push({ tipo: 'raio', x0: q.hero.x, y0: q.hero.y, x1: q.alvo.x, y1: q.alvo.y, esp: 13 * q.esc, cor: cor || '#7fd6ff', dur: 0.32, t: 0 });
        laco('batalha');
      }, 480);
      setTimeout(() => {
        if (!cv) { onImpacto(); return; } const q = posicoes() || p;
        fagulhas(q.alvo.x, q.alvo.y, 60, ['#fff', '#ffd23d', cor || '#7fd6ff', '#ff7a1a'], 330 * q.esc, 0.9);
        anel(q.alvo.x, q.alvo.y + 16, 90 * q.esc, '#fff', 0.7, 5);
        anel(q.alvo.x, q.alvo.y + 16, 60 * q.esc, cor || '#7fd6ff', 0.55, 4);
        anel(q.alvo.x, q.alvo.y + 16, 120 * q.esc, '#ffd23d', 0.9, 3);
        cam('cam-esp', 800); flash('on', 260);
        const cr = el('cratera'); if (cr) { cr.style.left = q.alvo.x + 'px'; cr.style.top = (q.alvo.y + 44 * q.esc) + 'px'; cr.classList.remove('on'); void cr.offsetWidth; cr.classList.add('on'); }
        laco('batalha'); onImpacto();
        setTimeout(() => { ar.classList.remove('modo-esp'); if (foco) foco.classList.remove('on', 'certo'); }, 700);
      }, 800);
    },
    /* Inimigo derrotado: explosão final e chuva de bolas de futebol */
    ko() {
      if (!cv) return; const p = posicoes(); if (!p) return;
      fagulhas(p.alvo.x, p.alvo.y, 80, ['#fff', '#ffd23d', '#ff7a1a', '#ff5d6c'], 380 * p.esc, 1.1);
      anel(p.alvo.x, p.alvo.y + 10, 140 * p.esc, '#ffd23d', 1, 5);
      cam('cam-ko', 900); flash('on', 260); laco('batalha');
    }
  };

  /* ---------- Observa as telas: liga os efeitos só na entrada e na batalha ---------- */
  function varre() {
    parar();
    document.body.classList.toggle('emprova', !!document.querySelector('.prova'));
    const home = document.querySelector('.homehero'), arena = document.getElementById('arena');
    if (home) entrada(home); else if (arena) batalha(arena);
  }
  function iniciar() {
    const app = document.getElementById('app'); if (!app) return;
    let agendado = false;
    new MutationObserver(() => { if (agendado) return; agendado = true; Promise.resolve().then(() => { agendado = false; varre(); }); }).observe(app, { childList: true });
    varre();
  }
  w.Fx = Fx;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 0)); else setTimeout(iniciar, 0);
})(window);
