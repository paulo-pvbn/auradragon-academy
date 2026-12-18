/* Matemática · 7º ano — base inicial BNCC (EF07MA02, 09, 17, 24, 27). Questões originais. */
CAP({ id: 'm7-proporcao', disciplina: 'Matemática', ano: 7, emoji: '⚖️', titulo: 'Razão, proporção e porcentagem', tema: 'Preço, desconto e placar',
  habilidades: ['EF07MA02', 'EF07MA09', 'EF07MA17'],
  resumo: ['**Razão** é a comparação de duas grandezas por divisão: 3 para 5 → 3/5.', '**Proporção:** igualdade de razões. Se as grandezas crescem juntas, a proporção é **direta**.', 'Se uma cresce e a outra diminui na mesma medida (mais operários, menos dias), é **inversa**.', '**Porcentagem:** p% de N = N × p ÷ 100. Aumento de p%: multiplique por (100 + p)/100.'],
  teoria: [
    { emoji: '🧮', titulo: 'Razão e proporção direta', texto: ['**Razão** compara duas quantidades: se há 12 meninas e 8 meninos, a razão de meninas para meninos é 12/8 = 3/2.', 'Duas grandezas são **diretamente proporcionais** quando, ao dobrar uma, a outra também dobra. Ex.: 3 camisas custam R$ 90, então 6 camisas custam R$ 180. Use a **regra de três**: o preço de 1 camisa é 90 ÷ 3 = 30.'],
      exemplo: { enunciado: '4 bolas custam R$ 60. Quanto custam 7 bolas?', passos: ['Preço de 1 bola: 60 ÷ 4 = 15.', 'Preço de 7: 7 × 15 = 105.', 'Resposta: **R$ 105**.'] } },
    { emoji: '🔁', titulo: 'Proporção inversa', texto: ['Quando uma grandeza **cresce** e a outra **diminui** na mesma proporção, elas são **inversamente proporcionais**. Ex.: 4 pedreiros fazem uma obra em 6 dias; com 8 pedreiros (o dobro) o tempo cai à metade: **3 dias**.', 'Dica: nas inversas, o **produto é constante**: 4 × 6 = 24 e 8 × 3 = 24.'],
      exemplo: { enunciado: '3 torneiras enchem um tanque em 12 horas. Quanto tempo levam 4 torneiras iguais?', passos: ['Produto constante: 3 × 12 = 36.', 'Com 4 torneiras: 36 ÷ 4 = 9.', 'Resposta: **9 horas**.'] } },
    { emoji: '🏷️', titulo: 'Porcentagem, acréscimo e desconto', texto: ['p% de N → N × p ÷ 100. Ex.: 15% de 80 = 80 × 15 ÷ 100 = **12**.', '**Acréscimo** de p%: preço × (100 + p) ÷ 100. **Desconto** de p%: preço × (100 − p) ÷ 100.', 'Cuidado: 20% de aumento e depois 20% de desconto **não** voltam ao preço original, porque a base mudou.'],
      exemplo: { enunciado: 'Uma camisa de R$ 80 tem 25% de desconto. Quanto fica?', passos: ['Desconto = 25% de 80 = 20.', '80 − 20 = 60.', 'A camisa fica por **R$ 60**.'] } }
  ],
  questoes: [
    QM('p1', 'Se 3 cadernos custam R$ 24, quanto custam 5?', ['R$ 30', 'R$ 40', 'R$ 36', 'R$ 45'], 1, 'Preço de 1 caderno: 24 ÷ 3.', '1 caderno = 8; 5 × 8 = 40.'),
    QM('p2', 'Duas grandezas inversamente proporcionais:', ['crescem juntas', 'uma cresce e a outra diminui na mesma proporção', 'não se relacionam', 'são sempre iguais'], 1, 'Mais operários, menos dias.', 'Nas inversas, quando uma aumenta a outra diminui proporcionalmente.'),
    QM('p3', '6 pessoas pintam um muro em 4 dias. Quantos dias levariam 12 pessoas (mesmo ritmo)?', ['8 dias', '4 dias', '2 dias', '1 dia'], 2, 'O dobro de pessoas.', 'Produto constante: 6 × 4 = 24 e 24 ÷ 12 = 2.'),
    QM('p4', 'A razão de 15 gols para 5 jogos, simplificada, é:', ['1/3', '3/1', '5/15', '10/1'], 1, '15/5 = ?', '15/5 = 3, ou 3/1.'),
    QM('p5', 'Um aumento de 50% sobre R$ 40 resulta em:', ['R$ 50', 'R$ 60', 'R$ 70', 'R$ 90'], 1, '50% é metade.', '40 + 20 = 60.')
  ],
  geradores: [
    function (U) { const k = U.ri(3, 15), a = U.ri(2, 6), b = U.ri(7, 12);
      return { tipo: 'numero', enunciado: '**' + a + '** ingressos custam R$ **' + (k * a) + '**. Quanto custam **' + b + '** ingressos? (em reais)', resposta: k * b, dica: 'Ache o preço de 1 ingresso.', explicacao: (k * a) + ' ÷ ' + a + ' = ' + k + ' e ' + k + ' × ' + b + ' = ' + (k * b) + '.' }; },
    function (U) { const p = U.pick([5, 10, 15, 20, 25, 30, 40, 50]), N = U.ri(1, 15) * 20, r = N * p / 100;
      return { tipo: 'numero', enunciado: 'Quanto é **' + p + '%** de **' + N + '**?', resposta: r, dica: N + ' × ' + p + ' ÷ 100.', explicacao: N + ' × ' + p + ' ÷ 100 = ' + r + '.' }; },
    function (U) { const p = U.pick([10, 20, 25, 30, 50]), P = U.ri(2, 15) * 20, desc = U.pick([true, false]), r = P * (desc ? 100 - p : 100 + p) / 100;
      return { tipo: 'numero', enunciado: 'Um item de R$ **' + P + '** teve ' + (desc ? 'desconto' : 'aumento') + ' de **' + p + '%**. Qual o novo preço? (em reais)', resposta: r, dica: 'Calcule ' + p + '% de ' + P + ' e ' + (desc ? 'subtraia' : 'some') + '.', explicacao: p + '% de ' + P + ' = ' + (P * p / 100) + '. Novo preço: ' + r + '.' }; },
    function (U) { const a = U.ri(1, 4), b = U.ri(a + 1, 6), k = U.ri(2, 8), t = (a + b) * k;
      return { tipo: 'numero', enunciado: 'Num time, gols e assistências estão na razão **' + a + ' : ' + b + '**. Se o total é **' + t + '**, quantos são os gols?', resposta: a * k, dica: 'Cada “parte” vale ' + t + ' ÷ ' + (a + b) + '.', explicacao: t + ' ÷ ' + (a + b) + ' = ' + k + ' por parte; gols = ' + a + ' × ' + k + ' = ' + (a * k) + '.' }; },
    function (U) { const n1 = U.pick([2, 3, 4, 6]), f = U.pick([2, 3]), d1 = f * U.ri(2, 6), n2 = n1 * f; const P = n1 * d1;
      return { tipo: 'numero', enunciado: '**' + n1 + '** pessoas fazem um trabalho em **' + d1 + '** dias. Em quantos dias **' + n2 + '** pessoas fariam o mesmo (mesmo ritmo)?', resposta: P / n2, dica: 'Inversa: o produto pessoas × dias é constante.', explicacao: n1 + ' × ' + d1 + ' = ' + P + ' e ' + P + ' ÷ ' + n2 + ' = ' + (P / n2) + '.' }; }
  ] });

