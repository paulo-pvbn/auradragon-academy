/* Ciências · 5º ano — base inicial BNCC (EF05CI02, 04, 06, 07, 11, 12). Questões originais. */
CAP({ id: 'c5-agua', disciplina: 'Ciências', ano: 5, emoji: '💧', titulo: 'O ciclo da água', tema: 'A água que nunca para',
  habilidades: ['EF05CI02', 'EF05CI04'],
  resumo: ['A água muda de estado: **sólido** (gelo), **líquido** e **gasoso** (vapor).', 'Ciclo: **evaporação → condensação → precipitação → infiltração/escoamento**.', 'O Sol é a energia que move o ciclo.', 'Usar a água com consciência evita desperdício.'],
  teoria: [
    { emoji: '🧊', titulo: 'Os três estados da água', texto: ['A água pode estar **sólida** (gelo), **líquida** (a que bebemos) ou **gasosa** (vapor de água).', 'Quando **esquentamos**, o gelo **derrete** (fusão) e a água líquida **evapora** (vira vapor). Quando **esfriamos**, o vapor **condensa** (vira gotinhas) e a água líquida **congela** (solidificação).'],
      exemplo: { enunciado: 'Uma poça de água some num dia de sol. O que aconteceu?', passos: ['A água estava líquida e o Sol esquentou.', 'Ao esquentar, a água líquida vira vapor.', 'Isso se chama **evaporação**: a água não sumiu, foi para o ar.'] } },
    { emoji: '☁️', titulo: 'O caminho da água na natureza', texto: ['1) O Sol aquece rios, lagos e mares e a água **evapora**.', '2) No alto faz frio: o vapor **condensa** e forma as **nuvens**.', '3) As gotas ficam pesadas e caem: **precipitação** (chuva, granizo, neve).', '4) A água **escorre** para rios e mares ou **se infiltra** no solo. E tudo recomeça!', 'Plantas também devolvem água ao ar, pelas folhas.'] },
    { emoji: '🌱', titulo: 'Cuidar da água e das matas', texto: ['A **vegetação** protege o solo, ajuda a água a se infiltrar e mantém as nascentes e os rios limpos. Sem mata, a terra pode ser levada pela chuva para dentro dos rios.', 'Usamos água para beber, cozinhar, higiene, plantar e produzir energia. Para **economizar**: fechar a torneira ao escovar os dentes, consertar vazamentos e reaproveitar água quando possível.'] }
  ],
  questoes: [
    QM('a1', 'Quando a água líquida vira vapor, o nome é:', ['condensação', 'evaporação', 'solidificação', 'precipitação'], 1, 'Pense na poça que seca ao Sol.', 'Líquido → gasoso é evaporação.'),
    QM('a2', 'O gelo derretendo é a passagem do estado:', ['líquido para gasoso', 'gasoso para líquido', 'sólido para líquido', 'líquido para sólido'], 2, 'Gelo é sólido.', 'Gelo (sólido) vira água (líquido): fusão.'),
    QM('a3', 'Como se formam as nuvens?', ['O vapor esfria e condensa em gotinhas', 'A fumaça sobe do chão', 'O gelo sobe do mar', 'As plantas fabricam as nuvens'], 0, 'No alto, o ar é frio.', 'O vapor de água esfria no alto e condensa em minúsculas gotas.'),
    QM('a4', 'Chuva, granizo e neve são exemplos de:', ['evaporação', 'precipitação', 'infiltração', 'fusão'], 1, 'É a água caindo das nuvens.', 'Água que cai das nuvens é precipitação.'),
    QM('a5', 'Qual é a fonte de energia que move o ciclo da água?', ['A Lua', 'O vento', 'O Sol', 'Os rios'], 2, 'Ele esquenta a água dos mares.', 'O calor do Sol faz a água evaporar e mantém o ciclo.'),
    QM('a6', 'A água que cai na terra e entra no solo está se:', ['evaporando', 'condensando', 'infiltrando', 'congelando'], 2, 'Ela “entra” no chão.', 'Entrar no solo é infiltração.'),
    QM('a7', 'Por que a vegetação ajuda a proteger rios e nascentes?', ['Porque seca a água', 'Porque segura o solo e ajuda a água a se infiltrar', 'Porque aquece a chuva', 'Porque cria mais lixo'], 1, 'Pense nas raízes.', 'As raízes seguram o solo e a mata favorece a infiltração; assim a terra não vai para os rios.'),
    QM('a8', 'Qual atitude economiza água?', ['Deixar a torneira aberta ao escovar os dentes', 'Lavar a calçada todo dia com mangueira', 'Consertar vazamentos', 'Tomar banhos bem longos'], 2, 'Escolha a que evita desperdício.', 'Consertar vazamentos evita perda de água.'),
    QM('a9', 'Gotinhas na parte de fora de um copo gelado vêm de:', ['água que atravessou o vidro', 'vapor do ar que condensou no vidro frio', 'suor do copo', 'gelo derretido por dentro'], 1, 'O vidro está frio e o ar tem vapor.', 'O vapor de água do ar esfria ao tocar o vidro frio e condensa.'),
    QM('a10', 'Colocar água líquida no congelador faz ela:', ['evaporar', 'condensar', 'solidificar', 'precipitar'], 2, 'Ela vira gelo.', 'Líquido → sólido é solidificação.')
  ], geradores: [] });

