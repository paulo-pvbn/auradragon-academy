/* Curiosidades "Você sabia?": aparecem ao fim da teoria de cada capítulo (conteúdo, não prêmio). Textos originais e curtos. */
(function () {
  'use strict';
  window.Cartas = [
    { id: 'm5-zero', disc: 'Matemática', ano: 5, emoji: '0️⃣', titulo: 'O poder do zero', texto: 'O zero marca uma casa vazia no sistema decimal. Sem ele, 105 e 15 seriam confundidos!' },
    { id: 'm5-fracao', disc: 'Matemática', ano: 5, emoji: '🍕', titulo: 'Metade e quarto', texto: 'Dividir uma pizza em 4 partes iguais faz cada pedaço valer 1/4. Dois pedaços são 2/4, que é o mesmo que 1/2.' },
    { id: 'm5-retangulo', disc: 'Matemática', ano: 5, emoji: '📐', titulo: 'O retângulo', texto: 'No retângulo, os lados opostos têm o mesmo tamanho e todos os cantos são ângulos retos, de 90°.' },
    { id: 'm5-tempo', disc: 'Matemática', ano: 5, emoji: '🕐', titulo: 'Por que 60?', texto: 'Uma hora tem 60 minutos e um minuto tem 60 segundos. Esse jeito de contar o tempo vem de povos antigos da Mesopotâmia, que contavam de 60 em 60.' },
    { id: 'm5-percent', disc: 'Matemática', ano: 5, emoji: '💯', titulo: 'Por cento', texto: '“Por cento” quer dizer “de cada cem”. Então 50% é a metade e 25% é um quarto.' },
    { id: 'm5-virgula', disc: 'Matemática', ano: 5, emoji: '🪙', titulo: 'Vírgula ou ponto?', texto: 'No Brasil usamos vírgula para separar os reais dos centavos: R$ 2,50. Em outros países se usa o ponto.' },
    { id: 'm7-negativos', disc: 'Matemática', ano: 7, emoji: '➖', titulo: 'Números negativos', texto: 'Há mais de dois mil anos, livros de matemática da China já usavam números negativos para falar de dívidas e perdas.' },
    { id: 'm7-triangulo', disc: 'Matemática', ano: 7, emoji: '🔺', titulo: 'O triângulo firme', texto: 'Um triângulo com lados fixos não se deforma. Por isso ele aparece em pontes, torres e telhados.' },
    { id: 'm7-pi', disc: 'Matemática', ano: 7, emoji: '🥧', titulo: 'O número pi', texto: 'Em qualquer círculo, o comprimento da circunferência dividido pelo diâmetro dá o mesmo número: pi, perto de 3,14.' },
    { id: 'm7-balanca', disc: 'Matemática', ano: 7, emoji: '⚖️', titulo: 'Equação é balança', texto: 'Uma equação é como uma balança em equilíbrio: o que você faz de um lado, precisa fazer do outro.' },
    { id: 'm7-media', disc: 'Matemática', ano: 7, emoji: '📊', titulo: 'A média', texto: 'A média resume vários números em um só: some tudo e divida pela quantidade. Notas 6, 8 e 10 dão média 8.' },
    { id: 'm7-sinal', disc: 'Matemática', ano: 7, emoji: '🔄', titulo: 'Virar o sinal', texto: 'Multiplicar um número por −1 troca o seu sinal: é como virar para o outro lado do zero na reta numérica.' },
    { id: 'c5-corpo-agua', disc: 'Ciências', ano: 5, emoji: '💧', titulo: 'Gente é feita de água', texto: 'Mais da metade do corpo de um adulto é água. Por isso beber água é tão importante.' },
    { id: 'c5-lua', disc: 'Ciências', ano: 5, emoji: '🌙', titulo: 'Lua sem lâmpada', texto: 'A Lua não tem luz própria. Ela brilha porque reflete a luz do Sol.' },
    { id: 'c5-pulmao', disc: 'Ciências', ano: 5, emoji: '🫁', titulo: 'Bolsinhas de ar', texto: 'Os pulmões têm milhões de bolsinhas minúsculas, os alvéolos, onde o oxigênio passa para o sangue.' },
    { id: 'c5-coracao', disc: 'Ciências', ano: 5, emoji: '❤️', titulo: 'Coração incansável', texto: 'Em repouso, o coração de um adulto bate cerca de 60 a 100 vezes por minuto, sem parar nem quando você dorme.' },
    { id: 'c5-chuva', disc: 'Ciências', ano: 5, emoji: '🌧️', titulo: 'Água reciclada', texto: 'A água da chuva de hoje pode já ter passado por rios, mares e nuvens muitas vezes. A natureza recicla a água!' },
    { id: 'c5-sol', disc: 'Ciências', ano: 5, emoji: '⭐', titulo: 'O Sol é uma estrela', texto: 'O Sol é uma estrela como as outras do céu. Ele parece enorme só porque está muito mais perto de nós.' },
    { id: 'c7-calor', disc: 'Ciências', ano: 7, emoji: '🔥', titulo: 'Calor no vazio', texto: 'O calor do Sol viaja pelo espaço vazio e chega até nós por irradiação. Ele não precisa de ar para passar.' },
    { id: 'c7-placas', disc: 'Ciências', ano: 7, emoji: '🌋', titulo: 'Placas em movimento', texto: 'A crosta da Terra é dividida em grandes placas que se movem bem devagar, uns poucos centímetros por ano.' },
    { id: 'c7-continentes', disc: 'Ciências', ano: 7, emoji: '🧩', titulo: 'Quebra-cabeça', texto: 'A costa da América do Sul e a da África parecem peças de quebra-cabeça porque esses continentes já estiveram unidos.' },
    { id: 'c7-vacina', disc: 'Ciências', ano: 7, emoji: '💉', titulo: 'Treino de defesa', texto: 'A vacina mostra ao corpo uma versão inofensiva de um microrganismo, para ele aprender a se defender antes de encontrar o verdadeiro.' },
    { id: 'c7-amazonia', disc: 'Ciências', ano: 7, emoji: '🌳', titulo: 'Gigante verde', texto: 'A Amazônia é a maior floresta tropical do planeta e abriga uma variedade enorme de plantas e animais.' },
    { id: 'c7-venus', disc: 'Ciências', ano: 7, emoji: '🪐', titulo: 'Vênus, o forno', texto: 'Vênus tem uma atmosfera cheia de gás carbônico e é o planeta mais quente do Sistema Solar, mais até que Mercúrio.' }
  ];
})();
