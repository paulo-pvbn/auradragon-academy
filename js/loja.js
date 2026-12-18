/* Galeria do Ki: itens originais que a criança troca por Cristais de Ki (💎), ganhos nos simulados. */
(function () {
  'use strict';
  const P = window.Personagens;
  const CATS = [
    { id: 'cor', nome: 'Camisas', emoji: '👕', dica: 'Mude a cor da camisa do seu guerreiro.' },
    { id: 'aura', nome: 'Auras', emoji: '✨', dica: 'A aura é a chama de energia em volta do guerreiro.' },
    { id: 'bola', nome: 'Bolas', emoji: '⚽', dica: 'A bola de Ki é o seu ataque normal.' },
    { id: 'poder', nome: 'Poderes', emoji: '💥', dica: 'O poder especial sai quando o Ki chega a 100%.' }
  ];
  const ITENS = [
    { id: 'cor-rosa', cat: 'cor', nome: 'Camisa Chiclete', custo: 8, key: 'rosa', cor: '#ff5fb3', num: '#3a0020', desc: 'Rosa forte. Dá para ver de longe no campo!' },
    { id: 'cor-laranja', cat: 'cor', nome: 'Camisa Pôr do Sol', custo: 8, key: 'laranja', cor: '#ff8a1a', num: '#2b1300', desc: 'A cor do fim de tarde depois de um golaço.' },
    { id: 'cor-roxo', cat: 'cor', nome: 'Camisa Galáxia', custo: 12, key: 'roxo', cor: '#9b5cff', num: '#fff', desc: 'Roxo profundo, como o céu antes das estrelas.' },
    { id: 'cor-preto', cat: 'cor', nome: 'Camisa Sombra', custo: 15, key: 'preto', cor: '#2b2f3a', num: '#fff', desc: 'O time que ninguém vê chegar.' },
    { id: 'cor-branco', cat: 'cor', nome: 'Camisa Neve', custo: 15, key: 'branco', cor: '#f1f4ff', num: '#0d1530', desc: 'Branca e limpa, de quem joga com calma.' },
    { id: 'cor-ouro', cat: 'cor', nome: 'Camisa de Campeão', custo: 25, key: 'ouro', cor: '#e5b100', num: '#2b1d00', desc: 'Só quem treina todo dia chega até ela.' },
    { id: 'cor-ciano', cat: 'cor', nome: 'Camisa Piscina', custo: 8, key: 'ciano', cor: '#19c7d6', num: '#012a30', desc: 'Azul-turquesa de dia de verão.' },
    { id: 'cor-vinho', cat: 'cor', nome: 'Camisa Vinho', custo: 12, key: 'vinho', cor: '#a0203f', num: '#fff', desc: 'Vermelho escuro, de time tradicional.' },
    { id: 'aura-rubi', cat: 'aura', nome: 'Aura Rubi', custo: 12, cor: '#ff3b5c', desc: 'O fogo de quem não desiste.' },
    { id: 'aura-esmeralda', cat: 'aura', nome: 'Aura Esmeralda', custo: 12, cor: '#2de0a0', desc: 'Energia verde e tranquila, boa para a concentração.' },
    { id: 'aura-safira', cat: 'aura', nome: 'Aura Safira', custo: 12, cor: '#4aa8ff', desc: 'Azul brilhante como a água de uma piscina.' },
    { id: 'aura-sakura', cat: 'aura', nome: 'Aura Sakura', custo: 15, cor: '#ff7ad9', desc: 'Pétalas de energia cor-de-rosa.' },
    { id: 'aura-solar', cat: 'aura', nome: 'Aura Solar', custo: 20, cor: '#ffe14d', desc: 'Brilha como o sol do meio-dia.' },
    { id: 'aura-vazio', cat: 'aura', nome: 'Aura do Vazio', custo: 25, cor: '#b07bff', desc: 'Misteriosa. Parece vir de outra dimensão.' },
    { id: 'aura-gelo', cat: 'aura', nome: 'Aura Gelo', custo: 12, cor: '#9be7ff', desc: 'Fria e calma. Ótima para provas difíceis.' },
    { id: 'aura-lava', cat: 'aura', nome: 'Aura Lava', custo: 15, cor: '#ff7a1a', desc: 'Quente e borbulhante, direto do vulcão.' },
    { id: 'aura-neon', cat: 'aura', nome: 'Aura Neon', custo: 15, cor: '#7dff3a', desc: 'Brilha no escuro como um bastão de luz.' },
    { id: 'aura-noite', cat: 'aura', nome: 'Aura da Noite', custo: 20, cor: '#5b6cff', desc: 'Azul-marinho com cara de céu estrelado.' },
    { id: 'aura-ouro', cat: 'aura', nome: 'Aura Dourada', custo: 30, cor: '#ffc83d', desc: 'Para quem já virou lenda do estudo.' },
    { id: 'bola-padrao', cat: 'bola', nome: 'Bola Clássica', custo: 0, glow: null, core: '#fff', desc: 'A bola de Ki de todo guerreiro. Já é sua!' },
    { id: 'bola-fogo', cat: 'bola', nome: 'Bola de Fogo', custo: 10, glow: '#ff7a1a', core: '#ffe08a', desc: 'Deixa um rastro quente por onde passa.' },
    { id: 'bola-gelo', cat: 'bola', nome: 'Bola Gelada', custo: 10, glow: '#7fe3ff', core: '#e8fbff', desc: 'Fria como sorvete, rápida como um raio.' },
    { id: 'bola-raio', cat: 'bola', nome: 'Bola Elétrica', custo: 15, glow: '#fff23d', core: '#fffbd0', desc: 'Faz faíscas ao tocar no monstro.' },
    { id: 'bola-galaxia', cat: 'bola', nome: 'Bola Galáxia', custo: 20, glow: '#b07bff', core: '#f0e3ff', desc: 'Tem um pedacinho do espaço dentro.' },
    { id: 'bola-ouro', cat: 'bola', nome: 'Bola Dourada', custo: 25, glow: '#ffc83d', core: '#fff6c8', desc: 'Só craques de verdade têm uma.' },
    { id: 'bola-sakura', cat: 'bola', nome: 'Bola Sakura', custo: 12, glow: '#ff7ad9', core: '#ffe3f5', desc: 'Doce como pétala, forte como um chute.' },
    { id: 'bola-esmeralda', cat: 'bola', nome: 'Bola Esmeralda', custo: 12, glow: '#2de0a0', core: '#d8fff0', desc: 'Verde calma, mira certeira.' },
    { id: 'bola-lava', cat: 'bola', nome: 'Bola de Lava', custo: 15, glow: '#ff3b1a', core: '#ffd0a0', desc: 'Direto do vulcão para a rede.' },
    { id: 'bola-neon', cat: 'bola', nome: 'Bola Neon', custo: 15, glow: '#7dff3a', core: '#efffd6', desc: 'Brilha mesmo no escuro.' },
    { id: 'bola-eclipse', cat: 'bola', nome: 'Bola Eclipse', custo: 20, glow: '#5b6cff', core: '#c9d1ff', desc: 'Um sol escondido atrás da lua.' },
    { id: 'bola-cristal', cat: 'bola', nome: 'Bola de Cristal', custo: 20, glow: '#bdefff', core: '#8fe8ff', desc: 'Transparente como gelo recém-feito.' },
    { id: 'poder-padrao', cat: 'poder', nome: 'Chute Meteoro', custo: 0, glow: '#ff8a1a', trail: '#ffb347', desc: 'O chute especial de fogo. Já é seu!' },
    { id: 'poder-cometa', cat: 'poder', nome: 'Cometa Azul', custo: 20, glow: '#38b6ff', trail: '#9be7ff', desc: 'Corta o campo com uma cauda de gelo.' },
    { id: 'poder-furacao', cat: 'poder', nome: 'Furacão Verde', custo: 20, glow: '#2ecc71', trail: '#9bffc0', desc: 'Gira tão rápido que ninguém acompanha.' },
    { id: 'poder-estrela', cat: 'poder', nome: 'Estrela Cadente', custo: 30, glow: '#c07bff', trail: '#e9d3ff', desc: 'Faça um pedido e chute junto.' },
    { id: 'poder-aurora', cat: 'poder', nome: 'Aurora Boreal', custo: 35, glow: '#2de0a0', trail: '#bfffe6', desc: 'Luzes verdes dançando atrás do chute.' },
    { id: 'poder-sol', cat: 'poder', nome: 'Sol Supremo', custo: 40, glow: '#ffd23d', trail: '#fff3a0', desc: 'O chute mais brilhante da galáxia.' },
    { id: 'poder-rubi', cat: 'poder', nome: 'Raio Rubi', custo: 20, glow: '#ff3b5c', trail: '#ffb3c0', desc: 'Um raio vermelho cortando o gramado.' },
    { id: 'poder-mare', cat: 'poder', nome: 'Maré Alta', custo: 25, glow: '#1f8fff', trail: '#a8d8ff', desc: 'Uma onda de energia que varre o campo.' },
    { id: 'poder-sakura', cat: 'poder', nome: 'Sakura Veloz', custo: 25, glow: '#ff7ad9', trail: '#ffd3f2', desc: 'Pétalas de energia dançando atrás da bola.' },
    { id: 'poder-neon', cat: 'poder', nome: 'Tempestade Neon', custo: 30, glow: '#7dff3a', trail: '#d6ffb0', desc: 'Faíscas verdes por todo lado.' },
    { id: 'poder-eclipse', cat: 'poder', nome: 'Eclipse Total', custo: 35, glow: '#5b6cff', trail: '#c5ccff', desc: 'O dia escurece por um instante.' },
    { id: 'poder-vulcao', cat: 'poder', nome: 'Vulcão', custo: 40, glow: '#ff4a1a', trail: '#ffb38a', desc: 'Explode de energia quente no gol.' }
  ];
  const mapa = {}; ITENS.forEach((i) => { mapa[i.id] = i; });
  ITENS.filter((i) => i.cat === 'cor').forEach((i) => { P.CORES[i.key] = i.cor; P.NUM[i.key] = i.num; });

  /* Desenho do projétil centrado em (0,0): bola normal e chute especial */
  function bolaSvg(it, auraPadrao) {
    const g = (it && it.glow) || auraPadrao || '#8fd3ff', c = (it && it.core) || '#fff';
    return '<circle r="18" fill="' + g + '" opacity=".5" class="pglow"/><circle r="9" fill="' + c + '"/>';
  }
  function poderSvg(it) {
    const g = (it && it.glow) || '#ff8a1a', t = (it && it.trail) || '#ffb347';
    return '<g class="spin"><circle r="20" fill="' + g + '" opacity=".5" class="pglow"/><path d="M-30,0 Q-60,-8 -90,0 Q-60,8 -30,0Z" fill="' + t + '" opacity=".8"/>' +
      '<circle r="13" fill="#fff" stroke="#222" stroke-width="2"/><polygon points="0,-6 6,-2 4,5 -4,5 -6,-2" fill="#222"/>' +
      '<path d="M0,-6 V-13 M6,-2 L12,-5 M4,5 L8,11 M-4,5 L-8,11 M-6,-2 L-12,-5" stroke="#222" stroke-width="1.5"/></g>';
  }
  window.Loja = { CATS, ITENS, item: (id) => mapa[id] || null, bolaSvg, poderSvg };
})();
