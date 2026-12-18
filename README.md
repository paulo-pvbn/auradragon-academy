# Aura Dragon Academy — Matemática e Ciências (5º e 7º ano)

Site de treino diário (30 min) em formato de batalha: guerreiro com aura, formas, monstros e chute especial. HTML, CSS e JS puros, sem instalação. Funciona no GitHub Pages.

## Como a criança usa
1. Chega da escola, abre o site e escolhe o capítulo do dia.
2. Lê o aquecimento (30 s) e começa o treino.
3. Rodadas de 5 questões, uma por vez, com dica na primeira errada.
4. Ao fim de cada rodada: placar, pausa opcional de 1 min, próxima rodada.
5. Aos 30 min o site sugere encerrar.

Pensado para TDAH: uma coisa por tela, feedback imediato, erro sem punição, pausa automática se ficar parado, modo calmo (sem animações) e som desligado por padrão.

## Como adicionar um capítulo do livro
1. Copie `conteudo/cap01-inteiros.js` para `conteudo/cap03-nome.js`.
2. Troque `id`, `titulo`, `emoji`, `tema`, `livro` (páginas) e `habilidades` (códigos da BNCC).
3. Preencha `resumo` (3 a 5 frases curtas) e `questoes` (fixas, com `pagina` se quiser).
4. Opcional: `geradores` criam questões novas sem fim (veja os exemplos).
5. Inclua uma linha `<script src="conteudo/cap03-nome.js"></script>` no `index.html`, antes de `js/app.js`.

Tipos de questão: `multipla` (opcoes + índice da resposta) e `numero` (resposta numérica).

## Publicar no GitHub Pages
Repositório → Settings → Pages → Source: "Deploy from a branch" → branch `main`, pasta `/ (root)` → Save.
O endereço fica `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Atenção com direitos autorais
O GitHub Pages é público. Não publique páginas escaneadas nem textos/exercícios copiados do livro didático. Use as páginas só para guiar o conteúdo, escreva questões próprias e indique apenas o número da página.

## Privacidade
O progresso fica só no navegador do aparelho (localStorage). Nada é enviado a servidor. A "Área dos pais" permite exportar e importar o progresso.

## Conteúdo-base (BNCC) e como completar com o livro

Os capítulos em `conteudo/` (`mat5.js`, `mat7.js`, `cien5.js`, `cien7.js`, mais `cap01`/`cap02`) são uma **base inicial** escrita a partir
das habilidades da BNCC (descritas com palavras próprias, com os códigos em `habilidades`). As questões são originais.
Quando as páginas do livro chegarem, ajustamos cada capítulo: `livro` recebe as páginas e as questões são refeitas no mesmo estilo.

Modelo de um capítulo (use `CAP({...})`, `QM(...)` e `QN(...)` de `conteudo/_base.js`):
`id, disciplina ('Matemática'|'Ciências'), ano (5|7), titulo, emoji, tema, habilidades[], resumo[], teoria[], questoes[], geradores[]`.
Capítulos de Ciências podem ter só `questoes` (mínimo 10, para o simulado). Novo arquivo? Inclua o `<script>` em `index.html` antes de `js/app.js`.

## Galeria do Ki e Baú do Ki

- **Galeria** (`js/loja.js`): 12 camisas, 12 auras, 12 bolas, 12 poderes. Trocados por 💎 ganhos nos simulados.
- **Baú do Ki** (lootbox positiva, em `js/app.js`): ganho **só estudando** (teoria, simulado ≥ 70%, superar a melhor nota, missão de 30 min), no máximo 3 por dia.
  Todo baú traz um **Cartão de Curiosidade** (`js/cartas.js`); chances visíveis (60/32/8%), garantia de item novo a cada 5 baús, repetidos viram 💎.
  Sem dinheiro, sem contagem regressiva, sem perda.

## Perfis e senha dos pais

Cada criança tem um perfil (guerreiro, XP, galeria, baús). Trocar de perfil é livre (botões no topo da tela inicial).
**Criar perfil, Área dos pais, trocar senha e apagar perfil** pedem a senha dos pais (4 a 6 números, criada na primeira vez).
É uma trava simples, só para a criança não mexer; os dados ficam neste navegador. Esqueceu a senha? Apague o item `arena-ki-perfis` nos dados do site.

## Área dos pais (gestão por criança)

Abas por criança, ano escolar editável (5º/7º), 8 KPIs (tempo hoje, média/dia, dias com meta, sequência, acerto de 1ª tentativa, nota média dos simulados, teorias concluídas, capítulos dominados), pontos de atenção com próxima lição sugerida, gráfico de 14 dias, desempenho por disciplina e tabela por capítulo com situação (Dominado / Em andamento / Atenção / Não iniciado).

## Visual em 3D (só entrada e batalha)

`js/fx3d.js` + bloco final do `style.css`: cenário com perspectiva e parallax, câmera que treme/zoom, partículas de ki, poder especial em 3 tempos (carga, raio, explosão; toque no anel na hora certa = golpe perfeito, +5 XP, sem punição). A entrada tem brasas e o herói inclina em 3D. O simulado (`body.emprova`) fica sem efeito algum, e o Modo calmo desliga tudo.

## Sequência de etapas e prêmios do Baú

Em cada capítulo: **teoria → batalha → simulado**. A batalha abre depois da teoria; o simulado abre depois de pelo menos uma rodada de batalha (quem já tinha progresso antes continua liberado). O Baú do Ki dá só prêmios reais (itens da Galeria, 💎 e ⚡ Recarga de Ki). Os cartões "Você sabia?" agora fazem parte da teoria, no fim de cada capítulo, e não são mais coleção nem prêmio.
