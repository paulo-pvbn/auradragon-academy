/* Ciências · 7º ano — base inicial BNCC (EF07CI02, 03, 07, 08, 12, 13, 14). Questões originais. */
CAP({ id: 'c7-calor', disciplina: 'Ciências', ano: 7, emoji: '🔥', titulo: 'Calor, temperatura e propagação', tema: 'Quente, frio e equilíbrio',
  habilidades: ['EF07CI02', 'EF07CI03', 'EF07CI04'],
  resumo: ['**Temperatura** mede o quanto algo está quente ou frio (termômetro, em °C).', '**Calor** é energia que passa do corpo mais quente para o mais frio.', 'Propagação: **condução**, **convecção** e **irradiação**.', 'No **equilíbrio térmico** a temperatura fica igual e o calor para de passar.'],
  teoria: [
    { emoji: '🌡️', titulo: 'Temperatura, calor e sensação térmica', texto: ['**Temperatura** diz o quão quente ou frio algo está, e medimos com termômetro (°C).', '**Calor** é a energia que **passa** do corpo de maior temperatura para o de menor. Ele não “mora” no corpo; é energia em trânsito.', '**Sensação térmica** é o que sentimos, e pode enganar: um piso de cerâmica parece mais frio que o tapete, mesmo com a mesma temperatura, porque a cerâmica **tira calor da mão mais rápido**.'],
      exemplo: { enunciado: 'Você põe gelo num copo de suco. O que acontece com o calor?', passos: ['O suco está mais quente que o gelo.', 'O calor passa do suco para o gelo.', 'O gelo derrete e o suco esfria, até chegarem à mesma temperatura (equilíbrio térmico).'] } },
    { emoji: '♨️', titulo: 'Como o calor se propaga', texto: ['**Condução:** o calor passa de uma parte à outra de um material, por contato (colher quente na panela). Metais conduzem bem; madeira, plástico e isopor conduzem mal.', '**Convecção:** em **líquidos e gases**, o fluido quente sobe e o frio desce, criando correntes (a água ferve em movimento; o ar quente sobe).', '**Irradiação:** o calor viaja em forma de ondas, até pelo vácuo. É assim que o **Sol** nos aquece.'] },
    { emoji: '🧤', titulo: 'Condutores e isolantes', texto: ['**Condutores** deixam o calor passar fácil (metais): panelas e ferros de passar. **Isolantes** dificultam a passagem (isopor, lã, madeira, ar parado): cabos de panela, garrafas térmicas, agasalhos.', 'O agasalho não “esquenta”: ele **isola**, deixando o calor do corpo demorar a sair.'] }
  ],
  questoes: [
    QM('d1', 'Calor é:', ['a mesma coisa que temperatura', 'energia que passa do corpo mais quente para o mais frio', 'uma substância dentro do corpo', 'a cor do fogo'], 1, 'Energia em trânsito.', 'Calor é energia térmica que flui do mais quente para o mais frio.'),
    QM('d2', 'O instrumento que mede temperatura é o:', ['dinamômetro', 'termômetro', 'barômetro', 'cronômetro'], 1, 'Tem “termo” no nome.', 'Termômetro mede temperatura.'),
    QM('d3', 'O Sol aquece a Terra principalmente por:', ['condução', 'convecção', 'irradiação', 'evaporação'], 2, 'O espaço é vazio entre nós e o Sol.', 'O calor do Sol viaja por irradiação, mesmo no vácuo.'),
    QM('d4', 'Uma colher de metal esquenta na panela quente por:', ['condução', 'convecção', 'irradiação', 'condensação'], 0, 'O calor passa por contato.', 'No metal o calor se propaga por condução.'),
    QM('d5', 'O ar quente de um aquecedor sobe e o frio desce. Esse processo é:', ['condução', 'convecção', 'irradiação', 'fusão'], 1, 'Acontece em gases e líquidos.', 'Correntes de fluido: convecção.'),
    QM('d6', 'Qual material é um bom isolante térmico?', ['alumínio', 'cobre', 'isopor', 'ferro'], 2, 'É usado em caixas térmicas.', 'Isopor conduz mal o calor.'),
    QM('d7', 'Por que o cabo da panela costuma ser de madeira ou plástico?', ['Para ficar mais bonito', 'Porque conduzem mal o calor e não queimam a mão', 'Porque conduzem muito calor', 'Porque brilham'], 1, 'Evita queimaduras.', 'Madeira e plástico são isolantes.'),
    QM('d8', 'Dois objetos com a mesma temperatura em contato estão em:', ['equilíbrio térmico', 'ebulição', 'fusão', 'convecção'], 0, 'O calor para de passar.', 'Mesma temperatura: equilíbrio térmico, sem fluxo de calor.'),
    QM('d9', 'Por que o piso de cerâmica parece mais frio que o tapete?', ['Tem temperatura menor sempre', 'Conduz melhor o calor e tira calor do pé rápido', 'O tapete é sempre quente', 'É só imaginação'], 1, 'É sensação térmica.', 'A cerâmica conduz melhor e retira calor da pele mais depressa.'),
    QM('d10', 'Um agasalho nos mantém aquecidos porque:', ['gera calor sozinho', 'isola, dificultando a saída do calor do corpo', 'conduz o calor para fora', 'esfria o ar'], 1, 'Pense em isolante.', 'O agasalho é isolante e retarda a perda de calor.'),
    QM('d11', 'Num dia de sol, a rua escura esquenta mais que a clara porque:', ['absorve mais da radiação do Sol', 'o Sol evita a clara', 'é mais fria', 'não recebe luz'], 0, 'Cores escuras absorvem mais.', 'Superfícies escuras absorvem mais radiação e esquentam mais.')
  ], geradores: [] });

