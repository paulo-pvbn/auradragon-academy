/* Matemática · 5º ano — base inicial BNCC (EF05MA02-08, 17, 19, 20). Questões originais. */
const _r1 = (x) => Math.round(x * 100) / 100;

CAP({ id: 'm5-fracoes', disciplina: 'Matemática', ano: 5, emoji: '🍕', titulo: 'Frações e porcentagem', tema: 'Pizza, gols e descontos',
  habilidades: ['EF05MA03', 'EF05MA04', 'EF05MA05', 'EF05MA06'],
  resumo: ['Fração = parte de um todo: **numerador / denominador**.', 'Frações **equivalentes** valem o mesmo: 1/2 = 2/4 = 3/6.', '**Porcentagem:** 50% = metade, 25% = 1/4, 75% = 3/4, 10% = 1/10, 100% = o todo.', 'Para achar a fração de uma quantidade: divida pelo denominador e multiplique pelo numerador.'],
  teoria: [
    { emoji: '🍕', titulo: 'O que é uma fração', texto: ['Se uma pizza é cortada em **8 pedaços iguais** e você come **3**, comeu **3/8**. O número de baixo (**denominador**) diz em quantas partes iguais o todo foi dividido; o de cima (**numerador**) diz quantas partes você pegou.', 'Quando o numerador é maior que o denominador (como 5/4), a fração é **maior que 1 inteiro**.'] },
    { emoji: '⚖️', titulo: 'Frações equivalentes', texto: ['**Metade** pode ser escrita de várias formas: 1/2 = 2/4 = 3/6 = 4/8. Para achar uma equivalente, **multiplique (ou divida) o numerador e o denominador pelo mesmo número**.', 'Ex.: 2/3 = (2×4)/(3×4) = 8/12.'],
      exemplo: { enunciado: 'Qual fração equivalente a **3/5** tem denominador 20?', passos: ['De 5 para 20, multiplicamos por 4.', 'Fazemos o mesmo no numerador: 3 × 4 = 12.', 'Logo 3/5 = **12/20**.'] } },
    { emoji: '💯', titulo: 'Porcentagem e fração de quantidade', texto: ['Porcentagem é “de cada 100”. Alguns casos para decorar: **50% = 1/2**, **25% = 1/4**, **75% = 3/4**, **10% = 1/10**, **100% = inteiro**.', 'Para calcular a **fração de uma quantidade**, divida pelo denominador e multiplique pelo numerador. Ex.: 3/4 de 20 → 20 ÷ 4 = 5 → 5 × 3 = **15**.'],
      exemplo: { enunciado: 'Uma chuteira de R$ 80 está com **25% de desconto**. De quanto é o desconto?', passos: ['25% = 1/4.', '80 ÷ 4 = 20.', 'O desconto é de **R$ 20**.'] } }
  ],
  questoes: [
    QM('f1', 'Qual fração é equivalente a 1/2?', ['2/3', '3/6', '2/5', '4/6'], 1, 'Multiplique em cima e embaixo pelo mesmo número.', '1/2 = 3/6, pois 1×3 = 3 e 2×3 = 6.'),
    QM('f2', 'Qual destas é a maior?', ['1/2', '3/4', '1/3', '2/5'], 1, 'Compare com 1/2.', '3/4 = 0,75 é a maior.'),
    QM('f3', 'Uma pizza com 8 pedaços: você comeu 3. Que fração comeu?', ['3/5', '3/8', '8/3', '5/8'], 1, 'Numerador = pedaços comidos.', '3 de 8 pedaços: 3/8.'),
    QM('f4', 'Qual fração representa 75%?', ['1/4', '1/2', '3/4', '2/5'], 2, 'Três quartos.', '75% = 75/100 = 3/4.'),
    QM('f5', 'Qual é maior que 1 inteiro?', ['3/4', '5/5', '7/4', '2/3'], 2, 'Procure numerador > denominador.', '7/4 tem numerador maior que denominador.')
  ],
  geradores: [
    function (U) { const d = U.pick([2, 3, 4, 5, 10]), n = U.ri(1, d - 1), k = U.ri(2, 9), N = d * k;
      return { tipo: 'numero', enunciado: 'Quanto é **' + n + '/' + d + '** de **' + N + '**?', resposta: k * n, dica: 'Divida ' + N + ' por ' + d + ' e multiplique por ' + n + '.', explicacao: N + ' ÷ ' + d + ' = ' + k + ' e ' + k + ' × ' + n + ' = ' + (k * n) + '.' }; },
    function (U) { const [a, b] = U.pick([[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5], [1, 4]]), k = U.ri(2, 6);
      return { tipo: 'numero', enunciado: 'Complete para que as frações sejam equivalentes: **' + a + '/' + b + ' = ?/' + (b * k) + '**', resposta: a * k, dica: 'Veja por quanto o denominador foi multiplicado.', explicacao: b + ' × ' + k + ' = ' + (b * k) + ', então ' + a + ' × ' + k + ' = ' + (a * k) + '.' }; },
    function (U) { const p = U.pick([10, 25, 50, 75]), N = U.ri(1, 10) * 20, r = N * p / 100;
      return { tipo: 'numero', enunciado: 'Quanto é **' + p + '%** de **' + N + '**?', resposta: r, dica: p === 10 ? '10% é 1/10.' : p === 25 ? '25% é 1/4.' : p === 50 ? '50% é a metade.' : '75% é 3/4.', explicacao: p + '% de ' + N + ' = ' + r + '.' }; }
  ] });

