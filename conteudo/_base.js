/* Ajudantes para escrever capítulos de forma compacta. As questões são ORIGINAIS (não copiadas de livros). */
(function (w) {
  'use strict';
  w.CAPITULOS = w.CAPITULOS || [];
  w.CAP = (c) => { (c.questoes || []).forEach((q) => { q.id = c.id + ':' + q.id; }); c.livro = c.livro || 'BNCC · base inicial (completar com o livro)'; w.CAPITULOS.push(c); };
  // Múltipla escolha: QM(id, enunciado, [opções], índiceCorreto, dica, explicação)
  w.QM = (id, enunciado, opcoes, resposta, dica, explicacao) => ({ id, tipo: 'multipla', enunciado, opcoes, resposta, dica, explicacao });
  // Resposta numérica: QN(id, enunciado, resposta, dica, explicação)
  w.QN = (id, enunciado, resposta, dica, explicacao) => ({ id, tipo: 'numero', enunciado, resposta, dica, explicacao });
})(window);