CAP({ id: 'c7-eco', disciplina: 'Ciências', ano: 7, emoji: '🌳', titulo: 'Ecossistemas brasileiros', tema: 'Biomas e seres vivos',
  habilidades: ['EF07CI07', 'EF07CI08'],
  resumo: ['**Ecossistema:** seres vivos + ambiente (água, solo, luz, temperatura).', 'Biomas do Brasil: Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal.', 'Cada ambiente tem seres vivos adaptados a ele.', 'Mudanças bruscas (queimadas, desmatamento, poluição) podem reduzir populações e levar à extinção.'],
  teoria: [
    { emoji: '🌎', titulo: 'O que é um ecossistema', texto: ['Um **ecossistema** é formado pelos **seres vivos** (plantas, animais, fungos, bactérias) e pelo **ambiente** onde vivem: água, solo, luz do Sol, temperatura e ar. Tudo se relaciona.', 'Os seres vivos têm **adaptações** ao lugar: o cacto guarda água na seca; o peixe respira na água; o tatu-bola se enrola para se proteger.'] },
    { emoji: '🗺️', titulo: 'Os biomas do Brasil', texto: ['**Amazônia:** floresta úmida e quente, muita chuva e biodiversidade.', '**Cerrado:** savana com árvores de troncos retorcidos e estação seca bem marcada.', '**Mata Atlântica:** floresta junto ao litoral, hoje muito reduzida.', '**Caatinga:** clima semiárido, plantas que aguentam a seca (como o mandacaru).', '**Pampa:** campos abertos do Sul, de clima mais frio.', '**Pantanal:** grande planície que alaga, rica em aves e jacarés.'] },
    { emoji: '⚠️', titulo: 'Quando o ambiente muda', texto: ['Se um componente muda muito (um incêndio, o desmatamento, a poluição de um rio, uma seca forte), os seres que dependem dele podem **diminuir** ou **desaparecer**. Se a espécie some para sempre, é **extinção**.', 'Preservar um ecossistema é proteger todas as relações entre os seres e o ambiente.'],
      exemplo: { enunciado: 'Um rio é poluído. Por que os peixes diminuem?', passos: ['A poluição muda a água, que é parte essencial do ambiente deles.', 'Os peixes não conseguem viver bem nessa água e morrem ou vão embora.', 'Quem se alimenta dos peixes também sofre: tudo está ligado.'] } }
  ],
  questoes: [
    QM('e1', 'Um ecossistema é formado por:', ['só plantas', 'só animais', 'seres vivos e o ambiente onde vivem', 'só pela água'], 2, 'Tudo junto.', 'Ecossistema = seres vivos + ambiente.'),
    QM('e2', 'O bioma de clima semiárido e plantas como o mandacaru é a:', ['Amazônia', 'Caatinga', 'Pampa', 'Pantanal'], 1, 'Fica no Nordeste.', 'A Caatinga é semiárida.'),
    QM('e3', 'O bioma que alaga em grande planície, cheio de aves e jacarés, é o:', ['Cerrado', 'Pantanal', 'Pampa', 'Caatinga'], 1, 'Tem “Pan” de planície alagada.', 'Pantanal é uma planície alagável.'),
    QM('e4', 'Qual é uma adaptação de plantas à seca?', ['Folhas enormes', 'Guardar água no caule', 'Crescer só na água', 'Perder as raízes'], 1, 'Pense no cacto.', 'Cactos guardam água no caule.'),
    QM('e5', 'A floresta úmida, quente e com enorme biodiversidade é a:', ['Amazônia', 'Pampa', 'Caatinga', 'Cerrado'], 0, 'Maior floresta tropical do mundo.', 'Amazônia.'),
    QM('e6', 'Se um incêndio destrói a mata, o que pode acontecer com os animais que vivem nela?', ['Nada', 'Perderem abrigo e alimento, reduzindo a população', 'Todos aumentarem', 'Viverem em outro planeta'], 1, 'Eles dependem da mata.', 'Sem abrigo e comida, as populações diminuem.'),
    QM('e7', 'Extinção significa:', ['animal mudar de cor', 'espécie desaparecer para sempre', 'animal dormir muito', 'população se mudar'], 1, 'Não existe mais.', 'Extinção é o desaparecimento definitivo de uma espécie.'),
    QM('e8', 'Qual é componente não vivo de um ecossistema?', ['bactéria', 'água', 'planta', 'fungo'], 1, 'Escolha o que não é ser vivo.', 'A água é componente abiótico.'),
    QM('e9', 'O Cerrado tem como marca:', ['neve o ano todo', 'estação seca bem marcada e árvores de troncos retorcidos', 'mares congelados', 'só deserto'], 1, 'Savana brasileira.', 'Cerrado é savana com seca marcada.'),
    QM('e10', 'Poluir um rio afeta os peixes e também:', ['somente o rio', 'quem se alimenta deles e usa a água', 'ninguém', 'só as nuvens'], 1, 'Tudo está ligado.', 'Os efeitos se espalham pela cadeia e pelas pessoas.')
  ], geradores: [] });