CAP({ id: 'c5-corpo', disciplina: 'Ciências', ano: 5, emoji: '🫀', titulo: 'Corpo: comer, respirar e circular', tema: 'A usina do seu corpo',
  habilidades: ['EF05CI06', 'EF05CI07'],
  resumo: ['**Digestório:** transforma o alimento em nutrientes.', '**Respiratório:** leva o gás oxigênio para o corpo e tira o gás carbônico.', '**Circulatório:** o coração bombeia o sangue, que leva nutrientes e oxigênio e recolhe resíduos.', 'Os três trabalham em equipe.'],
  teoria: [
    { emoji: '🍎', titulo: 'Sistema digestório', texto: ['O alimento passa pela **boca** (mastigação), **esôfago**, **estômago** e **intestino delgado**, onde os **nutrientes** passam para o sangue. O que sobra segue pelo intestino grosso e sai do corpo.', 'Sem digerir, os nutrientes ficam presos no alimento e o corpo não consegue usá-los.'] },
    { emoji: '🌬️', titulo: 'Sistema respiratório', texto: ['O ar entra pelo **nariz**, passa pela **traqueia** e chega aos **pulmões**. Lá, o **oxigênio** vai para o sangue e o **gás carbônico** sai do sangue e é expirado.', 'Os nutrientes precisam do oxigênio para virar energia. Por isso **digestório e respiratório** trabalham juntos na nutrição.'] },
    { emoji: '❤️', titulo: 'Sistema circulatório', texto: ['O **coração** bombeia o **sangue** por tubinhos chamados **vasos sanguíneos**. O sangue leva nutrientes e oxigênio para todas as partes do corpo e traz de volta os **resíduos** (como o gás carbônico) para serem eliminados.', 'É o “serviço de entrega” do corpo.'],
      exemplo: { enunciado: 'Como a energia do lanche chega ao músculo da perna?', passos: ['O lanche é digerido e os nutrientes passam ao sangue.', 'O oxigênio dos pulmões também entra no sangue.', 'O coração bombeia o sangue até o músculo, entregando nutrientes e oxigênio.'] } }
  ],
  questoes: [
    QM('b1', 'Onde os nutrientes passam do alimento para o sangue?', ['Na boca', 'No intestino delgado', 'Na traqueia', 'No coração'], 1, 'É a parte longa depois do estômago.', 'No intestino delgado os nutrientes são absorvidos pelo sangue.'),
    QM('b2', 'Qual órgão bombeia o sangue?', ['Pulmão', 'Estômago', 'Coração', 'Intestino'], 2, 'Ele bate sem parar.', 'O coração é o órgão que bombeia o sangue.'),
    QM('b3', 'O gás que passa dos pulmões para o sangue é o:', ['gás carbônico', 'oxigênio', 'vapor de água', 'fumaça'], 1, 'Precisamos dele para viver.', 'No pulmão o oxigênio entra no sangue.'),
    QM('b4', 'Qual caminho do ar está certo?', ['nariz → traqueia → pulmões', 'boca → esôfago → pulmões', 'nariz → estômago → pulmões', 'traqueia → nariz → pulmões'], 0, 'O ar entra pelo nariz.', 'O ar vai do nariz à traqueia e aos pulmões.'),
    QM('b5', 'O que o sangue leva para o corpo todo?', ['Só ar', 'Nutrientes e oxigênio', 'Só água', 'Só gás carbônico'], 1, 'É o serviço de entrega.', 'O sangue entrega nutrientes e oxigênio e recolhe resíduos.'),
    QM('b6', 'Por que digestório e respiratório são corresponsáveis pela nutrição?', ['Porque o primeiro dá nutrientes e o segundo dá o oxigênio que ajuda a usá-los', 'Porque os dois fazem o sangue', 'Porque os dois ficam na barriga', 'Porque os dois bombeiam o sangue'], 0, 'Um traz nutrientes, o outro traz oxigênio.', 'O corpo precisa dos nutrientes e do oxigênio para obter energia.'),
    QM('b7', 'Os tubinhos por onde o sangue circula são os:', ['vasos sanguíneos', 'brônquios', 'esôfagos', 'ossos'], 0, 'Eles têm “sanguíneo” no nome.', 'Vasos sanguíneos conduzem o sangue.'),
    QM('b8', 'O gás carbônico sai do corpo por meio do:', ['intestino', 'sistema respiratório', 'estômago', 'esôfago'], 1, 'Soltamos quando expiramos.', 'Ele é eliminado nos pulmões, na expiração.'),
    QM('b9', 'O que acontece com o alimento na boca?', ['É mastigado e misturado à saliva', 'É absorvido pelo sangue', 'Vira gás carbônico', 'Vai direto ao coração'], 0, 'É a primeira etapa da digestão.', 'A mastigação e a saliva começam a digestão.'),
    QM('b10', 'Se o sangue parasse de circular, o que faltaria às células?', ['Só sono', 'Nutrientes e oxigênio', 'Só água do mar', 'Nada'], 1, 'O sangue faz a entrega.', 'Sem circulação, nutrientes e oxigênio não chegariam às células.')
  ], geradores: [] });

