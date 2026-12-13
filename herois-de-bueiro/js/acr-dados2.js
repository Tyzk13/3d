// Achromatopsia · equipamento: armas, munições, modificações, proteções e equipamento geral.
window.HB = window.HB || {};
(function (HB) {
  const A = HB.ACR = HB.ACR || {};
  // Arma: [nome, grupo, categoria, dano, crítico, alcance, tipo de dano, espaços, descrição]
  const G = (grupo, xs) => xs.map(([n, cat, dano, crit, alc, tipo, esp, t]) => ({ n, g: grupo, cat, dano, crit, alc: alc || '—', tipo, esp, t }));
  A.ARMAS = [].concat(
    G('Simples · corpo a corpo leve', [['Estaca', 0, '1d6', 'x2', '', 'Perfuração', 1, 'Madeira ou metal pontudo para alvos vulneráveis.'], ['Adaga', 0, '1d4', '19', '', 'Corte', 1, 'Ágil. +5 para ocultar.'], ['Wakizashi', 1, '1d6', '19', '', 'Corte', 1, 'Ágil. Veterano em Luta: usa com Katana como se tivesse Combater com Duas Armas (com o poder, sem penalidade).'], ['Cassetete', 0, '1d4', 'x2', '', 'Impacto', 1, 'Dano não letal.'], ['Lâmina Curta', 0, '1d6', 'x3', '', 'Corte', 1, 'Ágil. Entre espada e adaga.']]),
    G('Simples · corpo a corpo uma mão', [['Cutelo', 1, '1d10', 'x2', '', 'Corte', 1, 'Faca grande de açougue.'], ['Porrete', 0, '1d8', 'x2', '', 'Impacto', 1, 'Bastão curto e robusto.']]),
    G('Simples · corpo a corpo duas mãos', [['Lança Extensa', 1, '1d10', 'x2', 'Médio', 'Perfuração', 2, 'Lança longa, também arremessável.'], ['Macuahuitl', 1, '1d10', 'x3', '', 'Corte', 2, 'Clava com obsidiana; com metade dos PV as lâminas quebram e vira 1d8 de impacto.']]),
    G('Simples · arremesso leve', [['Dardo de Caça', 0, '1d6', 'x2', 'Curto', 'Perfuração', 1, 'Pode levar líquido (veneno). Em pacote: 1 = 6 dardos.']]),
    G('Simples · disparo', [['Zarabatana', 0, '1d4', 'x2', 'Curto', 'Perfuração', 1, 'Dardos com líquido. Munição: dardos.'], ['Besta Leve', 0, '1d8', 'x2', 'Curto', 'Perfuração', 1, 'Uma mão; recarregar é movimento com as duas mãos. Pré-carregável.'], ['Arco Curto', 0, '1d6', '19', 'Curto', 'Perfuração', 1, 'Manobrável. Munição: flechas.'], ['Estilingue', 0, '?', 'x2', 'Curto', 'Impacto', 1, 'Munição indefinida: dano conforme o que lançar.'], ['Funda', 0, '?', 'x2', 'Curto', 'Impacto', 1, 'Munição indefinida.']]),
    G('Simples · fogo', [['Glock-17', 1, '2d8', '19', 'Curto', 'Balístico', 1, 'Pistola. 17 balas curtas.'], ['M1911', 1, '1d12', '19/x3', 'Curto', 'Balístico', 1, 'Pistola clássica. 9 balas.'], ['PP', 1, '1d8', '17', 'Curto', 'Balístico', 1, '+5 para ocultar. 7 balas.'], ['Cano Curto', 1, '4d6', 'x2', 'Curto', 'Balístico', 2, 'Escopeta desajeitada (−1 dado no ataque). 2 cartuchos.'], ['UZI', 1, '2d6', '19', 'Curto', 'Balístico', 1, 'Automática, cadência 2. 16 balas.'], ['Carabina', 1, '2d10', 'x3', 'Longo', 'Balístico', 2, 'Balas longas. 12 balas.'], ['FBP', 1, '2d6', '18', 'Médio', 'Balístico', 2, 'Automática, cadência 2. 21 balas.']]),
    G('Tática · corpo a corpo leve', [['Garra Acoplada', 1, '1d6', '19/x3', '', 'Corte', 1, 'Não precisa sacar; não combina com soqueira.'], ['Neko-te', 0, '1d6', 'x2', '', 'Corte', 1, '+2 para escalar; bloqueio total permite ataque por 1 PE e reação.'], ['Karambit', 1, '1d6', '19/x3', '', 'Corte', 1, 'Ágil. +5 para ocultar.']]),
    G('Tática · corpo a corpo uma mão', [['Bastão Retrátil', 1, '1d6/1d8', '18', '', 'Impacto', 1, 'Retrair ou estender é movimento; retraído: x2 e 0 espaços.'], ['Bastão de Choque', 1, '1d6/1d8 + 1d6', 'x2', '', 'Impacto + Eletricidade', 1, 'Crítico deixa Eletrificado 1 rodada.'], ['Chicote', 1, '2d4', '19', '', 'Impacto', 1, 'Ágil, não letal, +2 para desarmar e agarrar.'], ['Espada Serrilhada', 2, '2d6', 'x3', '', 'Corte', 2, 'Desajeitada; crítico deixa Sangrando.'], ['Hunga Munga', 1, '1d8', '19', '', 'Corte', 1, '+2 para Fintar.'], ['Mangual', 1, '2d4', '19', '', 'Perfuração', 1, 'Esfera com espinhos na corrente.'], ['Kusarigama', 1, '1d6/1d6', 'x3', 'Curto', 'Corte/Impacto', 2, '+5 para desarmar e agarrar.'], ['Tridente', 1, '1d10', 'x3', 'Curto', 'Perfuração', 1, '+2 na Defesa e para derrubar e desarmar; arremessável.'], ['Rapieira', 1, '2d4', '19', '', 'Corte', 1, 'Ágil.'], ['Sabre', 1, '1d10', 'x2', '', 'Corte', 1, 'Ágil.'], ['Shuang Gou', 1, '1d10', 'x3', '', 'Corte', 2, '+5 para desarmar.']]),
    G('Tática · corpo a corpo duas mãos', [['Foice', 2, '2d8', 'x3', '', 'Corte', 2, 'Ágil; +2 para empurrar.'], ['Lâmina Energizada', 2, '2d6', '19', '', 'Eletricidade', 2, 'Eletrônica. Movimento carrega um disparo de 12m (veterano em Tecnologia: livre).'], ['Odachi', 1, '2d6', '19/x3', '3m', 'Corte', 3, 'Desajeitada; ataca a 3m.']]),
    G('Tática · arremesso', [['Kunai', 0, '1d6', 'x3', 'Curto', 'Corte', 1, 'Ágil. Pacote de 10.'], ['Shuriken', 0, '2d4', '19', 'Curto', 'Corte', 1, 'Ágil. Pacote de 8.'], ['Bumerangue Laminado', 1, '1d6/1d6', '19', 'Médio', 'Corte', 1, 'Ágil; acerta na ida e na volta com o mesmo teste.']]),
    G('Tática · disparo', [['Besta Acoplada', 1, '1d8', '19', 'Médio', 'Perfuração', 1, 'No antebraço; atira livre uma vez por rodada; recarregar é movimento.'], ['Arpão', 2, '3d6', '18', 'Médio', 'Perfuração', 2, 'Ao acertar, agarra com +5 e puxa o alvo. Munição: corda.'], ['Besta de Cano Duplo', 2, '1d10/1d10', '19', 'Médio', 'Perfuração', 2, 'Dois projéteis; flechas duram 4 cenas.']]),
    G('Tática · fogo', [['MAC 11', 1, '1d6', '19', 'Curto', 'Balístico', 1, 'Automática, cadência 4, +5 para ocultar. 20 balas.'], ['Desert Eagle', 1, '1d12+4', '19/x3', 'Médio', 'Balístico', 1, 'Pistola de grosso calibre. 9 balas.'], ['M12', 1, '2d4', '18/x3', 'Médio', 'Balístico', 1, 'Automática, cadência 3. 20 balas.'], ['MP7', 1, '2d8', 'x3', 'Médio', 'Balístico', 1, 'Automática, cadência 2. 40 balas.'], ['Revólver Perfurante', 2, '2d8', '18/x3', 'Médio', 'Eletricidade', 1, 'Eletrônico. Movimento carrega tiro em linha de 18m com +1 dado (recarga 2 rodadas). Bateria nuclear.'], ['Revólver Pimenteiro', 1, '2d6', '19', 'Curto', 'Balístico', 1, 'Automática, cadência 6 (até acabar). Sempre conta balas. 6 balas.'], ['Sten', 1, '1d8', '17', 'Curto', 'Balístico', 1, 'Automática, cadência 3. 32 balas.'], ['AA12', 3, '3d6', '18', 'Curto', 'Balístico', 2, 'Espingarda automática, cadência 2. 8 cartuchos.'], ['AK-47', 2, '2d10', '19/x3', 'Médio', 'Balístico', 2, 'Automática, cadência 2. 30 balas longas.'], ['AK-74', 2, '2d12', '19/x3', 'Médio', 'Balístico', 2, 'Mais precisa, menos cadência. 30 balas.'], ['Canhão de Plasma', 2, '2d12', '18/x3', 'Médio', 'Fogo', 2, 'Eletrônica; crítico deixa Ardente; após 3 ataques precisa resfriar 1 rodada ou quebra.'], ['FAMAS', 3, '1d20', '19', 'Longo', 'Balístico', 2, 'Automática, cadência 2. 25 balas.'], ['FN FAL', 1, '2d8', '18/x3', 'Médio', 'Balístico', 2, 'Automática, cadência 2. 20 balas.'], ['M16', 1, '1d12', '18', 'Médio', 'Balístico', 2, 'Automática, cadência 2. 30 balas.'], ['M39', 2, '2d12', '19', 'Longo', 'Balístico', 3, 'Sniper; treinado e mirando: +2 na margem. 20 balas.'], ['M82', 3, '4d12', 'x2', 'Extremo', 'Balístico', 3, 'Treinado e mirando +2 na margem (veterano +5). 5 balas.'], ['MP5', 1, '2d6', '18/x3', 'Curto', 'Balístico', 2, 'Automática, cadência 2. 15 balas.'], ['P90', 2, '2d10', '19', 'Longo', 'Balístico', 2, 'Automática, cadência 4. 50 balas.'], ['Railgun', 3, '4d12', 'x3', 'Longo', 'Eletricidade', 3, 'Eletrônica; acerta todos numa linha de 27m; depois fica inutilizável até o próximo turno.'], ['Remington 870', 2, '4d8', 'x3', 'Curto', 'Balístico', 2, 'Espingarda de bomba. 6 cartuchos.'], ['SPAS-12', 3, '4d6', '19', 'Curto', 'Balístico', 2, 'Cadência 2 (o 2º tiro com −1 dado). 8 cartuchos.'], ['Thompson', 2, '2d6', '18', 'Médio', 'Balístico', 3, 'Automática, cadência 3. 100 balas.']]),
    G('Pesada · corpo a corpo duas mãos', [['Claymore', 2, '3d6', 'x4', '', 'Corte', 4, 'Exige For 3 (senão −1 dado e −5).'], ['Espadão Serrilhado', 2, '3d6', 'x3', '', 'Corte', 4, 'Desajeitada; exige For 4; crítico deixa Dilacerado.'], ['Foice Grande', 3, '3d8', 'x4', '', 'Corte', 5, 'Exige For 4.'], ['Lança Pesada', 1, '2d8', '19/x3', 'Curto', 'Perfuração', 3, 'Exige For 3 (sem ela, não arremessa).'], ['Maça Pesada', 1, '4d4', '19/x3', '', 'Impacto', 3, 'Exige For 3.'], ['Mangual Gigante', 1, '4d4', '18', '', 'Perfuração', 3, 'Exige For 3.'], ['Machado de Batalha', 2, '3d8', '19/x3', '', 'Corte', 4, 'Exige For 3.'], ['Martelo de Guerra', 2, '3d8', 'x4', '', 'Impacto', 5, 'Exige For 4.']]),
    G('Pesada · fogo', [['Fat Mac', 3, '8d8', 'x2', 'Longo', 'Balístico', 5, 'Exige For 4; treinado e mirando +2 na margem (veterano +5). 1 bala massiva.'], ['Minigun', 3, '1d6', 'x2', 'Médio', 'Balístico', 6, 'Exige For 4 ou montar (ação completa); cadência 6. 90 balas.'], ['RPG', 2, '7d8', '19', 'Médio', 'Impacto', 2, 'Raio de 3m; exige For 3. 1 foguete.'], ['RPK', 1, '4d4', '19/x3', 'Longo', 'Balístico', 3, 'Automática, cadência 4; sem bipé −5 (For 3 anula). 40 balas.']]),
  );
  A.HAB_ARMAS = [
    ['Armas Ágeis', 'Usam Agilidade em vez de Força no ataque e no dano: Adaga, Bumerangue Laminado, Chicote, Foice, Karambit, Kunai, Lâmina Curta, Rapieira, Sabre, Shuriken, Wakizashi.'],
    ['Armas Automáticas', 'Tiro único ou rajada (−1 dado no ataque, +1 dado de dano).'],
    ['Alta Cadência', 'Mais de um disparo por ação Agredir, um teste por tiro; cada erro dá −1 dado cumulativo nos seguintes; trocar de alvo −5 cumulativo. Cadência: AA12/AK-47/FAMAS/FBP/FN FAL/M16/MP5/MP7/UZI 2; M12/Sten/Thompson 3; MAC 11/P90/RPK 4; Minigun/Revólver Pimenteiro 6; SPAS-12 2 (o 2º com −1 dado).'],
    ['Armas Eletrônicas', 'Afetadas por P.E.M. e Amaldiçoar Tecnologia: Canhão de Plasma, Lâmina Energizada, Railgun, Revólver Perfurante.'],
    ['Desajeitada', '−1 dado no ataque: Cano Curto, Espada Serrilhada, Espadão Serrilhado, Odachi.'],
    ['Em Pacotes', 'Com Contagem de Munição: Dardo de Caça 6, Kunai 10, Shuriken 8 por item.'],
    ['Munição Indefinida', 'Estilingue e Funda: dano conforme a munição, decidido pelo mestre.'],
    ['Pré-Carregar', 'Uma ação de interlúdio deixa carregada para atacar como ação livre no primeiro turno: bestas (incluindo Acoplada, Leve e de Cano Duplo) e balestra.'],
    ['Munições novas', 'Balas Massivas (cat. II, dura 2 cenas, Fat Mac). Bateria Nuclear (cat. II, dura a missão). Corda (cat. 0, dura a missão). Dardos (cat. 0, caixa dura a missão). Foguete (cat. I).'],
  ];
  // Modificações: [nome, para, efeito]
  A.MODS_ARMA = [
    ['Afiada', 'Corpo a corpo, arremesso', '+1 dado de dano do mesmo tipo.'], ['Balanceada', 'Corpo a corpo', 'Habilidades que exigem ataque custam −1 PE.'], ['Dupla', 'Corpo a corpo', 'Lâmina nas duas pontas: 2 ataques com −1 dado.'],
    ['Enrigecida', 'Corpo a corpo', 'Dobra o PV da arma e +5 na RD de bloqueio.'], ['Estendida', 'Corpo a corpo / disparo', '+1,5m de alcance (disparo: dobra o alcance).'], ['Fenda de Apoio', 'Corpo a corpo', 'Errando, pode atacar de novo o mesmo ser (uma vez por ser).'],
    ['Gancho', 'Corpo a corpo', '+5 em manobras.'], ['Guarda', 'Corpo a corpo', '+3 na Defesa (duas com Guarda e Combater com Duas Armas: +6).'], ['Hidrofóbica', 'Qualquer / munição', 'Anula penalidades submerso.'],
    ['Massiva', 'Corpo a corpo, arremesso, disparo', '+1 no multiplicador, +1 espaço.'], ['Perfurante', 'Corpo a corpo, arremesso, munição', 'Ignora 5 de RD.'], ['Serrilhada', 'Corpo a corpo', '+5 no dano.'],
    ['Simplificada', 'Qualquer', 'Anula penalidade por não proficiência.'], ['Tênue', 'Corpo a corpo, arremesso', 'Vira arma ágil (não pesadas).'], ['Autorretrátil', 'Arremesso', 'Volta para a mão no fim do turno.'],
    ['Certeira', 'Arremesso', '+2 no ataque.'], ['Cruel', 'Arremesso', '+2 no dano.'], ['Discreta', 'Arremesso', '+5 para ocultar e −1 espaço.'], ['Explosiva', 'Arremesso', '+2d6 de dano.'],
    ['Perigosa', 'Arremesso', '+2 na margem.'], ['Tática', 'Arremesso', 'Saca como ação livre.'], ['Corpo Leve', 'Disparo', 'Uma vez por rodada, Agredir como ação livre.'],
    ['Baioneta', 'Fogo', 'Baioneta 1d6 de corte, conta como ágil.'], ['Bipé Retrátil', 'Fogo', 'Apoiada: +2 ataque, +2 dano, +1 margem.'], ['Coronha Recuada', 'Fogo', '50% (par em 1d10) de ignorar a penalidade por errar em Alta Cadência.'],
    ['Gatilho Frouxo', 'Fogo', '+1 de cadência.'], ['Lança Granadas', 'Fogo duas mãos', 'Duas granadas; lança como movimento em alcance longo, uma vez por rodada.'], ['Pente Extenso', 'Fogo', '+50% de capacidade (não revólveres).'],
    ['Visor Noturno', 'Fogo', 'Anula camuflagem por escuridão e dá visão no escuro.'], ['Fragmentada', 'Munição', '+2d4 de perfuração no alvo e adjacentes.'], ['Hipercarga', 'Bateria nuclear', 'Movimento: +1 dado e +1 multiplicador num ataque; usar mais vezes que a Agi na cena quebra.'],
    ['Traçante', 'Munição', 'Alvo atingido sofre −5 na Defesa por 1 rodada.'],
  ].map(([n, para, t]) => ({ n, para, t }));
  // Proteções: [nome, tipo, defesa, local, categoria, espaços, texto]
  A.PROTECOES = [
    ['Proteção Média', 'Média', 7, '', 1, 4, 'Couro pesado ou kevlar; resistência 1 a balístico, corte, impacto e perfuração.'], ['Escudo Médio', 'Média', 4, '', 1, 3, 'Equilíbrio entre proteção e mobilidade.'], ['Escudo Pesado', 'Pesada', 8, '', 2, 5, 'Metal reforçado, difícil de manejar.'],
    ['Capacete Leve', 'Leve', 2, 'Cabeça', 0, 1, ''], ['Capacete Pesado', 'Pesada', 5, 'Cabeça', 1, 3, ''], ['Cotoveleira Leve', 'Leve', 2, 'Cotovelo e antebraço', 0, 1, ''], ['Cotoveleira Pesada', 'Pesada', 5, 'Cotovelo e antebraço', 1, 3, ''],
    ['Ombreira Leve', 'Leve', 2, 'Ombros e pescoço', 0, 1, ''], ['Ombreira Pesada', 'Pesada', 5, 'Ombros e pescoço', 1, 3, ''], ['Tornozeleira Leve', 'Leve', 2, 'Tornozelo e pé', 0, 1, ''], ['Tornozeleira Pesada', 'Pesada', 5, 'Tornozelo e pé', 1, 3, ''],
  ].map(([n, tipo, def, local, cat, esp, t]) => ({ n, tipo, def, local, cat, esp, t }));
  A.REGRAS_PROTECAO = 'Defesa Local só soma quando o ataque mira aquela parte do corpo. Proteções Médias ficam entre leves e pesadas (Combatente e Especialista usam; Ocultistas usam leves); modificações de pesadas servem nelas e efeitos que variam usam a média. O Escudo conta como proteção leve.';
  A.MODS_PROTECAO = [
    ['Camuflada', '+5 em Furtividade (leve ou média).'], ['Elétrica', 'Atacado, causa Agi × d4 de eletricidade no atacante.', 'Miguelxinho'], ['Espaçosa', '+3 espaços de inventário.'], ['Espinhosa', 'Atacado, causa Vig × d4 de perfuração no atacante.'],
    ['Estabilizadora', '+5 contra manobras.'], ['Flexível', '+4 em Esquiva (leve ou média).'], ['Peso Pena', '+1 dado em testes de Agi e For (exceto Pontaria), −2 na Defesa.', 'Miguelxinho'], ['Termodinâmica', '+5 contra clima e RD 5 a frio e fogo.'],
  ].map(([n, t, autor]) => ({ n, para: 'Proteção', t, autor: autor || '' }));
  // Equipamento geral: [nome, tipo, categoria, espaços, texto]
  A.EQUIP = [
    ['Bomba Relógio', 'Explosivo', 1, 1, 'Temporizador de 1 a 4 rodadas ou sensor de movimento (3m): 10d8 de impacto em raio de 9m.'],
    ['Desestabilizador Sísmico', 'Explosivo', 1, 1, 'Raio de 6m: Acrobacia (DT Agi) ou Caído e Lento 1d4 rodadas; pode desabar estruturas frágeis.'],
    ['Granada Adesiva', 'Explosivo', 1, 1, 'Ataque de Pontaria (Agi) para grudar: 10d6 de impacto no alvo e 5d6 na área; numa superfície, 6d6 em todos.'],
    ['Granada Corrosiva', 'Explosivo', 1, 1, '4d6 químico e −10 de RD (Reflexos DT Agi reduz à metade).'],
    ['Granada de Espuma', 'Explosivo', 0, 1, 'Parede côncava de 6m × 3m (Defesa 0, RD 5, PV = Agi × 10, perde 10 por rodada).'],
    ['Granada de Pimenta', 'Explosivo', 0, 1, 'Quem não usa máscara fica Enjoado e Cego (Fortitude DT Vig evita uma; passando por 5, ambas).'],
    ['Granada Gélida', 'Explosivo', 1, 1, '6d6 de frio e Lento (Reflexos DT Agi: metade e sem Lento).'],
    ['Granada Neurotóxica', 'Explosivo', 1, 1, '−5 em Vontade e −1 dado em Int e Pre (Vontade DT Pre anula).'],
    ['Mina Terrestre', 'Explosivo', 0, 2, 'Pisou, explodiu: 8d6 de impacto.'],
    ['P.E.M.', 'Explosivo', 1, 1, '6d6 de eletricidade e Eletrificado (Fortitude DT Vig: metade e sem condição); objetos tecnológicos sofrem 4× e ignoram RD.'],
    ['Aljava', 'Operacional', 1, 1, 'Recarregar flechas vira ação livre.'],
    ['Anabolizante', 'Operacional', 1, 1, '+1 em For, Agi ou Vig até o próximo interlúdio; 2º uso na missão −5 em Acrobacia e Reflexos; 3º parada cardíaca (Morrendo); 4º em diante perde 2d10 PV máximo.', 'Kaio'],
    ['Bainha Engatilhada', 'Operacional', 1, 1, 'Sacar a espada de uma mão já inclui um ataque.', 'Kaio'],
    ['Bandagem', 'Operacional', 0, 1, 'Ação padrão e Medicina DT 15: 2d4+2 PV (20 natural: 3d6+3). 2 usos.'],
    ['Botas Magnéticas', 'Operacional', 1, 1, '+5 em Wall-Run e anda no teto metálico.'],
    ['Bracelete', 'Operacional', 1, 1, '+2 de RD ao bloquear (Aprimorado: +5). Conta como vestimenta.'],
    ['Câmera Profissional', 'Operacional', 1, 1, 'Fotografar (movimento) dá +5 para Revisar Documentos.'],
    ['Capacete de Minerador', 'Operacional', 1, 1, 'Capacete leve com lanterna tática ou de luz negra; cone de 9m.', 'Luxe'],
    ['Curativo', 'Operacional', 0, 1, 'Movimento e Medicina DT 10: 1d6+1 PV (20 natural: 2d4+2).'],
    ['Diário Pessoal', 'Operacional', 0, 1, 'Uma ação de interlúdio escrevendo: +2 em Atualidades.'],
    ['Drone', 'Operacional', 1, 1, 'Controle até 400m; 15 PV, RD 5 (exceto eletricidade), Defesa 18; Furtividade com Intelecto.'],
    ['Escuta', 'Operacional', 0, 0.5, 'Comunicação em alcance extremo.'],
    ['Fio de Nylon', 'Operacional', 0, 1, '50m, aguenta 200 kg.'],
    ['Guarda-Chuva Falso', 'Operacional', 1, 1, 'Esconde arma de 1 espaço (+10 para ocultar) e a ejeta.'],
    ['Kit Médico', 'Operacional', 1, 2, 'Ação completa e Medicina DT 20: 3d6+3 PV (20 natural: 4d8+4). 3 usos; para levantar, +5 e gasta 2 usos.'],
    ['Lanterna de Luz Negra', 'Operacional', 1, 1, 'Revela sujeira e tinta invisível; cone de 6m invisível para criaturas.'],
    ['Luvas Táticas', 'Operacional', 1, 1, '+2 em Luta para agarrar e agredir e em Atletismo para escalar.'],
    ['Mochila de Acampamento', 'Operacional', 2, 0, '+5 de carga. Exige For 2.'],
    ['Modulador de Voz', 'Operacional', 2, 1, 'Impactar (+5 Diplomacia), Intimidar (+2/+5 sem ser visto) ou Replicar voz (+2/+5 em Enganação).'],
    ['Óculos Inteligente', 'Operacional', 2, 1, '+2 em Investigação, Percepção e Pontaria; +5 em Atualidades para traduzir.'],
    ['Pílula de Antidepressivo', 'Pílula', 1, 0.5, 'Fim do turno: +2d6 SAN e sai de Insano (máx. Presença por missão).'],
    ['Pílula de Antídoto', 'Pílula', 1, 0.5, 'Sai de Envenenado e fica imune a venenos 1d4 rodadas.'],
    ['Pílula para Azia', 'Pílula', 1, 0.5, 'Sai de Enjoado e fica imune 1d4 rodadas.'],
    ['Pílula de Cafeína', 'Pílula', 1, 0.5, '+2 em Atletismo, Reflexos e Esquiva (máx. Vigor por missão; depois +1, −5 PV e Enjoado).'],
    ['Pílula de Calmante', 'Pílula', 1, 0.5, 'Sai de Abalado ou Frustrado e fica imune 1d4 rodadas.'],
    ['Pílula para Concentração', 'Pílula', 0, 0.5, '+2 em Investigação e Percepção e +5 contra Fascinado por 1d4 rodadas.'],
    ['Pílula para Dor', 'Pílula', 1, 0.5, 'Sai de Fraco e fica imune 1d4 rodadas.'],
    ['Pílula de Sonífero', 'Pílula', 0, 0.5, 'Dormir com uma categoria de descanso acima.', 'Kaio'],
    ['Pochete', 'Operacional', 0, 0, '+1 de carga.'],
    ['Roupa de Lã', 'Operacional', 1, 2, '+10 contra frio, −5 contra calor.'],
    ['Sapato Retrátil', 'Operacional', 0, 1, 'Lâmina no bico (conta como adaga); vestimenta; aceita modificações de arma.'],
    ['Tornozeleira Eletrônica', 'Operacional', 1, 1, 'Uma vez por cena, 1 PE e 2d4 de eletricidade: +1 ação de movimento por turnos iguais ao Vigor. Conta como tornozeleira leve.'],
    ['Indutor de Sonho', 'Paranormal', 2, 1, 'No interlúdio, 2 PE: sonho lúcido com ações de interlúdio extras; itens feitos lá pedem Ocultismo DT 20 (+5 por item); depois sono ruim.'],
    ['MiMEM', 'Paranormal', 2, 0.5, 'Medidor de estabilidade da membrana de bolso; menos confiável.'],
    ['Frasco de veneno', 'Veneno', 1, 1, '4 cargas. Categorias: Arsênico I, Beladona I, Clorofórmio III, Curare III, Estricina III, Inseticida I, Lixo Químico III, Peçonha Fraca I, Peçonha Mortal IV, Peçonha Potente II, Sonífero I. Tampa: contato, ferimento, inalação ou ingestão.'],
  ].map(([n, tipo, cat, esp, t, autor]) => ({ n, tipo, cat, esp, t, autor: autor || '' }));
  A.MODS_EXPLOSIVO = [['Compacta', 'Área à metade, dobra os dados de dano.'], ['Discreta', '+5 para ocultar e −1 espaço.'], ['Larga', '+6m de área (granadas).'], ['Potente', '+50% de dados de dano.'], ['Tática', 'Saca livre e lança como movimento (granadas).'], ['Teleguiado', '+5 no ataque (foguetes).']].map(([n, t]) => ({ n, para: 'Explosivo', t }));
})(window.HB);