CAP({ id: 'c7-ar', disciplina: 'Ciências', ano: 7, emoji: '🌍', titulo: 'Atmosfera, efeito estufa e ozônio', tema: 'O ar que nos protege',
  habilidades: ['EF07CI12', 'EF07CI13', 'EF07CI14'],
  resumo: ['O ar é uma **mistura de gases**: cerca de 78% nitrogênio, 21% oxigênio e pequena parte de outros (como gás carbônico).', '**Efeito estufa natural:** gases retêm parte do calor e mantêm a Terra habitável.', 'A queima de combustíveis aumenta o gás carbônico e **intensifica** o efeito estufa.', 'A **camada de ozônio** filtra raios ultravioleta do Sol.'],
  teoria: [
    { emoji: '💨', titulo: 'O ar é uma mistura', texto: ['O ar não é uma coisa só: é uma **mistura de gases**. Aproximadamente **78% é nitrogênio**, **21% é oxigênio** e o restante tem argônio, **gás carbônico**, vapor de água e outros.', 'A camada de ar em volta da Terra é a **atmosfera**. Fenômenos naturais (vulcões, queimadas naturais) e ações humanas (fábricas, carros) mudam a composição do ar.'] },
    { emoji: '🏠', titulo: 'Efeito estufa', texto: ['Alguns gases (gás carbônico, metano, vapor de água) funcionam como o vidro de uma estufa: deixam a luz do Sol entrar e **seguram parte do calor**. Esse é o **efeito estufa natural**, e é **essencial**: sem ele a Terra seria gelada demais para a vida.', 'O problema é o **excesso**: queimar combustíveis (gasolina, carvão), desmatar e queimar florestas aumentam o gás carbônico e **intensificam** o efeito, esquentando o planeta.'],
      exemplo: { enunciado: 'O efeito estufa é bom ou ruim?', passos: ['O efeito estufa natural mantém a Terra numa temperatura boa para a vida.', 'O que é ruim é o aumento exagerado dele, causado pela queima de combustíveis.', 'Então: ele é necessário, mas em excesso causa aquecimento.'] } },
    { emoji: '☀️', titulo: 'A camada de ozônio', texto: ['O **ozônio** forma uma camada alta da atmosfera que **filtra boa parte da radiação ultravioleta** do Sol, que faz mal à pele, aos olhos e aos seres vivos.', 'Alguns gases artificiais, como os **CFCs** (usados antes em geladeiras e sprays), destruíam o ozônio. Com acordos internacionais, seu uso foi muito reduzido e a camada tem se recuperado.'] }
  ],
  questoes: [
    QM('f1', 'O gás mais abundante no ar é o:', ['oxigênio', 'nitrogênio', 'gás carbônico', 'hidrogênio'], 1, 'É cerca de 78%.', 'O nitrogênio é aproximadamente 78% do ar.'),
    QM('f2', 'Aproximadamente que porcentagem do ar é oxigênio?', ['1%', '21%', '50%', '78%'], 1, 'Um pouco mais que um quinto.', 'Cerca de 21%.'),
    QM('f3', 'O ar é:', ['uma substância pura', 'uma mistura de gases', 'só oxigênio', 'só vapor'], 1, 'Tem vários gases.', 'O ar é uma mistura de gases.'),
    QM('f4', 'O efeito estufa natural é:', ['um problema inventado', 'importante, pois mantém a Terra aquecida para a vida', 'sempre maléfico', 'exclusivo das cidades'], 1, 'Sem ele seria gelado demais.', 'Ele mantém a temperatura adequada à vida.'),
    QM('f5', 'Qual ação aumenta o efeito estufa?', ['plantar árvores', 'queimar combustíveis', 'reciclar', 'economizar água'], 1, 'Libera gás carbônico.', 'A queima libera gás carbônico em excesso.'),
    QM('f6', 'Qual gás é um dos principais do efeito estufa?', ['gás carbônico', 'nitrogênio puro', 'argônio', 'hélio'], 0, 'Sai do escapamento.', 'O gás carbônico é um dos gases de efeito estufa.'),
    QM('f7', 'A camada de ozônio protege a Terra:', ['do frio', 'dos meteoros pequenos', 'de boa parte da radiação ultravioleta', 'da chuva'], 2, 'A que faz mal à pele.', 'Ela filtra boa parte dos raios ultravioleta.'),
    QM('f8', 'Os CFCs eram prejudiciais porque:', ['destruíam o ozônio', 'aumentavam o oxigênio', 'esfriavam o planeta', 'eram vegetais'], 0, 'Estavam em geladeiras antigas.', 'Os CFCs destruíam moléculas de ozônio.'),
    QM('f9', 'Desmatar e queimar florestas contribui para o aquecimento porque:', ['libera gás carbônico e tira árvores que o absorvem', 'cria nuvens', 'aumenta o ozônio', 'resfria o solo'], 0, 'Árvores usam gás carbônico.', 'A queima libera gás carbônico e menos árvores absorvem esse gás.'),
    QM('f10', 'Uma atitude que ajuda a reduzir o excesso de gás carbônico é:', ['usar mais carros sozinhos', 'preferir transporte coletivo, bicicleta e plantar árvores', 'queimar lixo', 'desmatar'], 1, 'Pense em poluir menos.', 'Menos combustível queimado e mais árvores reduzem o excesso.')
  ], geradores: [] });