CAP({ id: 'c5-ceu', disciplina: 'Ciências', ano: 5, emoji: '🌙', titulo: 'Terra, Sol e Lua', tema: 'Dia, noite e as fases da Lua',
  habilidades: ['EF05CI11', 'EF05CI12'],
  resumo: ['A Terra **gira** em torno de si (rotação) em cerca de 24 horas: isso causa dia e noite.', 'Parece que o Sol “anda” no céu, mas quem gira é a Terra.', 'As fases da Lua se repetem num ciclo de cerca de 29 a 30 dias: nova, crescente, cheia, minguante.'],
  teoria: [
    { emoji: '🌍', titulo: 'A Terra gira', texto: ['A Terra gira como um pião em torno de si mesma. Uma volta completa leva cerca de **24 horas**: é a **rotação**.', 'Metade da Terra fica virada para o Sol (é **dia**) e a outra metade fica no escuro (é **noite**). Por isso o Sol “nasce” de um lado e “se põe” do outro: **quem se move é a Terra**, e as estrelas também parecem se mover no céu pela mesma razão.'] },
    { emoji: '🌓', titulo: 'As fases da Lua', texto: ['A Lua não tem luz própria: ela **reflete a luz do Sol**. Conforme ela gira ao redor da Terra, vemos mais ou menos da parte iluminada.', 'As fases se repetem num ciclo de cerca de **29 a 30 dias**: **nova → crescente → cheia → minguante → nova**.'],
      exemplo: { enunciado: 'A Lua “mudou de forma”, ela encolheu?', passos: ['Não: a Lua tem sempre o mesmo tamanho.', 'O que muda é a parte iluminada que vemos daqui da Terra.', 'Por isso as fases se repetem em ciclo, quase todo mês.'] } },
    { emoji: '🔭', titulo: 'Observar o céu', texto: ['Para observar o céu, usamos **binóculos**, **lunetas** e **telescópios**, que ampliam o que está distante. Mapas celestes e aplicativos ajudam a achar **constelações**, que são grupos de estrelas com desenhos imaginários.', 'Registrar o que se vê (desenhos e datas) por pelo menos dois meses mostra que as fases da Lua são periódicas.'] }
  ],
  questoes: [
    QM('c1', 'O dia e a noite acontecem porque a Terra:', ['gira em torno de si mesma', 'esfria e esquenta', 'fica parada', 'se afasta do Sol toda noite'], 0, 'Pense em um pião.', 'A rotação da Terra alterna a parte iluminada pelo Sol.'),
    QM('c2', 'Uma volta completa da Terra em torno de si leva cerca de:', ['1 hora', '24 horas', '7 dias', '1 ano'], 1, 'É o tempo de um dia.', 'A rotação dura cerca de 24 horas.'),
    QM('c3', 'Por que o Sol parece “andar” no céu durante o dia?', ['Porque o Sol gira ao redor da gente todo dia', 'Por causa do movimento de rotação da Terra', 'Porque a Lua o empurra', 'Porque o vento o move'], 1, 'Na verdade quem se move é outro astro.', 'O movimento aparente do Sol vem da rotação da Terra.'),
    QM('c4', 'A Lua brilha porque:', ['tem luz própria', 'reflete a luz do Sol', 'é feita de fogo', 'é uma estrela'], 1, 'Ela é como um espelho.', 'A Lua apenas reflete a luz do Sol.'),
    QM('c5', 'Qual sequência das fases da Lua está certa?', ['nova, crescente, cheia, minguante', 'cheia, nova, cheia, nova', 'crescente, nova, minguante, cheia', 'minguante, cheia, nova, nova'], 0, 'Ela vai ganhando luz, fica cheia e perde luz.', 'A ordem é nova, crescente, cheia, minguante.'),
    QM('c6', 'As fases da Lua se repetem mais ou menos a cada:', ['1 dia', '7 horas', '29 a 30 dias', '5 anos'], 2, 'Quase um mês.', 'O ciclo dura cerca de 29 a 30 dias.'),
    QM('c7', 'A Lua muda de tamanho nas fases?', ['Sim, ela encolhe e cresce', 'Não, o que muda é a parte iluminada que vemos', 'Sim, o Sol a corta', 'Não existe mudança nenhuma'], 1, 'O tamanho é o mesmo.', 'O tamanho não muda; muda a parte iluminada visível.'),
    QM('c8', 'Quando é dia no nosso lado da Terra, a outra metade está:', ['também de dia', 'de noite', 'sem Terra', 'mais perto do Sol'], 1, 'O Sol ilumina só metade.', 'O Sol ilumina uma metade por vez; a outra está de noite.'),
    QM('c9', 'Constelações são:', ['planetas pequenos', 'grupos de estrelas com desenhos imaginários', 'nuvens', 'satélites'], 1, 'Pense no Cruzeiro do Sul.', 'Constelações são desenhos que imaginamos ligando estrelas.'),
    QM('c10', 'Para provar que as fases da Lua se repetem, o melhor é:', ['olhar só uma noite', 'registrar a Lua por pelo menos dois meses', 'perguntar a um colega', 'ver uma vez no mês'], 1, 'Precisa observar várias vezes.', 'Observações repetidas por semanas mostram o ciclo.')
  ], geradores: [] });