CAP({ id: 'm7-triangulos', disciplina: 'Matemática', ano: 7, emoji: '🔺', titulo: 'Ângulos, triângulos e polígonos', tema: 'Geometria da quadra',
  habilidades: ['EF07MA23', 'EF07MA24', 'EF07MA27'],
  resumo: ['A soma dos ângulos internos de um **triângulo** é **180°**.', 'Existe triângulo se cada lado for **menor que a soma dos outros dois**.', 'Soma interna de um polígono de n lados: **(n − 2) × 180°**.', 'No polígono regular, cada ângulo interno = soma ÷ n.', 'Retas paralelas cortadas por uma transversal formam ângulos iguais (alternos internos, correspondentes).'],
  teoria: [
    { emoji: '🔺', titulo: 'Soma dos ângulos de um triângulo', texto: ['Em **qualquer** triângulo, a soma dos três ângulos internos é sempre **180°**.', 'Se você conhece dois ângulos, o terceiro é o que falta para 180°.'],
      exemplo: { enunciado: 'Um triângulo tem ângulos de **50°** e **70°**. Quanto mede o terceiro?', passos: ['Soma conhecida: 50 + 70 = 120.', 'Falta para 180: 180 − 120 = 60.', 'O terceiro ângulo mede **60°**.'] } },
    { emoji: '📏', titulo: 'Quando existe um triângulo?', texto: ['Com três varetas só dá para fechar um triângulo se **a maior for menor que a soma das outras duas**. Com 3, 4 e 8: 3 + 4 = 7, que é menor que 8, então as varetas não se encontram: **não existe**.', 'Com 5, 6 e 10: 5 + 6 = 11 > 10, então **existe**.'] },
    { emoji: '⬡', titulo: 'Ângulos em polígonos', texto: ['Um polígono de n lados pode ser dividido em **(n − 2) triângulos**, então a soma dos ângulos internos é **(n − 2) × 180°**. Quadrilátero: 360°. Pentágono: 540°. Hexágono: 720°.', 'Num polígono **regular** (todos os lados e ângulos iguais), cada ângulo interno é a soma ÷ n. Hexágono regular: 720 ÷ 6 = **120°**.'],
      exemplo: { enunciado: 'Quanto mede cada ângulo interno de um pentágono regular?', passos: ['Soma: (5 − 2) × 180 = 540.', 'Dividimos por 5 ângulos iguais: 540 ÷ 5.', 'Cada ângulo mede **108°**.'] } }
  ],
  questoes: [
    QM('t1', 'A soma dos ângulos internos de um triângulo é:', ['90°', '180°', '270°', '360°'], 1, 'É sempre a mesma.', 'Sempre 180°.'),
    QM('t2', 'Existe um triângulo com lados 3, 4 e 8?', ['Sim', 'Não, pois 3 + 4 é menor que 8', 'Sim, se for isósceles', 'Só em papel quadriculado'], 1, 'Some os dois menores.', '3 + 4 = 7 < 8: os lados não fecham.'),
    QM('t3', 'Existe um triângulo com lados 5, 6 e 10?', ['Sim, pois 5 + 6 é maior que 10', 'Não', 'Só se os ângulos forem iguais', 'Não dá para saber'], 0, 'Compare a soma dos menores com o maior.', '5 + 6 = 11 > 10.'),
    QM('t4', 'Retas paralelas cortadas por uma transversal: os ângulos alternos internos são:', ['iguais', 'sempre 90°', 'sempre suplementares', 'diferentes'], 0, 'Formam um “Z”.', 'Alternos internos são congruentes.'),
    QM('t5', 'A soma dos ângulos internos de um quadrilátero é:', ['180°', '270°', '360°', '540°'], 2, '(4 − 2) × 180.', '2 × 180 = 360°.')
  ],
  geradores: [
    function (U) { const a = U.ri(30, 80), b = U.ri(30, 90), c = 180 - a - b;
      if (c < 10) { return { tipo: 'numero', enunciado: 'Um triângulo tem ângulos de **40°** e **60°**. Quanto mede o terceiro (em graus)?', resposta: 80, dica: 'Some e subtraia de 180.', explicacao: '40 + 60 = 100 e 180 − 100 = 80.' }; }
      return { tipo: 'numero', enunciado: 'Um triângulo tem ângulos de **' + a + '°** e **' + b + '°**. Quanto mede o terceiro (em graus)?', resposta: c, dica: 'A soma é 180°.', explicacao: a + ' + ' + b + ' = ' + (a + b) + ' e 180 − ' + (a + b) + ' = ' + c + '.' }; },
    function (U) { const n = U.pick([3, 4, 5, 6, 8, 10, 12]);
      return { tipo: 'numero', enunciado: 'Quanto mede **cada ângulo interno** de um polígono regular de **' + n + ' lados**? (em graus)', resposta: (n - 2) * 180 / n, dica: 'Soma = (n − 2) × 180; depois divida por n.', explicacao: '(' + n + ' − 2) × 180 = ' + ((n - 2) * 180) + ' e ÷ ' + n + ' = ' + ((n - 2) * 180 / n) + '°.' }; },
    function (U) { const n = U.ri(5, 12);
      return { tipo: 'numero', enunciado: 'Qual é a **soma dos ângulos internos** de um polígono de **' + n + ' lados**? (em graus)', resposta: (n - 2) * 180, dica: '(n − 2) × 180.', explicacao: '(' + n + ' − 2) × 180 = ' + ((n - 2) * 180) + '°.' }; },
    function (U) { const x = U.ri(20, 160);
      return { tipo: 'numero', enunciado: 'Dois ângulos são **suplementares** (somam 180°). Um mede **' + x + '°**. Quanto mede o outro (em graus)?', resposta: 180 - x, dica: 'Falta quanto para 180?', explicacao: '180 − ' + x + ' = ' + (180 - x) + '.' }; }
  ] });
