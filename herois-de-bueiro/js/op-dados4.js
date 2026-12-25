// Ordem Paranormal · usos de perícia, regras de mesa (Livro de Regras e Sobrevivendo ao Horror) e a classe Sobrevivente.
// Resumos próprios para consulta à mesa; o texto completo está nos livros da Jambô.
(function (HB) {
  const A = HB.ACR, uso = xs => xs.map(([p, n, req, t]) => ({ p, n, req, t, f: 'OP' }));
  A.USOS.forEach(u => { u.f = 'Acr'; });
  A.USOS = uso([
    ['Acrobacia', 'Amortecer Queda', 'Veterano, DT 15', 'Reação: −1d6 no dano da queda, e mais −1d6 a cada 5 acima. Zerou o dano, cai de pé.'],
    ['Acrobacia', 'Equilíbrio', 'DT 10 / 15 / 20', 'Escorregadio, estreito ou muito estreito. Anda metade do deslocamento e fica desprevenido; falhar por 5 derruba. Com −1 dado, anda tudo.'],
    ['Acrobacia', 'Escapar', '', 'Ação completa: DT 30 para algemas; cordas, Agilidade de quem amarrou +10.'],
    ['Acrobacia', 'Levantar-se Rápido', 'Treinado, DT 20', 'Fica de pé com ação livre; falhando, perde o movimento.'],
    ['Acrobacia', 'Espaço Apertado', 'Treinado, DT 25', 'Ação completa: passa por onde só caberia a cabeça, a meio deslocamento.'],
    ['Acrobacia', 'Passar por Inimigo', 'Oposto', 'Contra Acrobacia, Iniciativa ou Luta. O espaço dele conta como terreno difícil.'],
    ['Adestramento', 'Acalmar Animal', 'DT 25', 'Ação completa: para um animal bravo.'],
    ['Adestramento', 'Manejar Animal', 'DT 15', 'Movimento: o animal faz uma tarefa que conhece; serve para carroças.'],
    ['Adestramento', 'Cavalgar', 'DT 15 / 20', 'Só pede teste em obstáculo ou terreno ruim; falhar derruba (1d6). Galopar: ação completa em linha reta, some o teste em quadrados.'],
    ['Artes', 'Impressionar', 'Oposto à Vontade', '+2 em perícias de Presença contra quem viu, na cena (−2 se falhar).'],
    ['Atletismo', 'Corrida', '', 'Ação completa em linha reta: deslocamento + resultado, em quadrados. Aguenta Vigor rodadas; depois, Fortitude DT 5 (+5 por teste) ou fatigado.'],
    ['Atletismo', 'Escalar', 'DT 10 a 25', 'Barranco 10, portão ou árvore 15, muro 20, parede lisa 25. Meio deslocamento, desprevenido; falhar por 5 derruba.'],
    ['Atletismo', 'Natação', 'DT 10 / 15 / 20+', 'Calma, agitada, tempestade. Falhar por 5 afunda. Prende o ar por Vigor rodadas; depois, Fortitude DT 5 (+5 por teste) ou 0 PV.'],
    ['Atletismo', 'Saltar', '', 'Longo: DT 5 por 1,5m. Alto: DT 15 por 1,5m. Sem 6m de corrida, DT +5.'],
    ['Atualidades', 'Informação', 'DT 15 / 20 / 25', 'Comum, específica ou quase desconhecida.'],
    ['Ciências', 'Informação', 'DT 20 / 30', 'Questão complexa ou experimental; o simples não pede teste.'],
    ['Crime', 'Arrombar', 'DT 20 / 25 / 30, kit', 'Ação completa: porta comum, reforçada ou cofre.'],
    ['Crime', 'Furto', 'DT 20', 'Ação padrão: pega ou planta um objeto. A vítima rola Percepção contra o seu resultado.'],
    ['Crime', 'Ocultar', 'Oposto à Percepção', 'Ação padrão: esconde algo em você; quem revista tem +10.'],
    ['Crime', 'Sabotar', 'Veterano, DT 20 / 30, kit', '1d4+1 ações completas (ou uma, com −1 dado). Falhar por 5 dá errado.'],
    ['Diplomacia', 'Acalmar', 'Treinado, DT 20', 'Ação padrão: quem está enlouquecendo volta com 1 de SAN. DT +5 a cada repetição na cena.'],
    ['Diplomacia', 'Mudar Atitude', 'Oposto à Vontade', '1 minuto: sobe ou desce uma categoria (duas se passar por 10). Falhar por 5 piora. Ordem: hostil, inamistoso, indiferente, amistoso, prestativo.'],
    ['Diplomacia', 'Persuasão', 'DT 20', 'Pede um favor: −5 se custar caro, −10 se for perigoso. +5 com prestativos, −5 com inamistosos, falha com hostis.'],
    ['Enganação', 'Disfarce', 'Treinado, kit', '10 minutos, contra Percepção; quem conhece a pessoa imitada tem +10.'],
    ['Enganação', 'Falsificação', 'Veterano', 'Contra Percepção; −2 dados com assinatura ou carimbo específico.'],
    ['Enganação', 'Fintar', 'Treinado', 'Ação padrão contra Reflexos, alcance curto: desprevenido contra o seu próximo ataque.'],
    ['Enganação', 'Insinuação', 'DT 20', 'Só quem você quer entende o recado; os outros tentam Intuição.'],
    ['Enganação', 'Intriga', 'DT 20 / 30', 'Espalha um boato em pelo menos um dia. Dá para rastrear com Investigação.'],
    ['Enganação', 'Mentir', 'Oposto à Intuição', '−2 dados se a história for absurda.'],
    ['Fortitude', 'Resistência', '', 'Contra doença, veneno e esforço; a DT vem do efeito.'],
    ['Furtividade', 'Esconder-se', 'Oposto à Percepção', 'Livre no fim do turno, onde houver onde se esconder. −1 dado se andou mais que metade; −3 dados se atacou.'],
    ['Furtividade', 'Seguir', 'Oposto à Percepção', '−5 em lugar vazio; o alvo atento tem +5.'],
    ['Iniciativa', 'Ordem', '', 'Rola no começo do combate; o maior age primeiro.'],
    ['Intimidação', 'Assustar', 'Treinado', 'Ação padrão contra Vontade, alcance curto: abalado na cena; por 10, apavorado 1 rodada antes.'],
    ['Intimidação', 'Coagir', 'Oposto à Vontade', '1 minuto: obedece a uma ordem e fica hostil. +5 para quem resiste a algo perigoso.'],
    ['Intuição', 'Perceber Mentira', 'Oposto à Enganação', 'Descobre se alguém está mentindo.'],
    ['Intuição', 'Pressentimento', 'Treinado, DT 20', 'Sente se há algo estranho numa pessoa ou situação, sem dizer o quê.'],
    ['Investigação', 'Interrogar', 'DT 20 / 30', 'De uma hora a um dia: informação restrita ou confidencial.'],
    ['Investigação', 'Procurar', 'DT 15 / 20 / 30', 'Discreto, escondido ou muito bem escondido.'],
    ['Luta', 'Ataque corpo a corpo', 'DT = Defesa', 'Também usada para manobras e contra-ataque (treinado).'],
    ['Medicina', 'Primeiros Socorros', 'DT 20, kit', 'Ação padrão: quem está morrendo volta com 1 PV. DT +5 a cada repetição na cena.'],
    ['Medicina', 'Cuidados Prolongados', 'Veterano, DT 20, kit', 'Ação de interlúdio: até Intelecto pessoas recuperam o dobro de PV ao dormir.'],
    ['Medicina', 'Necropsia', 'Treinado, DT 20, kit', '10 minutos: causa e hora da morte (DT +10 se for rara).'],
    ['Medicina', 'Tratamento', 'Treinado, kit', 'Ação completa contra a DT da doença ou veneno: +5 na próxima Fortitude do paciente.'],
    ['Ocultismo', 'Identificar Criatura', 'DT da Presença Perturbadora', 'Ação completa: uma característica, e outra a cada 5 acima. Falhar por 5 engana.'],
    ['Ocultismo', 'Identificar Item Amaldiçoado', 'DT 20', 'Ação de interlúdio (ou completa, com −2 dados).'],
    ['Ocultismo', 'Identificar Ritual', 'DT 10 + 5 por círculo', 'Reação ao ver alguém conjurar.'],
    ['Ocultismo', 'Informação', 'DT 20 / 30', 'Questões complexas ou mistérios do Outro Lado.'],
    ['Percepção', 'Observar', 'DT 15 a 30', 'Contra escondidos, o resultado de Furtividade. Ler lábios: DT 20.'],
    ['Percepção', 'Ouvir', 'DT 0 / 15 / 20', 'Conversa, sussurro, alguém invisível (ou Furtividade +10). Atrás de porta +5; dormindo, −2 dados.'],
    ['Pilotagem', 'Pilotar', 'DT 15 / 25', 'Situação ruim ou terrível, um teste por turno. Aeronaves pedem veterano.'],
    ['Pontaria', 'Ataque à distância', 'DT = Defesa', '−5 em alvo engajado corpo a corpo e entre o alcance e o dobro dele.'],
    ['Profissão', 'Renda', 'Treinado', 'Um item extra por missão: categoria I, II (veterano) ou III (expert).'],
    ['Reflexos', 'Resistência', '', 'Contra explosões, armadilhas e fintas; a DT vem do efeito.'],
    ['Religião', 'Acalmar', 'DT 20', 'Como em Diplomacia.'],
    ['Religião', 'Informação e Rito', 'DT 10 / 20 / 30', 'Mitos e relíquias. Veterano, DT 20, conduz cerimônias.'],
    ['Sobrevivência', 'Acampamento', 'Treinado, DT 15 / 20 / 25', 'Campo, mata ou região extrema: o grupo pode comer e dormir no interlúdio ao relento.'],
    ['Sobrevivência', 'Orientar-se', 'DT do terreno', 'Um teste por dia: falhar anda metade; por 5, se perde.'],
    ['Sobrevivência', 'Rastrear', 'Treinado, DT 15 / 20 / 25', 'Solo macio, comum ou duro; +1 por dia de atraso. Anda à metade.'],
    ['Sobrevivência', 'Identificar Animal', 'Treinado, DT 20', 'Ação completa.'],
    ['Tática', 'Analisar Terreno', 'DT 20', 'Movimento: acha cobertura, camuflagem ou lugar elevado.'],
    ['Tática', 'Plano de Ação', 'Veterano, DT 20', 'Ação padrão, alcance médio: +5 na Iniciativa de um aliado, que pode agir logo depois de você.'],
    ['Tecnologia', 'Hackear', 'DT 15 / 20 / 25', '1d4+1 ações completas (ou uma, com −1 dado). Falhar por 5 deixa rastro.'],
    ['Tecnologia', 'Localizar Arquivo', 'DT 15 / 20 / 25', 'De uma ação completa a 1d6+2, pelo tamanho do sistema.'],
    ['Tecnologia', 'Operar Dispositivo', 'DT 15 / 20 / 25, kit', '1d4+1 ações completas: câmeras, alarmes, trancas.'],
    ['Tecnologia', 'Falsificação', 'Veterano', 'Documentos eletrônicos, como em Enganação.'],
    ['Vontade', 'Resistência', '', 'Contra medo e efeitos mentais, e para conjurar em condições ruins.'],
  ]).concat(A.USOS);
  A.REGRAS_PERICIA = 'Livro de Regras: Treinado +5, Veterano +10, Expert +15. Veterano a partir de NEX 35% e Expert de 70%. Sem o kit pedido, −5 no teste. O Achromatopsia acrescenta o grau Mestre (+20) e usos próprios.';

  A.REGRAS.forEach(r => { r[3] = 'Acr'; });
  const reg = (f, sec, xs) => xs.map(([n, t]) => [sec, n, t, f]);
  A.REGRAS = [].concat(
    reg('OP', 'Testes', [
      ['Dificuldades', 'Fácil 5 · média 10 · difícil 15 · muito difícil 20 · formidável 25 · heroica 30 · quase impossível 35. O dado escolhido deu 20: passa sempre.'],
      ['Escolher 10 e 20', 'Sem pressão, trate o dado como 10. Sem consequência em falhar, gaste a cena e trate como 20 (não conta como 20 natural).'],
      ['Ajudar', 'Cada ajudante rola DT 10: quem lidera ganha +1, e mais +1 a cada 10 acima.'],
      ['Teste estendido', 'Junte sucessos antes de 3 falhas: 3 (baixa), 5 (média) ou 7 (alta). Em grupo, cada um rola por rodada. Pode subir a DT em 2 por teste ou punir falhas.'],
      ['DT das suas habilidades', '10 + limite de PE + o atributo indicado.'],
      ['Gastar PE', 'Até o limite por turno; gasta mesmo falhando. Reduções de custo não se somam e o mínimo é 1. Bônus são usados antes de rolar.'],
    ]),
    reg('OP', 'Combate', [
      ['Seu turno', 'Uma ação padrão e uma de movimento, ou duas de movimento, ou uma completa. Livres e reações à vontade.'],
      ['Ações padrão', 'Agredir, manobra, conjurar, fintar, preparar, usar habilidade ou item.'],
      ['Ações de movimento', 'Andar o deslocamento, levantar, sacar ou guardar, manipular item, mirar (treinado em Pontaria: tira o −5 contra alvo engajado).'],
      ['Ações completas', 'Corrida; investida (até o dobro em linha reta, +1 dado no ataque e −5 na Defesa); golpe de misericórdia (crítico automático em indefeso, 25% de matar alguém importante e 75% um secundário).'],
      ['Manobras', 'Luta oposta. Agarrar (desprevenido, imóvel, −2 em ataques), derrubar, desarmar, empurrar (1,5m, +1,5m a cada 5) e quebrar.'],
      ['Atropelar', 'Durante o movimento, passa pelo espaço do alvo; se ele resistir, manobra oposta. Livre numa investida.'],
      ['Defesas especiais', 'Uma por rodada, antes do ataque rolar. Bloqueio (Fortitude treinada): RD igual ao bônus, corpo a corpo. Esquiva (Reflexos): soma o bônus na Defesa. Contra-ataque (Luta): ataca quem errou você.'],
      ['Surpresa', 'Quem não percebeu o inimigo fica desprevenido e perde a primeira rodada.'],
      ['Crítico', 'Dado natural dentro da margem e acertando: multiplica só os dados da arma, nunca bônus nem dados extras.'],
      ['Situações do atacante', 'Caído −2 dados; ofuscado −1 dado; posição elevada +1 dado; flanqueando +1 dado (corpo a corpo); invisível +2 dados; cego 50% de falha.'],
      ['Situações do alvo', 'Caído −5 corpo a corpo e +5 à distância; cego ou desprevenido −5; cobertura +5; camuflagem 20% de falha, total 50%; cobertura total não pode ser alvo.'],
      ['Alcances', 'Curto 9m · médio 18m · longo 36m · extremo 90m. Até o dobro, −5.'],
      ['Terreno difícil', 'Cada passo custa o dobro. Diagonal e subida (voando ou nadando) também.'],
      ['Não letal', 'Arma corpo a corpo pode causar com −5. Derruba, mas não deixa morrendo. É o primeiro a ser curado.'],
      ['Quebrar objetos', 'Defesa pelo tamanho (minúsculo 15, pequeno 12, médio 10, grande 8, enorme 5, colossal 0). Porta de madeira RD 5, 20 PV; de metal RD 8, 50 PV; carro RD 10, 100 PV.'],
      ['Sem proficiência', '−2 dados no ataque. Arma improvisada: −1 dado, 1d6. Desarmado: 1d3 não letal.'],
    ]),
    reg('OP', 'Vida e Sanidade', [
      ['Machucado e morrendo', 'Abaixo da metade dos PV: machucado. Em 0: inconsciente e morrendo; três turnos começados assim na cena matam. Medicina DT 20 tira.'],
      ['Dano massivo', 'Metade dos PV totais de uma vez: Fortitude DT 15 (+2 a cada 10 de dano) ou cai a 0.'],
      ['Perturbado e enlouquecendo', 'Abaixo da metade da SAN: perturbado. Em 0: enlouquecendo; três turnos começados assim e o personagem vira NPC. Diplomacia DT 20 ou curar 1 de SAN tira.'],
      ['Presença Perturbadora', 'Vontade na DT da criatura ao vê-la: falha sofre o dano mental, sucesso sofre metade. Quem tem o NEX indicado é imune.'],
    ]),
    reg('OP', 'Investigação', [
      ['Como funciona', 'Cada cena dá uma pista básica de graça e esconde as complementares. Cada um tem uma ação por rodada até a urgência acabar.'],
      ['Procurar pistas', 'Escolha a perícia e diga como: DT 15 se for simples e adequado, 20 se for complexo, 25+ se for vago.'],
      ['Facilitar', 'DT 15 a 25: cada aliado ganha +2 na próxima busca. Não acumula.'],
      ['Urgência', 'Rodadas: muito baixa 6, baixa 5, média 4, alta 3, muito alta 2. Opcional: cada 3 falhas tiram uma rodada.'],
      ['Ficha de investigação', 'Uma só para o grupo: resumo, objetivo, perguntas e pistas. No fim, só vale o que está anotado.'],
    ]),
    reg('OP', 'Interlúdio', [
      ['Duas ações por interlúdio', 'Escolha entre alimentar-se, dormir, exercitar-se, ler, manutenção, relaxar e revisar caso.'],
      ['Dormir', 'Recupera PV e PE iguais ao limite de PE: metade se precário, dobro se confortável, triplo se luxuoso. Uma vez.'],
      ['Relaxar', 'Como dormir, mas para SAN; +1 por participante. Uma vez.'],
      ['Alimentar-se', 'Um prato: favorito (+2 de SAN ao relaxar), nutritivo (+1 vez nos PV ao dormir), energético (+1 vez nos PE) ou rápido (+5 ao revisar o caso).'],
      ['Exercitar-se e ler', '+1d6 num teste até o fim da missão: físico (até Vigor acumulados) ou mental (até Intelecto).'],
      ['Manutenção', 'Conserta um item quebrado.'],
      ['Revisar caso', 'Teste sobre uma cena passada para achar uma pista perdida, ou saber que não faltou nenhuma.'],
    ]),
    reg('OP', 'Ordem e equipamento', [
      ['Patentes', 'Recruta 0 PP (crédito baixo; 2 itens cat. I). Operador 20 (médio; 3 I, 1 II). Agente especial 50 (médio; 3 I, 2 II, 1 III). Oficial de operações 100 (alto; 3 I, 3 II, 2 III, 1 IV). Agente de elite 200 (ilimitado; 3 I, 3 II, 3 III, 2 IV). Categoria 0 é livre.'],
      ['Pontos de prestígio', 'Caso resolvido +10, pista extra +2, inocente morto −2, colega morto −5. Vale na missão seguinte.'],
      ['Carga', '5 espaços por ponto de Força (2 com Força 0). Passou: −5 na Defesa e em perícias com carga e −3m. O dobro é o máximo.'],
      ['Vestir e empunhar', 'Vestir: ação padrão; tirar: movimento. Um item por mão.'],
      ['Itens amaldiçoados', 'Cada maldição sobe a categoria (primeira +II, seguintes +I) e dá +10 PV e +10 RD ao item. Bônus iguais não se somam. ' + (A.PRECO_MALDICAO || '')],
    ]),
    reg('OP', 'O paranormal', [
      ['Conjurar', 'Ação do ritual, uma mão livre, voz e componentes do elemento (dispensados com afinidade). Sofreu dano ou está numa condição ruim: Vontade para não perder.'],
      ['Custo do Paranormal', 'Ritual que não seja de Medo: Ocultismo DT 20 + custo em PE. Falhou, dano mental igual ao custo; por 5 ou mais, perde também 1 SAN permanente.'],
      ['Rituais de Medo', 'Sem componentes e sem afinidade. Dano mental igual ao custo e perda permanente de 1 SAN (2 na discente, 3 na verdadeira).'],
      ['Sustentar', '1 PE por turno, um ritual por vez.'],
      ['Círculos', '1º em NEX 5%, 2º em 25%, 3º em 55%, 4º em 85%. Custam 1, 3, 6 e 10 PE.'],
      ['Elemento opressor', 'Sangue vence Conhecimento, Conhecimento vence Energia, Energia vence Morte e Morte vence Sangue. Cada elemento resiste a si mesmo.'],
      ['Membrana', 'Intacta: nada paranormal. Estável: só 1º círculo sem aprimorar e nenhuma criatura nasce. Danificada: tudo normal, criaturas até VD 300. Arruinada: rituais saem verdadeiros de graça; criaturas com +10 em ataques, +2 dados de dano e RD 10; 1d6 mental por cena.'],
      ['Origem do paranormal', 'Algo mantém a Membrana fraca: objeto, símbolo, lugar ou história. Sem destruir a origem, as manifestações voltam.'],
    ]),
    reg('OP', 'Personagem', [
      ['Personagem mundano (NEX 0%)', 'Mundano ou Sobrevivente, 3 pontos de atributo, um item cat. I e os de cat. 0 que a origem justifique. Ao chegar a NEX 5% com treinamento: +1 atributo (até 3) e, combatente +12 PV, +1 PE, +4 SAN; especialista +8, +2, +8; ocultista +4, +3, +12, com as perícias e habilidades da classe.'],
      ['Criança (9 a 12 anos)', 'Força e Vigor começam em 0 e vão até 1. Pequena, 6m, +5 em Furtividade e −5 em manobras. Só um benefício da origem. +2 na Defesa e +5 em resistências.'],
      ['Adolescente (13 a 16)', 'Força começa em 0 e vai até 2. Dois benefícios da origem. +5 PE.'],
      ['Jovem, adulto, maduro e idoso', 'Jovem (17 a 24): sem mudança. Adulto (25 a 44): um poder de classe a mais e uma desvantagem. Maduro (45 a 64): +5% de NEX e duas. Idoso (65+): +10% de NEX, três, e não aumenta mais AGI, FOR ou VIG.'],
      ['Desvantagens de idade: corpo', 'Catarata (−5 em Percepção e Pontaria) · Definhamento (−5 em Fortitude e manobras) · Devagar, Jovem! (−3m, sem investida) · Frágil (−2 PV por NEX) · Gota (1d6 de dano ao testar Agilidade ou esquivar) · Juntas Duras (−5 em Acrobacia e Reflexos) · Pulmão Ruim (1d6 ao testar Força, não prende o ar, investida fatiga) · Recurvado (conta como Pequeno) · Tosse (1d6 por rodada: no 1, perde o turno).'],
      ['Desvantagens de idade: mente', 'Distraído (surpreso na 1ª rodada, perde o 1º turno da investigação) · Melancólico (−1 PE por NEX) · No Meu Tempo (−5 em Intuição e Vontade) · Rabugento (−5 em Presença, menos Intimidação) · Sono Ruim (descanso uma categoria pior) · Teimoso (não dá nem recebe ajuda).'],
      ['Aposentadoria', 'Entre missões, quem não é recruta pode sair de campo. O substituto começa com 10% de NEX a menos e um benefício: +1 de atributo, uma patente abaixo da sua ou um poder paranormal.'],
      ['Aposentado que ajuda a equipe', 'Melhora com a patente. Inteligência: +5 a +10 em procurar pistas, ou um sucesso automático por missão. Pesquisador: desconto em itens amaldiçoados. Intendente: reduz a categoria de um a três itens por agente.'],
    ]),
    reg('OP', 'Aliados', [
      ['Como funcionam', 'Um aliado dá um bônus fixo a um agente e uma habilidade por rodada (ação livre). Não tem PV nem turno. Trocar de agente custa a rodada.'],
      ['Acólito', '+1 dado em Ocultismo e cuida dos componentes dos rituais. 1 PE: DT do ritual +2.'],
      ['Faz-tudo', 'Você conta como treinado em duas perícias (menos Luta e Pontaria). 1 PE: +1d6 numa delas.'],
      ['Guerrilheiro', '+1 dado em ataques. 1 PE: +1d8 de dano ao acertar.'],
      ['Socorrista', 'Você conta como treinado em Medicina. 1 PE: cura 1d8+1 PV seu ou de alguém adjacente.'],
    ]),
    reg('OP', 'Perigos', [
      ['Ácido', '1d6 químico por rodada; imerso, 10d6. Dura mais uma rodada depois de sair.'],
      ['Eletricidade', 'Por rodada: bateria 1d6 · caixa de fusíveis 2d8 · cerca elétrica 4d10 · raio 8d12.'],
      ['Fogo', 'Reflexos DT 15 ou fica em chamas: 1d6 no começo do turno. Ação padrão ou água apaga.'],
      ['Lava', '2d6 de fogo por rodada; imerso, 20d6. Dura mais uma rodada.'],
      ['Queda', '1d6 por 1,5m, até 40d6. Na água, −4d6. Objeto pesado que cai em alguém: o mesmo; muito pesado, o dobro.'],
      ['Fumaça', 'Fortitude DT 10 (+1 por teste) no começo do turno ou perde o turno; duas falhas seguidas, 1d6 PV. Dá camuflagem.'],
      ['Sufocamento', 'Prende o ar por Vigor rodadas; depois, Fortitude DT 5 (+5 por teste). Falhou, cai inconsciente e perde PV a cada rodada até respirar.'],
      ['Fome e sede', 'Depois de um dia, Fortitude DT 15 (+1 por teste) por dia: fraco, debilitado, inconsciente, morto. Só comida e água curam.'],
      ['Sono', 'Depois de uma noite em claro, Fortitude DT 15 (+1 por teste) por dia: fatigado, exausto, inconsciente por 8 horas.'],
      ['Calor e frio', 'Acima de 50° ou abaixo de −10°: Fortitude DT 5 (+5 por teste) por dia ou 1d6, que só cura fora dali. Acima de 60° ou abaixo de −20°: por minuto.'],
      ['Clima', 'Chuva: −5 em Percepção e vento forte. Granizo: também 1 de dano por rodada. Neve: também terreno difícil. Neblina: camuflagem. Tempestade: −2 dados em Percepção, vendaval e, num 1 em 1d10 por rodada, um raio (8d12) em alguém ao acaso.'],
      ['Vento', 'Forte: −1 dado à distância. Vendaval: −2 dados. Furacão: sem ataque à distância; Fortitude DT 15 ou cai e é arrastado 1d4 quadrados. Tornado: DT 25 e 1d12 quadrados. 1d6 por quadrado.'],
      ['Armadilhas', 'Alarme (achar e desarmar DT 20) · Arame farpado (DT 20; terreno difícil, 1d6+2 de corte) · Armadilha de caça (4d6 de corte, lento e preso; Reflexos DT 20 reduz; Força DT 15 solta, falhar dá 1d6) · Fosso camuflado (DT 20; queda de 3m, 2d6; Reflexos DT 20 evita) · Descarga elétrica (DT 25; 6d6 a até 3m, Reflexos DT 20 metade).'],
    ]),
    reg('OP', 'Venenos', [
      ['Como funcionam', 'Fortitude contra a DT; entre parênteses, o efeito de quem passou. Contato ou ferimento: ação padrão para passar na arma, dura até acertar ou a cena acabar. Ferimento só age se causar dano. Inalação: frasco em alcance curto, cubo de 3m; prender o ar não adianta. A lista está em Equipamento › Venenos.'],
    ]),
    reg('OP', 'Doenças', [
      ['Como funcionam', 'Falhou no contato: estágio I. Repita no fim de cada cena: falhar piora um estágio; dois sucessos seguidos curam, e as penalidades acabam.'],
      ['Febre Hemorrágica', 'Mordida de rato, Fortitude DT 15. I: fraco. II: debilitado. III: sangra ao sofrer corte, perfuração ou balístico.'],
      ['Mente Embaralhada', 'Implante mental, Vontade DT 20. I: −1 Intelecto. II: Intelecto DT 15 por turno ou perde o movimento. III: vê todos como ameaça.'],
      ['Putrefação Acelerada', 'Inalação, Fortitude DT 20. I: −1 Vigor. II: −2 e metade do deslocamento. III: Vigor 0, 1,5m e uma lesão permanente.'],
      ['Sangue Quente', 'Contato, Fortitude DT 15. I: +1 em Força e Agilidade. II: confuso. III: confuso e vulnerável a todo dano.'],
      ['Vírus do Infecticídio', 'Contato, Fortitude DT 30; só se cura abaixo de 0°. Cada estágio tira 2d10 dos PV máximos (0 mata). No III, passa por contato.'],
    ]),
    reg('OP', 'Opcionais', [
      ['Contagem de munição', 'Cada pacote rende 20 ataques. Recarregar é ação de movimento: pistola 12, revólver 6, fuzil de caça 4, submetralhadora 20, espingarda 6, fuzil de assalto 30, de precisão 1, metralhadora 50. Rajada gasta 10 e dá +2 dados de dano.'],
      ['Lesões', 'Na segunda vez que começar o turno morrendo na cena, Vigor DT 10 ou perde 1 ponto permanente (1d6: AGI, FOR, INT, PRE, VIG; no 6, nada).'],
      ['Inspiração resoluta', 'Quem morreu rola 1d10 por rodada e ajuda alguém: 1–2 +5 para atacar quem o matou · 3–4 +2 de Força e uma ação padrão · 5–6 resistência mental 10 · 7–8 cura 4d8+4 PV e 2d6 PE · 9–10 sai de paralisia e ganha uma ação padrão.'],
      ['Loucura não letal', 'Quem enlouquece segue em jogo com um efeito permanente (1d6): 1 odeia um colega e pode atacá-lo · 2 euforia: limite de PE dobrado, mas não recupera PE e perde 1d10 por cena · 3 alucinações: Vontade DT 20 (+5 por teste) por cena ou perde o 1º turno · 4 homicida: +2 em ataque e dano, Vontade ou ataca todos · 5 amnésia: perde poderes e talvez perícias · 6 descontrole: em dado ímpar, gasta o turno se ferindo.'],
    ]),
    reg('OP', 'Ameaças', [
      ['Montar um combate', 'Some o VD dos inimigos e compare com a soma do NEX do grupo: igual é equilibrado, metade é fácil, uma vez e meia é difícil. Aguenta-se um ou dois equilibrados antes de descansar. Terreno e experiência dos jogadores contam.'],
      ['Tamanhos', 'Furtividade / manobras: minúsculo +5/−5 · pequeno +2/−2 · médio 0 · grande −2/+2 (3m) · enorme −5/+5 (4,5m) · colossal −10/+10 (9m).'],
      ['Regras das ameaças', 'Não bloqueiam, esquivam nem contra-atacam. Crítico 20/x2, salvo indicação. Cura Acelerada: recupera o valor no começo do turno. Faro: não fica desprevenida contra quem não vê.'],
      ['Criaturas paranormais', 'Sem Sanidade: imunes a dano mental, medo e rituais de Medo. Várias juntas: use a Presença Perturbadora da maior, +1d6 por criatura extra.'],
      ['Enigma de Medo', 'Criaturas de Medo só podem ser vencidas de vez quando o grupo descobre e cumpre o seu enigma.'],
    ]),
    reg('SaH', 'Investigação', [
      ['Busca obstinada', 'Procurar pistas com +1 dado, perdendo 1d4 de SAN (2d4 na segunda vez, e assim por diante).'],
      ['Recapitular', 'Resuma o caso em voz alta: Intelecto DT 15 dá uma pista. Um sucesso por cena para o grupo.'],
      ['Compartilhar', 'Explique uma pista a alguém: com Intelecto DT 15, o mestre aponta o que importa nela. Um sucesso por cena.'],
      ['Eventos (2d6 por rodada)', '2 indício traumático (Presença DT 15 ou perde uma ação no próximo interlúdio) · 3 interrupção (alguém gasta a ação ou perde-se uma rodada) · 4 lembrança opressiva (falhar custa 1 PE) · 5 susto (1d4 mental, Vontade DT 15) · 6 a 8 nada · 9 distração (−1 dado para um) · 10 ferimento (−2 num atributo) · 11 complicação (−1 dado até alguém resolver, DT 20) · 12 ajuda (+2 para todos).'],
      ['Sucesso a qualquer custo', 'Uma vez por missão, acha a pista perdida; quem achou fica com PE máximo menor pelo próprio limite até o fim da missão.'],
    ]),
    reg('SaH', 'Medo', [
      ['Visões', 'Inquietante 1d4 (DT 15 anula) · perturbadora 1d6 (20) · assustadora 2d6 (25) · sinistra 4d4 (30) · macabra 4d8 (35) · aterrorizante 4d12 (40). Passar reduz à metade. Lugar horrível: 1 a 5 por rodada.'],
      ['Efeitos (2d10 ao chegar a 0 de SAN)', '2 encorajado · 3 adrenalina · 4 atordoado · 5 fraco · 6 frustrado · 7 falha o próximo teste · 8 desprevenido · 9 falha em Vontade · 10 histeria, −1 dado · 11 abalado · 12 alucinação (dado ímpar falha) · 13 apavorado · 14 confuso · 15 paralisado 1d4 rodadas · 16 foge · 17 desmaia · 18 trauma (pode perder 1 de atributo) · 19 enlouquecendo · 20+ morrendo. Some +1 por efeito já sofrido na cena.'],
      ['Entregar-se ao medo', 'Uma vez por sessão: role um segundo efeito com +5 e, na rodada seguinte, recupere 1d4 de SAN por nível.'],
    ]),
    reg('SaH', 'Perseguição', [
      ['Como funciona', 'Teste estendido de Atletismo: 3 sucessos antes de 3 falhas. DT 15 contra gente comum, 20 contra velozes, 25+ contra criaturas rápidas. De carro, Pilotagem. Outras perícias valem uma vez cada.'],
      ['Ações', 'Cortar caminho (−2 dados, vale 2 sucessos) · esforço extra (+1 dado, perde 1d4 PV crescente) · criar obstáculo (−1 dado, Força DT 15: DT −5 para as presas) · despistar (Furtividade: 2 sucessos ou 2 falhas) · sacrifício (falha, mas dá +1 dado aos outros) · atrapalhar (tira 2 dados de outra presa).'],
      ['Eventos (1d20)', '1 a 8 nada · 9 a 15 obstáculo: teste DT 15 ou 20, falhar dá −2 dados · 16 a 20 atalho: teste DT 15 a 25, passar dá +2 dados e falhar tira 2.'],
    ]),
    reg('SaH', 'Furtividade', [
      ['Visibilidade', 'Começa em 0; com 3 no fim da rodada, você é visto. Em grupo: a soma chegando a 5 expõe quem tiver 1 ou mais.'],
      ['Ações', 'Comum +1 · discreta 0 (−1 dado, meio deslocamento) · chamativa +2 · esconder-se −1 (Furtividade DT 15) · distrair −1 em alguém (Enganação DT 15, +5 a cada uso; falhar dá +1) · chamar atenção +2 em você e −1 num aliado.'],
      ['Eventos (1d20)', '1 e 2 perto demais: fique imóvel e sofra 1d6 mental · 3 a 5 todos +2 · 6 a 8 um +2 · 9 a 15 todos +1 · 16 e 17 um +1 · 18 e 19 nada · 20 um −1.'],
    ]),
    reg('SaH', 'Entre missões', [
      ['Fabricar em campo', 'Interlúdio com a Profissão certa (armeiro, químico, engenheiro) e kit. Consumível: 1 ação; o resto: 2. DT por categoria: 0 15 · I 20 · II 25 · III 30 · IV 35. Improvisado: DT −5, dura uma cena.'],
      ['Folga', 'Entre missões, dedique-se a um interesse com dois testes DT 20. Cada ação de interlúdio gasta nele antes dá +2.'],
      ['Relacionamento', 'Dois sucessos: 1d6 para um teste na próxima missão (3d6 com um 20 natural). Nenhum: não relaxa até resolver.'],
      ['Trabalho', 'Dois sucessos: um item cat. I a mais (II com um 20 natural). Nenhum: um problema que pode custar o emprego.'],
      ['Lazer', 'Dois sucessos: +2 PE máximos na próxima missão (+5 com um 20 natural). Nenhum: PE máximo menor pelo seu limite.'],
      ['Busca pessoal', 'Dois testes DT 25: uma pista. Com 3 ou 4 pistas, resolva em jogo; vale mais ou menos um poder de classe.'],
    ]),
    reg('SaH', 'Opcionais', [
      ['Nível e exposição', 'Separa experiência (nível = 5% de NEX) de exposição: o NEX só sobe com o paranormal (+1, +2 ou +5%, ou o círculo de cada ritual aprendido). Alterações do elemento em 25, 35, 50, 60, 75 e 90%.'],
      ['Sem Sanidade', 'PE e SAN viram Pontos de Determinação: combatente 6+PRE (+3+PRE), especialista 8 (+4), ocultista 10 (+5), sobrevivente 4 (+2 por estágio). Dano mental: um dado menor e metade dos dados.'],
      ['Ferimentos debilitantes', 'Falhar no dano massivo tira 1 dado de um atributo (1d6; 6 é superficial) em vez de derrubar. Medicina DT 20 e dormir curam.'],
      ['Evolução por patentes', 'Só cinco degraus, fichas menores e mortais. Combina com Sem Sanidade. Limite: 1, 3, 6, 10 e 15.'],
      ['Aprendizado de rituais', 'Lento: um ritual a cada NEX ímpar. Em campo: ache a fonte e passe em Ocultismo DT 15 + 5 por círculo no interlúdio.'],
      ['Conjuração complexa', 'Três rodadas (símbolo, componentes, invocação) e Ocultismo DT 20 + custo. Soma Presença ao limite de PE e libera um círculo a mais nos aprimoramentos.'],
      ['Ritual desconhecido', 'Qualquer um treinado em Ocultismo pode tentar (DT +5). Falhar causa um desastre paranormal (1d8): vira criatura, explosão elemental, 2d10 mental por círculo ou perde 1 de um atributo.'],
      ['Combate narrativo', 'Iniciativa fixa (bônus +3 por dado), dano médio e uma ação descrita por turno: simples sem teste, complexa −1 dado, extrema −2 dados. Coreografia: dano dobrado ou triplicado.'],
      ['Sem mapa', 'Distâncias por faixa: toque, próxima (6m), curta (9m), média (18m), considerável (36m), longa (90m) e longínqua (150m).'],
      ['Atributo negativo', 'Role 2d20, mais um por ponto abaixo de 0, e fique com o menor.'],
    ]),
    reg('SaH', 'Ameaças', [
      ['Invisível', 'Camuflagem total, +15 em Furtividade, alvos desprevenidos e +2 dados no ataque.'],
      ['Espectro (modelo)', 'VD = 4 × NEX do morto. Por VD: 20–40 DT 15, 2d8, Defesa e resistências +2, PV ×2, dano +5 · 60–100 DT 20, 3d8, +5, ×3, +10 · 120–160 DT 25, 4d8, +10, ×4, +20 · 180–300 DT 35, 6d8, +15, ×5, +30 · 320–400 DT 40, 8d8, +20, ×6, +40.'],
    ]),
    A.REGRAS);

  const ven = [['Arsênico', 'Ingestão', 15, '1d12 por rodada durante 1d4 rodadas'], ['Beladona', 'Ferimento', 20, 'fraco'], ['Clorofórmio', 'Inalação', 25, 'inconsciente (enjoado por 1 rodada)'], ['Curare', 'Ferimento', 20, 'imóvel por 1d6 rodadas (lento)'], ['Estricnina', 'Ferimento', 25, '2d12 por rodada durante 2d4 rodadas (metade)'], ['Inseticida', 'Inalação', 13, 'enjoado'], ['Lixo Químico', 'Contato', 20, 'debilitado (fraco)'], ['Peçonha Fraca', 'Ferimento', 15, '1d12 de dano (metade)'], ['Peçonha Potente', 'Ferimento', 20, '1d12 por rodada durante 1d4 rodadas (metade)'], ['Peçonha Mortal', 'Ferimento', 25, 'cai com −1 PV (10d6 de dano)'], ['Sonífero', 'Ingestão', 20, 'inconsciente (enjoado por 1 rodada)']];
  const CATV = { Inseticida: 1, 'Peçonha Fraca': 1, 'Peçonha Potente': 2, 'Sonífero': 1, 'Clorofórmio': 3, Curare: 3, Estricnina: 3, 'Lixo Químico': 3, 'Peçonha Mortal': 4 };
  A.EQUIP = A.EQUIP.concat(ven.map(([n, via, dt, t]) => ({ n: 'Veneno: ' + n, tipo: 'Venenos', cat: CATV[n] || 1, esp: 0.5, t: via + ', Fortitude DT ' + dt + ': ' + t + '.', f: 'OP' })));

  // Armas e proteções sem regra especial também ganham descrição.
  const DESC = { Martelo: 'Ferramenta comum que serve de arma leve; fácil de esconder.', Punhal: 'Lâmina fina, boa para golpes precisos.', Machete: 'Lâmina longa de abrir mata, com margem de ameaça maior.', Nunchaku: 'Dois bastões ligados por corrente.', Florete: 'Lâmina fina de esgrima, com margem de ameaça maior.', Machado: 'Ferramenta de cortar lenha; crítico pesado.', 'Maça': 'Cabo com cabeça de metal; dano de impacto.', Acha: 'Machado grande de guerra, para as duas mãos; crítico pesado.', Gadanho: 'Foice de colheita adaptada; crítico pesadíssimo.', Marreta: 'Martelo de demolição, lento e forte.', Montante: 'Espada enorme de duas mãos.', Picareta: 'Ferramenta de mineração que perfura fundo.', Rapieira: 'Espada de estocada leve e rápida.', Sabre: 'Espada curva de cavalaria.' };
  A.ARMAS.forEach(a => { const d = DESC[a.n]; if (d) a.t = a.t ? d + ' ' + a.t : d; });
  A.PROTECOES.forEach(p => { if (!p.t) p.t = 'Protege ' + String(p.local || 'o corpo').toLowerCase() + '. A Defesa só soma quando o ataque mira essa parte do corpo.'; });

  /* ---------- Sobrevivente (SaH) ---------- */
  A.CLASSES.push({ id: 'sobrevivente', nome: 'Sobrevivente', f: 'SaH', pv: [8, 2], pe: [2, 1], san: [8, 2], pericias: '1 + Intelecto à escolha', nPer: 1, fixas: [], porNivel: true, maxNivel: 5, nomeNivel: 'Estágio', semAttr: true, ptsBase: 3,
    profs: 'Armas simples', nomePoder: '', podNiveis: [], poderes: [], trilhaNiveis: [2, 4],
    tabela: { 1: 'Empenho', 2: 'Trilha', 3: 'Aumento de atributo', 4: 'Trilha', 5: 'Cicatrizado' },
    habs: [['Empenho', 'Em um teste de perícia, 1 PE para +2.'], ['Aumento de Atributo', 'No 3º estágio, +1 num atributo (máximo 3).'], ['Cicatrizado', 'No 5º estágio, escolha um perigo paranormal de um elemento: −1 dado para resistir a ele. Em troca, uma vez por sessão, reação: perca 1 PV permanente para ignorar um dano mental ou gasto de PE, ou 1 PE permanente para reduzir um dano físico à metade.']],
    trilhas: [
      { n: 'Durão', desc: 'Aguenta e bate forte.', f: 'SaH', autor: '', habs: [{ n: 'Durão', nex: 2, t: '+4 PV agora e +2 PV no 3º estágio.' }, { n: 'Pancada Forte', nex: 4, t: '1 PE: +1 dado no teste de ataque. Virando combatente, troca isto por −1 PE no Ataque Especial.' }] },
      { n: 'Esperto', desc: 'Resolve pensando.', f: 'SaH', autor: '', habs: [{ n: 'Esperto', nex: 2, t: 'Uma perícia treinada a mais.' }, { n: 'Entendido', nex: 4, t: 'Duas perícias (menos Luta e Pontaria): 1 PE soma 1d4. Virando especialista, troca isto por −1 PE no Perito.' }] },
      { n: 'Esotérico', desc: 'Sente o Outro Lado.', f: 'SaH', autor: '', habs: [{ n: 'Esotérico', nex: 2, t: 'Ação padrão e 1 PE: sente energias paranormais em alcance curto.' }, { n: 'Iniciado', nex: 4, t: 'Aprende um ritual de 1º círculo; virando ocultista, ele se soma aos três iniciais.' }] }],
    viraAgente: 'Treinamento especial: ao entrar na Ordem, troque a classe na ficha e comece em NEX 5% com os números da classe nova (a sua trilha de sobrevivente fica anotada em Habilidades).' });

  // Ordem de leitura em todas as listas: Livro de Regras, Sobrevivendo ao Horror, Achromatopsia.
  const ORD = { OP: 0, SaH: 1, Acr: 2 }, ordenar = xs => xs.sort((a, b) => ORD[a.f] - ORD[b.f]);
  [A.CONDICOES, A.NARRATIVAS].forEach(xs => xs.forEach(x => { x.f = x.f || 'Acr'; }));
  ['ORIGENS', 'ARMAS', 'MODS_ARMA', 'MODS_PROTECAO', 'PROTECOES', 'EQUIP', 'RITUAIS', 'PODERES', 'MALDICOES', 'ESPECIAIS'].forEach(k => ordenar(A[k]));
  A.CLASSES.forEach(c => { c.f = c.f || 'Acr'; ordenar(c.poderes); ordenar(c.trilhas); });
  A.CREDITOS = 'Ordem Paranormal RPG: criação de Rafael “Cellbit” Lange, publicado pela Jambô Editora (Livro de Regras e Sobrevivendo ao Horror). Este livro do site é um resumo de fãs, não oficial, só com a mecânica em palavras próprias: para as regras completas, a ambientação e as missões, use os livros oficiais. ' + A.CREDITOS;
})(window.HB);