CAP({ id: 'm5-decimais', disciplina: 'Matemática', ano: 5, emoji: '🪙', titulo: 'Números decimais e operações', tema: 'Dinheiro e medidas',
  habilidades: ['EF05MA02', 'EF05MA07', 'EF05MA08'],
  resumo: ['No número decimal, a **vírgula** separa a parte inteira da parte menor que 1: 3,25.', 'Casas: décimos (0,1), centésimos (0,01).', 'Para somar e subtrair, **alinhe as vírgulas**.', 'Para multiplicar por natural, multiplique como se não tivesse vírgula e depois coloque a vírgula.'],
  teoria: [
    { emoji: '🔢', titulo: 'Lendo e comparando decimais', texto: ['Em **3,25**, o 3 é a parte inteira; o 2 vale **2 décimos** (0,2) e o 5 vale **5 centésimos** (0,05).', 'Para comparar, olhe primeiro a parte inteira e depois cada casa da esquerda para a direita. **0,7 é maior que 0,65**, pois 7 décimos é mais que 6 décimos. Zeros à direita não mudam o valor: 0,5 = 0,50.'] },
    { emoji: '➕', titulo: 'Somar e subtrair', texto: ['Armamos a conta **alinhando as vírgulas** (décimos embaixo de décimos). Depois somamos ou subtraímos como nos naturais e mantemos a vírgula na mesma coluna.', 'Ex.: 4,6 + 2,75: escreva 4,60 + 2,75 = **7,35**.'],
      exemplo: { enunciado: 'Você tem R$ 12,50 e gasta R$ 4,80. Quanto sobra?', passos: ['Alinhe as vírgulas: 12,50 − 4,80.', 'Subtraímos: 12,50 − 4,80 = 7,70.', 'Sobram **R$ 7,70**.'] } },
    { emoji: '✖️', titulo: 'Multiplicar e dividir por natural', texto: ['**Multiplicar:** 2,4 × 3 → faça 24 × 3 = 72 e coloque a vírgula com a mesma quantidade de casas de 2,4 (uma): **7,2**.', '**Dividir:** 7,5 ÷ 5 = **1,5**. Divida normalmente e mantenha a vírgula alinhada.'] }
  ],
  questoes: [
    QM('d1', 'Qual é o maior número?', ['0,6', '0,59', '0,058', '0,5'], 0, 'Compare décimo a décimo.', '0,6 = 0,60 é o maior.'),
    QM('d2', 'No número 5,38, o algarismo 3 vale:', ['3 unidades', '3 décimos', '3 centésimos', '3 dezenas'], 1, 'É a primeira casa depois da vírgula.', 'Primeira casa decimal: décimos.'),
    QM('d3', 'Qual número é igual a 0,5?', ['0,05', '0,50', '5,0', '0,005'], 1, 'Zero à direita não muda o valor.', '0,5 = 0,50.'),
    QM('d4', 'Escreva em forma decimal: 3/10', ['0,3', '3,10', '0,03', '30,0'], 0, 'Um décimo é 0,1.', '3/10 = 0,3.'),
    QM('d5', 'Qual conta está armada do jeito certo para somar 4,6 + 2,75?', ['alinhando as vírgulas', 'alinhando o último algarismo de cada número', 'ignorando a vírgula', 'só somando as partes inteiras'], 0, 'As casas devem coincidir.', 'Alinhe as vírgulas, escrevendo 4,60 + 2,75.')
  ],
  geradores: [
    function (U) { const a = U.ri(11, 99) / 10, b = U.ri(11, 99) / 10, r = _r1(a + b);
      return { tipo: 'numero', enunciado: 'Calcule: **' + U.dec(a) + ' + ' + U.dec(b) + '**', resposta: r, dica: 'Alinhe as vírgulas.', explicacao: U.dec(a) + ' + ' + U.dec(b) + ' = ' + U.dec(r) + '.' }; },
    function (U) { let a = U.ri(30, 99) / 10, b = U.ri(11, 29) / 10; const r = _r1(a - b);
      return { tipo: 'numero', enunciado: 'Calcule: **' + U.dec(a) + ' − ' + U.dec(b) + '**', resposta: r, dica: 'Alinhe as vírgulas e subtraia.', explicacao: U.dec(a) + ' − ' + U.dec(b) + ' = ' + U.dec(r) + '.' }; },
    function (U) { const a = U.ri(11, 59) / 10, n = U.ri(2, 9), r = _r1(a * n);
      return { tipo: 'numero', enunciado: 'Cada ingresso custa R$ **' + U.dec(a) + '**. Quanto custam **' + n + '** ingressos? (em reais)', resposta: r, dica: 'Multiplique ' + U.dec(a) + ' por ' + n + '.', explicacao: U.dec(a) + ' × ' + n + ' = ' + U.dec(r) + '.' }; },
    function (U) { const n = U.ri(2, 9), q = U.ri(11, 60) / 10, a = _r1(q * n);
      return { tipo: 'numero', enunciado: 'Dividindo **' + U.dec(a) + '** igualmente entre **' + n + '** pessoas, quanto cada uma recebe?', resposta: q, dica: 'Divida ' + U.dec(a) + ' por ' + n + '.', explicacao: U.dec(a) + ' ÷ ' + n + ' = ' + U.dec(q) + '.' }; }
  ] });

