/* Utilitários usados pelo app e pelos geradores de questões. */
(function (w) {
  'use strict';
  const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  // Mostra o sinal de menos "de verdade" (−) e evita "-0".
  const fmt = (n) => (Object.is(n, -0) ? '0' : String(n).replace('-', '−'));
  // Número entre parênteses se for negativo: (−3)
  const par = (n) => (n < 0 ? '(' + fmt(n) + ')' : fmt(n));
  // Coeficiente com sinal para montar expressões: "+ 5" ou "− 5"
  const sinal = (n) => (n < 0 ? '− ' + Math.abs(n) : '+ ' + n);

  // Monta 4 alternativas numéricas únicas, com a correta incluída.
  // extra = distratores "típicos" (ex.: erro de sinal) que valem mais que aleatórios.
  function mc(correct, opts) {
    opts = opts || {};
    const spread = opts.spread || 5;
    const extra = opts.extra || [];
    const f = opts.fmt || fmt;
    const others = [];
    extra.forEach((x) => { if (x !== correct && !others.includes(x)) others.push(x); });
    let guard = 0;
    while (others.length < 3 && guard++ < 300) {
      const x = correct + ri(1, spread) * (Math.random() < 0.5 ? -1 : 1);
      if (x !== correct && !others.includes(x)) others.push(x);
    }
    const lista = shuffle([correct].concat(others.slice(0, 3)));
    return { opcoes: lista.map(f), resposta: lista.indexOf(correct) };
  }

  // Decimal com vírgula (2.5 -> "2,5") e milhar com espaço fino (3482 -> "3 482").
  const dec = (n) => String(Math.round(n * 1e6) / 1e6).replace('.', ',');
  const mil = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const mmc = (a, b) => (a * b) / mdc(a, b);
  // Alternativas de texto: a certa + distratores únicos, embaralhadas.
  function mt(certa, outras) {
    const lista = U_shuffle([certa].concat(outras.filter((x, i, a) => x !== certa && a.indexOf(x) === i).slice(0, 3)));
    return { opcoes: lista, resposta: lista.indexOf(certa) };
  }
  const U_shuffle = shuffle;

  w.ArenaUtil = { ri, pick, shuffle, fmt, par, sinal, mc, dec, mil, mdc, mmc, mt };
})(typeof window !== 'undefined' ? window : globalThis);
