/* Capítulo de EXEMPLO — Números inteiros (BNCC EF07MA03, EF07MA04).
   Questões escritas do zero para este site (não copiadas de livro).
   Quando o livro didático chegar, este arquivo é ajustado às páginas dele. */
window.CAPITULOS = window.CAPITULOS || [];
window.CAPITULOS.push({
  id: 'cap01',
  titulo: 'Números inteiros',
  disciplina: 'Matemática',
  ano: 7,
  emoji: '🌡️',
  tema: 'Saldo de gols e temperaturas',
  livro: 'Páginas do livro: (preencher)',
  habilidades: ['EF07MA03', 'EF07MA04'],
  resumo: [
    '**Reta numérica:** quanto mais à direita, maior o número. −2 é maior que −8.',
    '**Saldo de gols:** gols feitos − gols sofridos. Pode ficar negativo!',
    '**Sinais na multiplicação e divisão:** sinais iguais dão **+**, sinais diferentes dão **−**.',
    '**Módulo** |x| é a distância até o zero, então nunca é negativo: |−9| = 9.'
  ],
  teoria: [
    { emoji: '🌡️', titulo: 'Números que ficam abaixo de zero',
      texto: ['Às vezes o zero não é o fim. A temperatura pode ser **−3 °C**, o saldo de gols pode ser **−2**, e o andar pode ser **−1** (subsolo).',
              'Os **números inteiros** são: … −3, −2, −1, **0**, 1, 2, 3 … Os **positivos** ficam à direita do zero na reta e os **negativos** ficam à esquerda.'],
      reta: { de: -5, ate: 5, marcar: [-3, 2] } },
    { emoji: '📏', titulo: 'Comparar, oposto e módulo',
      texto: ['**Comparar:** na reta, quanto mais à direita, maior o número. Então −2 é maior que −8.',
              '**Oposto:** é o número do outro lado do zero, à mesma distância. O oposto de 4 é −4, e o oposto de −15 é 15.',
              '**Módulo** |x|: é a distância até o zero, por isso nunca é negativo. |−9| = 9 e |9| = 9.'],
      reta: { de: -5, ate: 5, marcar: [-4, 4] },
      exemplo: { enunciado: 'Qual é maior: **−3** ou **−7**?',
        passos: ['Coloque os dois na reta numérica: −7 fica mais à esquerda que −3.', 'Mais à esquerda quer dizer menor.', 'Então **−3 é o maior**: −3 > −7.'] } },
    { emoji: '➕', titulo: 'Somar e subtrair',
      texto: ['Pense em saldo de gols: **ganhar** é somar, **perder** é subtrair.',
              '**Sinais iguais:** some os valores e mantenha o sinal. (−3) + (−4) = −7.',
              '**Sinais diferentes:** subtraia os valores e fique com o sinal do que tem maior módulo. −3 + 8 = +5.',
              '**Subtrair é somar o oposto:** 5 − (−2) = 5 + 2 = 7.'],
      exemplo: { enunciado: 'Estava **−3 °C** e a temperatura subiu **8 graus**. Quantos graus está agora?',
        passos: ['Subir é somar: −3 + 8.', 'Os sinais são diferentes, então subtraia: 8 − 3 = 5.', 'O maior módulo é o do 8, que é positivo. Resposta: **+5 °C**.'] } },
    { emoji: '✖️', titulo: 'Multiplicar e dividir',
      texto: ['A regra dos sinais vale para os dois: **sinais iguais dão +** e **sinais diferentes dão −**.',
              'Exemplos: (−4) × (−5) = +20 · (−12) ÷ 3 = −4 · 6 × (−2) = −12.',
              'Dica: multiplique ou divida os números como se não tivessem sinal e depois decida o sinal.'],
      exemplo: { enunciado: 'Quanto é **(−4) × (−5)**?',
        passos: ['Multiplique sem os sinais: 4 × 5 = 20.', 'Os sinais são iguais (− e −), então o resultado é positivo.', '(−4) × (−5) = **+20**.'] } }
  ],
  questoes: [
    { id: 'c1-1', tipo: 'numero', enunciado: 'Seu time marcou **3** gols e sofreu **5**. Qual foi o saldo de gols?',
      resposta: -2, dica: 'Saldo = gols feitos − gols sofridos.', explicacao: '3 − 5 = −2. Faltaram 2 gols para empatar.' },
    { id: 'c1-2', tipo: 'multipla', enunciado: 'Qual destes números é o **menor**?',
      opcoes: ['−2', '0', '−10', '−7'], resposta: 2,
      dica: 'Na reta numérica, o menor fica mais à esquerda.', explicacao: '−10 está mais longe do zero, à esquerda de todos os outros.' },
    { id: 'c1-3', tipo: 'numero', enunciado: 'Estava **−3 °C** e a temperatura subiu **8 graus**. Quantos graus está agora?',
      resposta: 5, dica: 'Subir é somar: −3 + 8.', explicacao: '−3 + 8 = 5 °C. Sobe 3 até o zero e mais 5.' },
    { id: 'c1-4', tipo: 'numero', enunciado: 'Quanto vale |−9| (módulo de −9)?',
      resposta: 9, dica: 'Módulo é a distância até o zero.', explicacao: 'A distância de −9 até 0 é 9.' },
    { id: 'c1-5', tipo: 'numero', enunciado: 'Quanto é (−4) × (−5)?',
      resposta: 20, dica: 'Sinais iguais: o resultado é positivo.', explicacao: '4 × 5 = 20 e menos com menos dá mais: +20.' },
    { id: 'c1-6', tipo: 'multipla', enunciado: 'Qual é o **oposto** de −15?',
      opcoes: ['−15', '15', '0', '1/15'], resposta: 1,
      dica: 'O oposto fica do outro lado do zero, à mesma distância.', explicacao: 'O oposto de −15 é +15.' }
  ],
  geradores: [
    // 1) Saldo de gols (soma)
    function (U) {
      const a = U.ri(-8, 8), b = U.ri(-6, 6) || 3;
      return { tipo: 'numero',
        enunciado: 'Seu time começou a rodada com saldo de **' + U.fmt(a) + '** gols. No jogo, o saldo foi **' + U.fmt(b) + '**. Qual é o novo saldo?',
        resposta: a + b, dica: 'Some os dois saldos: ' + U.par(a) + ' + ' + U.par(b) + '.',
        explicacao: U.par(a) + ' + ' + U.par(b) + ' = ' + U.fmt(a + b) + '.' };
    },
    // 2) Subtração
    function (U) {
      const a = U.ri(-9, 9), b = U.ri(-9, 9);
      const r = a - b;
      return Object.assign({ tipo: 'multipla',
        enunciado: 'Calcule: **' + U.par(a) + ' − ' + U.par(b) + '**',
        dica: 'Subtrair um número é somar o seu oposto.',
        explicacao: U.par(a) + ' − ' + U.par(b) + ' = ' + U.par(a) + ' + ' + U.par(-b) + ' = ' + U.fmt(r) + '.' },
        U.mc(r, { spread: 4, extra: [a + b, b - a] }));
    },
    // 3) Multiplicação de sinais
    function (U) {
      let a = U.ri(-9, 9), b = U.ri(-9, 9);
      if (a === 0) a = -6;
      if (b === 0) b = 7;
      if (a > 0 && b > 0) a = -a;
      return { tipo: 'numero',
        enunciado: 'Quanto é **' + U.par(a) + ' × ' + U.par(b) + '**?',
        resposta: a * b,
        dica: (a < 0) === (b < 0) ? 'Sinais iguais: resultado positivo.' : 'Sinais diferentes: resultado negativo.',
        explicacao: Math.abs(a) + ' × ' + Math.abs(b) + ' = ' + Math.abs(a * b) + ', com sinal ' + (a * b < 0 ? 'negativo' : 'positivo') + ': ' + U.fmt(a * b) + '.' };
    },
    // 4) Divisão exata
    function (U) {
      const q = U.pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
      const b = U.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
      const a = q * b;
      return { tipo: 'numero',
        enunciado: 'Quanto é **' + U.fmt(a) + ' ÷ ' + U.par(b) + '**?',
        resposta: q, dica: 'Pense: que número vezes ' + U.par(b) + ' dá ' + U.fmt(a) + '?',
        explicacao: U.fmt(q) + ' × ' + U.par(b) + ' = ' + U.fmt(a) + ', então ' + U.fmt(a) + ' ÷ ' + U.par(b) + ' = ' + U.fmt(q) + '.' };
    },
    // 5) Maior / menor
    function (U) {
      const s = new Set();
      while (s.size < 4) s.add(U.ri(-15, 15));
      const nums = Array.from(s);
      const maior = Math.random() < 0.5;
      const alvo = maior ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
      return { tipo: 'multipla',
        enunciado: 'Qual destes números é o **' + (maior ? 'maior' : 'menor') + '**?',
        opcoes: nums.map(U.fmt), resposta: nums.indexOf(alvo),
        dica: 'Imagine a reta numérica: à direita fica o maior.',
        explicacao: 'Na reta numérica, ' + U.fmt(alvo) + ' está mais à ' + (maior ? 'direita' : 'esquerda') + '.' };
    },
    // 6) Módulo
    function (U) {
      const a = U.ri(-20, 20) || -11;
      return Object.assign({ tipo: 'multipla',
        enunciado: 'Quanto vale **|' + U.fmt(a) + '|**?',
        dica: 'Módulo é distância até o zero: nunca é negativo.',
        explicacao: 'A distância de ' + U.fmt(a) + ' até 0 é ' + Math.abs(a) + '.' },
        U.mc(Math.abs(a), { spread: 4, extra: [-Math.abs(a), 0] }));
    }
  ]
});
