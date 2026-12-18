/* Capítulo de EXEMPLO — Equações do 1º grau (BNCC EF07MA18).
   Questões escritas do zero para este site (não copiadas de livro). */
window.CAPITULOS = window.CAPITULOS || [];
window.CAPITULOS.push({
  id: 'cap02',
  titulo: 'Equações do 1º grau',
  disciplina: 'Matemática',
  ano: 7,
  emoji: '⚖️',
  tema: 'A balança do campeonato',
  livro: 'Páginas do livro: (preencher)',
  habilidades: ['EF07MA18'],
  resumo: [
    '**Equação é uma balança:** o que você faz de um lado, faz do outro.',
    '**Isolar o x:** desfaça as operações na ordem contrária. Primeiro o + ou −, depois o × ou ÷.',
    '**Conferir:** troque o x pelo valor que achou. Se os dois lados ficarem iguais, acertou!'
  ],
  teoria: [
    { emoji: '⚖️', titulo: 'Equação é uma balança',
      texto: ['Uma **equação** é uma igualdade com um valor desconhecido, que chamamos de **x**.',
              'Pense numa balança em equilíbrio: **o que você faz de um lado, faz do outro**, e ela continua equilibrada.'],
      exemplo: { enunciado: 'Resolva **x + 7 = 12**.',
        passos: ['Queremos o x sozinho de um lado.', 'Tire 7 dos dois lados: x + 7 − 7 = 12 − 7.', 'Então **x = 5**.', 'Conferir: 5 + 7 = 12. ✔'] } },
    { emoji: '🔧', titulo: 'Isolando o x',
      texto: ['Para deixar o x sozinho, **desfaça as operações na ordem contrária**: primeiro o + ou −, depois o × ou ÷.',
              'O contrário de somar é subtrair, e o contrário de multiplicar é dividir.'],
      exemplo: { enunciado: 'Resolva **2x + 5 = 17**.',
        passos: ['Tire 5 dos dois lados: 2x = 12.', 'Divida os dois lados por 2: x = 6.', 'Conferir: 2 · 6 + 5 = 17. ✔'] } },
    { emoji: '✍️', titulo: 'Da frase para a equação',
      texto: ['Traduza assim: **um número** vira x · **o dobro** vira 2x · **mais 5** vira + 5 · **é igual a** vira =.'],
      exemplo: { enunciado: '**O dobro de um número mais 5 é igual a 17.** Qual é o número?',
        passos: ['Chame o número de x. O dobro é 2x.', 'Mais 5: 2x + 5. É igual a 17: **2x + 5 = 17**.', 'Resolva como antes: x = 6.'] } },
    { emoji: '✅', titulo: 'Receita para qualquer equação',
      texto: ['**1. Leia** com calma e descubra o que é o x.', '**2. Monte** a equação.', '**3. Isole** o x, desfazendo as operações.', '**4. Confira** trocando o x pelo valor achado.',
              'Com números negativos o método é o mesmo: x − 4 = −1 → x = −1 + 4 = 3.'] }
  ],
  questoes: [
    { id: 'c2-1', tipo: 'numero', enunciado: 'Resolva: **x + 7 = 12**. Qual é o valor de x?',
      resposta: 5, dica: 'Tire 7 dos dois lados.', explicacao: 'x = 12 − 7 = 5.' },
    { id: 'c2-2', tipo: 'numero', enunciado: 'O dobro de um número mais 5 é igual a 17. Qual é o número?',
      resposta: 6, dica: 'Escreva: 2x + 5 = 17.', explicacao: '2x = 17 − 5 = 12, então x = 6.' },
    { id: 'c2-3', tipo: 'multipla', enunciado: 'Qual equação representa: "um número menos 4 é igual a 9"?',
      opcoes: ['x + 4 = 9', 'x − 4 = 9', '4 − x = 9', '4x = 9'], resposta: 1,
      dica: '"Menos 4" vira "− 4".', explicacao: 'x − 4 = 9, e daí x = 13.' }
  ],
  geradores: [
    function (U) {
      const x = U.ri(-9, 12), a = U.pick([-9, -7, -5, -3, 2, 4, 6, 8, 11]), b = x + a;
      return { tipo: 'numero',
        enunciado: 'Resolva: **x ' + U.sinal(a) + ' = ' + U.fmt(b) + '**. Qual é o valor de x?',
        resposta: x, dica: 'Desfaça a operação do lado do x, nos dois lados.',
        explicacao: 'x = ' + U.fmt(b) + ' ' + (a < 0 ? '+ ' + Math.abs(a) : '− ' + a) + ' = ' + U.fmt(x) + '.' };
    },
    function (U) {
      const a = U.ri(2, 9), x = U.pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), b = a * x;
      return { tipo: 'numero',
        enunciado: 'Resolva: **' + a + 'x = ' + U.fmt(b) + '**. Qual é o valor de x?',
        resposta: x, dica: 'Divida os dois lados por ' + a + '.',
        explicacao: 'x = ' + U.fmt(b) + ' ÷ ' + a + ' = ' + U.fmt(x) + '.' };
    },
    function (U) {
      const a = U.ri(2, 7), x = U.ri(-8, 10), b = U.pick([-12, -9, -6, -4, -3, 3, 5, 7, 10]), c = a * x + b;
      return Object.assign({ tipo: 'multipla',
        enunciado: 'Resolva: **' + a + 'x ' + U.sinal(b) + ' = ' + U.fmt(c) + '**. Qual é o valor de x?',
        dica: 'Primeiro desfaça o ' + (b < 0 ? '−' : '+') + ' ' + Math.abs(b) + ', depois divida por ' + a + '.',
        explicacao: a + 'x = ' + U.fmt(c) + ' ' + (b < 0 ? '+ ' + Math.abs(b) : '− ' + b) + ' = ' + U.fmt(c - b) + '; x = ' + U.fmt(c - b) + ' ÷ ' + a + ' = ' + U.fmt(x) + '.' },
        U.mc(x, { spread: 3, extra: [(c + b) / a === Math.round((c + b) / a) ? (c + b) / a : x + 1, -x] }));
    },
    function (U) {
      const p = U.pick(['O dobro', 'O triplo', 'O quádruplo']);
      const a = { 'O dobro': 2, 'O triplo': 3, 'O quádruplo': 4 }[p];
      const x = U.ri(2, 12), k = U.ri(2, 15), m = a * x + k;
      return { tipo: 'numero',
        enunciado: p + ' de um número, mais **' + k + '**, é igual a **' + m + '**. Qual é o número?',
        resposta: x, dica: 'Monte a equação: ' + a + 'x + ' + k + ' = ' + m + '.',
        explicacao: a + 'x = ' + m + ' − ' + k + ' = ' + (m - k) + '; x = ' + (m - k) + ' ÷ ' + a + ' = ' + x + '.' };
    },
    function (U) {
      const c = U.ri(2, 9);
      const nomes = U.shuffle(['Léo', 'Caio', 'Bia', 'Duda', 'Téo', 'Nina']);
      return { tipo: 'numero',
        enunciado: nomes[0] + ' marcou o triplo de gols de ' + nomes[1] + ', e juntos fizeram **' + (4 * c) + '** gols. Quantos gols ' + nomes[1] + ' fez?',
        resposta: c, dica: 'Se ' + nomes[1] + ' fez x, então ' + nomes[0] + ' fez 3x. Juntos: x + 3x.',
        explicacao: 'x + 3x = 4x = ' + (4 * c) + ', então x = ' + c + '.' };
    }
  ]
});