CAP({ id: 'm5-geom', disciplina: 'Matemática', ano: 5, emoji: '📐', titulo: 'Perímetro, área e figuras', tema: 'O campo de futebol',
  habilidades: ['EF05MA17', 'EF05MA19', 'EF05MA20'],
  resumo: ['**Perímetro** = soma de todos os lados (o contorno).', '**Área** = quanto de superfície a figura cobre. Retângulo: **base × altura**.', 'Perímetro e área são coisas diferentes: figuras com o mesmo perímetro podem ter áreas diferentes.', '1 m = 100 cm · 1 km = 1000 m · 1 kg = 1000 g · 1 L = 1000 mL.'],
  teoria: [
    { emoji: '🔷', titulo: 'Polígonos', texto: ['**Polígonos** são figuras fechadas feitas só com lados retos. Pelo número de lados: **triângulo** (3), **quadrilátero** (4), **pentágono** (5), **hexágono** (6), **octógono** (8).', 'Os **vértices** são os cantos e os **ângulos** estão neles. Um **quadrado** tem 4 lados iguais e 4 ângulos retos; o **retângulo** tem os lados opostos iguais e 4 ângulos retos.'] },
    { emoji: '🧵', titulo: 'Perímetro', texto: ['Perímetro é o **contorno** da figura: some todos os lados. Se você der uma volta no campo, anda o perímetro.', 'Retângulo com lados a e b: perímetro = **2 × (a + b)**. Quadrado de lado L: **4 × L**.'],
      exemplo: { enunciado: 'Um campo retangular tem **40 m** por **25 m**. Qual é o perímetro?', passos: ['Soma dos lados diferentes: 40 + 25 = 65.', 'Como são dois de cada: 2 × 65 = 130.', 'Perímetro = **130 m**.'] } },
    { emoji: '🟩', titulo: 'Área', texto: ['Área é a **superfície coberta**. No retângulo: **base × altura**, medida em m², cm² etc. Um quadrado de 1 cm de lado tem 1 cm².', '**Cuidado:** o mesmo perímetro pode dar áreas diferentes. Um retângulo 1×7 e outro 3×5 têm perímetro 16, mas áreas **7** e **15**.'],
      exemplo: { enunciado: 'Qual é a área de um retângulo de **6 cm** por **4 cm**?', passos: ['Área = base × altura.', '6 × 4 = 24.', 'Área = **24 cm²**.'] } }
  ],
  questoes: [
    QM('g1', 'Quantos lados tem um hexágono?', ['5', '6', '7', '8'], 1, '“Hexa” = seis.', 'Hexágono tem 6 lados.'),
    QM('g2', 'Quantos ângulos retos tem um retângulo?', ['2', '3', '4', '0'], 2, 'Todos os cantos são retos.', 'Retângulo tem 4 ângulos retos.'),
    QM('g3', 'Quanto é 3 m em centímetros?', ['30 cm', '300 cm', '3000 cm', '3 cm'], 1, '1 m = 100 cm.', '3 × 100 = 300 cm.'),
    QM('g4', 'Retângulos de 1×7 e 3×5 têm o mesmo perímetro (16). As áreas são:', ['iguais', '7 e 15', '8 e 8', '16 e 16'], 1, 'Faça base × altura de cada um.', '1×7 = 7 e 3×5 = 15: perímetro igual não garante área igual.'),
    QM('g5', 'A área mede:', ['o contorno da figura', 'a superfície que a figura cobre', 'a altura', 'a soma dos ângulos'], 1, 'Pense em cobrir o chão com ladrilhos.', 'A área é a superfície coberta.')
  ],
  geradores: [
    function (U) { const a = U.ri(3, 20), b = U.ri(2, 15);
      return { tipo: 'numero', enunciado: 'Um campo retangular mede **' + a + ' m** por **' + b + ' m**. Qual é o **perímetro** (em m)?', resposta: 2 * (a + b), dica: '2 × (' + a + ' + ' + b + ').', explicacao: '2 × (' + a + ' + ' + b + ') = ' + (2 * (a + b)) + ' m.' }; },
    function (U) { const a = U.ri(3, 15), b = U.ri(2, 12);
      return { tipo: 'numero', enunciado: 'Um retângulo mede **' + a + ' cm** por **' + b + ' cm**. Qual é a **área** (em cm²)?', resposta: a * b, dica: 'Base × altura.', explicacao: a + ' × ' + b + ' = ' + (a * b) + ' cm².' }; },
    function (U) { const L = U.ri(2, 15);
      return { tipo: 'numero', enunciado: 'Um quadrado tem lado **' + L + ' cm**. Qual é o **perímetro** (em cm)?', resposta: 4 * L, dica: 'Quatro lados iguais.', explicacao: '4 × ' + L + ' = ' + (4 * L) + ' cm.' }; },
    function (U) { const a = U.ri(3, 12), b = U.ri(2, 9);
      return { tipo: 'numero', enunciado: 'A área de um retângulo é **' + (a * b) + ' cm²** e a base mede **' + a + ' cm**. Quanto mede a altura (em cm)?', resposta: b, dica: 'Área ÷ base.', explicacao: (a * b) + ' ÷ ' + a + ' = ' + b + ' cm.' }; }
  ] });
