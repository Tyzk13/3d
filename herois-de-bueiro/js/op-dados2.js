// Ordem Paranormal · armas, modificações, proteções, equipamento, poderes paranormais e condições (OP e SaH), resumidos.
(function (HB) {
  const A = HB.ACR;
  /* ---------- armas: [nome, cat, dano, crítico, alcance, tipo, espaços, texto] ---------- */
  const T = { C: 'Corte', I: 'Impacto', P: 'Perfuração', B: 'Balístico', F: 'Fogo', E: 'Energia' };
  const arm = (g, xs) => xs.map(([n, cat, dano, crit, alc, tipo, esp, t]) => ({ n, g, cat, dano, crit, alc: alc || '—', tipo: T[tipo] || tipo, esp, t: t || '' }));
  A.juntar(A.ARMAS, [].concat(
    arm('Simples · disparo', [['Pregador Pneumático', 0, '1d4', 'x4', 'Curto', 'P', 1, 'Conta como arma de fogo; o rolo de pregos dura a missão.'],
      ['Estilingue (SaH)', 0, '1d4', 'x2', 'Curto', 'I', 1, 'Duas mãos. Soma Força no dano; lança granadas em alcance longo.']]),
    arm('Simples · fogo', [['Revólver Compacto', 1, '2d4', '19/x3', 'Curto', 'B', 1, 'Leve, balas curtas (5 tiros). Treinado em Crime, não ocupa espaço.']]),
    arm('Tática · corpo a corpo', [['Baioneta', 0, '1d4', '19', '', 'P', 1, 'Leve. Movimento para fixar em arma de fogo de duas mãos: vira ágil, duas mãos, 1d6; atirar tem −1 dado.'],
      ['Faca Tática', 1, '1d6', '19', 'Curto', 'C', 1, 'Leve, ágil. +2 no contra-ataque; bloqueando, 2 PE e a faca dão +20 de RD.'],
      ['Gancho de Carne', 0, '1d4', 'x4', '', 'P', 1, 'Leve. Com corda ou corrente alcança 4,5m e ocupa 2.'],
      ['Bastão Policial', 1, '1d6', 'x2', '', 'I', 1, 'Uma mão, ágil. Esquivando, +1 na Defesa.'],
      ['Picareta', 0, '1d6', 'x4', '', 'P', 1, 'Uma mão.']]),
    arm('Tática · arremesso', [['Shuriken (SaH)', 1, '1d4', 'x2', 'Curto', 'P', 0.5, 'Pacote dura duas cenas. Veterano em Pontaria: 1 PE por outro ataque no mesmo alvo, uma vez por rodada.']]),
    arm('Tática · fogo', [['Pistola Pesada', 1, '2d8', '18', 'Curto', 'B', 1, 'Uma mão com −1 dado (duas mãos anulam). Balas curtas, 10 tiros.'],
      ['Espingarda de Cano Duplo', 2, '4d6', 'x3', 'Curto', 'B', 2, 'Duas mãos, cartuchos. Os dois canos: −1 dado e 6d6. Movimento para recarregar.']]),
  ), 'SaH');
  A.juntar(A.ARMAS, [].concat(
    arm('Simples · corpo a corpo leve', [['Coronhada', 0, '1d4', 'x2', '', 'I', 0, 'Com arma de fogo; 1d6 se for de duas mãos.'], ['Faca', 0, '1d4', '19', 'Curto', 'C', 1, 'Ágil, pode arremessar.'],
      ['Martelo', 0, '1d6', 'x2', '', 'I', 1], ['Punhal', 0, '1d4', 'x3', '', 'P', 1, 'Ágil.']]),
    arm('Simples · corpo a corpo uma mão', [['Bastão', 0, '1d6', 'x2', '', 'I', 1, 'Com as duas mãos, 1d8.'], ['Machete', 0, '1d6', '19', '', 'C', 1], ['Lança', 0, '1d6', 'x2', 'Curto', 'P', 1, 'Pode arremessar.']]),
    arm('Simples · corpo a corpo duas mãos', [['Cajado', 0, '1d6', 'x2', '', 'I', 2, 'Ágil. Serve como duas armas para Combater com Duas Armas.']]),
    arm('Simples · disparo', [['Arco', 0, '1d6', 'x3', 'Médio', 'P', 2, 'Duas mãos, flechas.'], ['Besta', 0, '1d8', '19', 'Médio', 'P', 2, 'Duas mãos, flechas. Movimento para recarregar.']]),
    arm('Simples · fogo', [['Pistola', 1, '1d12', '18', 'Curto', 'B', 1, 'Leve, balas curtas.'], ['Revólver', 1, '2d6', '19/x3', 'Curto', 'B', 1, 'Leve, balas curtas.'],
      ['Fuzil de Caça', 1, '2d8', '19/x3', 'Médio', 'B', 2, 'Duas mãos, balas longas.']]),
    arm('Tática · corpo a corpo leve', [['Machadinha', 0, '1d6', 'x3', 'Curto', 'C', 1, 'Pode arremessar.'], ['Nunchaku', 0, '1d8', 'x2', '', 'I', 1, 'Ágil.']]),
    arm('Tática · corpo a corpo uma mão', [['Corrente', 0, '1d8', 'x2', '', 'I', 1, '+2 para desarmar e derrubar.'], ['Espada', 1, '1d8', '19', '', 'C', 1, 'Com as duas mãos, 1d10.'],
      ['Florete', 1, '1d6', '18', '', 'C', 1, 'Ágil.'], ['Machado', 1, '1d8', 'x3', '', 'C', 1], ['Maça', 1, '2d4', 'x2', '', 'I', 1]]),
    arm('Tática · corpo a corpo duas mãos', [['Acha', 1, '1d12', 'x3', '', 'C', 2], ['Gadanho', 1, '2d4', 'x4', '', 'C', 2], ['Katana', 1, '1d10', '19', '', 'C', 2, 'Ágil. Veterano em Luta usa com uma mão.'],
      ['Marreta', 1, '3d4', 'x2', '', 'I', 2], ['Montante', 1, '2d6', '19', '', 'C', 2], ['Motosserra', 1, '3d6', 'x2', '', 'C', 2, '−1 dado no ataque. Cada 6 no dano rola mais um dado. Movimento para ligar.']]),
    arm('Tática · disparo', [['Arco Composto', 1, '1d10', 'x3', 'Médio', 'P', 2, 'Soma Força no dano.'], ['Balestra', 1, '1d12', '19', 'Médio', 'P', 2, 'Movimento para recarregar.']]),
    arm('Tática · fogo', [['Submetralhadora', 1, '2d6', '19/x3', 'Curto', 'B', 1, 'Uma mão, automática, balas curtas.'], ['Espingarda', 1, '4d6', 'x3', 'Curto', 'B', 2, 'Cartuchos. Metade do dano em médio ou mais.'],
      ['Fuzil de Assalto', 2, '2d10', '19/x3', 'Médio', 'B', 2, 'Automática, balas longas.'], ['Fuzil de Precisão', 3, '2d10', '19/x3', 'Longo', 'B', 2, 'Balas longas. Veterano em Pontaria e mirando: +5 na margem.']]),
    arm('Pesada', [['Bazuca', 3, '10d8', 'x2', 'Médio', 'I', 2, 'Também atinge raio de 3m (Reflexos DT Agi, metade). Movimento para recarregar.'],
      ['Lança-chamas', 3, '6d6', 'x2', 'Curto', 'F', 2, 'Linha de 1,5m; um ataque contra todos; deixa em chamas.'],
      ['Metralhadora', 2, '2d12', '19/x3', 'Médio', 'B', 2, 'Automática. Sem Força 4 nem apoio (movimento): −5.']]),
  ), 'OP');

  // Habilidades de armas: pares [nome, texto].
  A.HAB_ARMAS.unshift(['Armas Ágeis (Livro de Regras)', 'Agilidade em vez de Força no ataque e no dano: faca, punhal, cajado, nunchaku, florete, katana. No SaH: faca tática, bastão policial e baioneta fixada.'],
    ['Armas Automáticas', 'Fuzil de assalto, submetralhadora e metralhadora: rajada dá −1 dado no ataque e +1 dado de dano.'],
    ['Munição', 'Por pacotes: balas curtas (cat. 0) duram 2 cenas; balas longas, cartuchos e combustível (I), 1 cena; flechas (0), a missão; foguete (I), 1 tiro.'],
    ['Sem proficiência', '−2 dados no ataque (armas) ou em testes de Força e Agilidade (proteções).'],
    ['Improvisada e desarmado', 'Improvisada: 1d6 com −1 dado. Desarmado: 1d3 não letal, conta como leve.'],
    ['Alcances', 'Curto 9m, médio 18m, longo 36m, extremo 90m. Até o dobro do alcance: −5.']);

  const mod = xs => xs.map(([n, para, t]) => ({ n, para, t }));
  A.juntar(A.MODS_ARMA, mod([['Carregador Rápido', 'Fogo, besta e balestra', 'Contando munição: recarrega como ação livre (fogo, uma vez por rodada; bestas, cinco recargas).']]), 'SaH');
  A.juntar(A.MODS_ARMA, mod([
    ['Certeira', 'Corpo a corpo e disparo', '+2 no ataque.'], ['Cruel', 'Corpo a corpo e disparo', '+2 no dano.'], ['Discreta', 'Todas', '−1 espaço e +5 para ocultar, mesmo sem treino.'],
    ['Perigosa', 'Corpo a corpo e disparo', '+2 na margem de ameaça.'], ['Tática', 'Todas', 'Saca como ação livre.'],
    ['Alongada', 'Fogo', '+2 no ataque.'], ['Calibre Grosso', 'Fogo', '+1 dado de dano; pede munição própria.'], ['Compensador', 'Fogo automática', 'Tira a penalidade da rajada.'],
    ['Ferrolho Automático', 'Fogo', 'A arma vira automática.'], ['Mira Laser', 'Fogo', '+2 na margem de ameaça.'], ['Mira Telescópica', 'Fogo', 'Alcance um passo maior; Ataque Furtivo em qualquer alcance.'],
    ['Silenciador', 'Fogo', 'Penalidade para se esconder após atirar cai 10.'], ['Visão de Calor', 'Fogo', 'Ignora camuflagem.'],
    ['Dum Dum', 'Munição (balas)', '+1 no multiplicador de crítico.'], ['Explosiva', 'Munição (balas)', '+2d6 de dano.'],
  ]), 'OP');

  A.juntar(A.PROTECOES, [
    { n: 'Proteção Leve', tipo: 'Leve', def: 5, local: '', cat: 1, esp: 2, t: 'Couro grosso ou colete de kevlar.' },
    { n: 'Proteção Pesada', tipo: 'Pesada', def: 10, local: '', cat: 2, esp: 5, t: 'RD 2 a balístico, corte, impacto e perfuração; −5 em perícias com penalidade de carga.' },
    { n: 'Escudo', tipo: 'Pesada', def: 2, local: '', cat: 1, esp: 2, t: 'Uma mão; acumula com proteção; conta como pesada para proficiência.' },
  ], 'OP');
  A.juntar(A.MODS_PROTECAO, mod([['Antibombas', 'Pesada', '+5 contra efeitos de área.'], ['Blindada', 'Pesada', 'RD vai a 5; +1 espaço.'], ['Discreta', 'Leve', '−1 espaço e +5 para ocultar.'], ['Reforçada', 'Todas', '+2 de Defesa e +1 espaço; não combina com discreta.']]), 'OP');

  /* ---------- equipamento: [nome, cat, espaços, texto] ---------- */
  const eq = (tipo, xs) => xs.map(([n, cat, esp, t]) => ({ n, tipo, cat, esp, t }));
  A.juntar(A.EQUIP, [].concat(
    eq('Acessório', [['Amuleto Sagrado', 0, 1, '+2 em Religião e Vontade (vestido).'], ['Celular', 0, 1, 'Com internet, +2 para buscar informação; lanterna em cone de 4,5m.'],
      ['Chave de Fenda Universal', 0, 1, '+2 para criar ou reparar.'], ['Chaves', 0, 1, 'Usadas para distrair, +2 em Furtividade na rodada.'],
      ['Documentos Falsos', 1, 1, '+2 em Diplomacia, Enganação e Intimidação na identidade falsa.'], ['Manual Operacional', 1, 1, 'Interlúdio lendo: conta como treinado na perícia até o próximo (aprimorado, +5).'],
      ['Notebook', 0, 2, 'Com internet, +2 para buscar informação; ao relaxar, +1 de Sanidade.'], ['Mod: Bateria Potente', '+1', 0, 'Dobra bateria e luz; taser com o dobro de usos, 1d8 e DT +5.']]),
    eq('Explosivo', [['Dinamite', 1, 1, 'Médio, raio 6m: 4d6 impacto + 4d6 fogo e em chamas (Reflexos DT Agi, metade).'],
      ['Explosivo Plástico', 1, 1, 'Duas rodadas para armar; 16d6 de impacto em 3m (Reflexos DT Int, metade). Perito causa o dobro em estruturas.'],
      ['Galão Vermelho', 0, 2, 'Explode com fogo ou bala: 12d6 de fogo em 6m (Reflexos DT 25, metade) e a área queima.'],
      ['Granada de Gás Sonífero', 1, 1, 'Raio 6m, 2 rodadas: inconsciente (ou exausto, em combate). Fortitude DT Agi reduz a fatigado.'],
      ['Granada de PEM', 1, 1, 'Raio 18m: desliga eletrônicos na cena; criaturas de Energia sofrem 6d6 e atordoam (Fort DT Agi).']]),
    eq('Operacional', [['Alarme de Movimento', 0, 1, 'Completa para armar; avisa de movimento num cone de 30m.'], ['Alimento Energético', 2, 1, 'Padrão: recupera 1d4 PE.'],
      ['Aplicador de Medicamentos', 1, 1, 'Três doses; aplica com movimento.'], ['Braçadeira Reforçada', 1, 1, '+2 na RD do bloqueio.'],
      ['Cão Adestrado', 1, 0, 'Treinado em Adestramento: aliado com +2 em Investigação e Percepção; 1 PE dá +2 de Defesa por 1 rodada.'],
      ['Coldre Saque Rápido', 1, 1, 'Uma vez por rodada saca ou guarda arma de fogo leve de graça.'], ['Equipamento de Escuta', 1, 1, 'Três transmissores (9m), receptor a 90m; instalar: Crime DT 20.'],
      ['Estrepes (saco)', 0, 1, 'Cobre 1,5m: 1d4 e lento por um dia (Reflexos DT Agi). Atrapalha perseguidores.'], ['Faixa de Pregos', 1, 2, 'Estrepes em linha de 9m; fura pneus.'],
      ['Isqueiro', 0, 0.5, 'Movimento: chama e luz em 3m.'], ['Óculos de Visão Noturna', 1, 1, 'Visão no escuro; −1 dado contra ofuscar e luz.'], ['Óculos Escuros', 0, 1, 'Não pode ser ofuscado.'],
      ['Pá', 0, 2, '+5 para cavar; bate como bastão.'], ['Paraquedas', 1, 2, 'Anula queda para quem sabe usar; senão, Reflexos DT 20.'],
      ['Traje de Mergulho', 1, 2, '1 hora de oxigênio, +5 contra ambiente, RD química 5.'], ['Traje Espacial', 2, 5, '8 horas de oxigênio, +10 contra ambiente, RD química 20.']]),
    eq('Medicamento', [['Antibiótico', 1, 0.5, '+5 em Fortitude contra doença, no dia.'], ['Antídoto', 1, 0.5, '+5 em Fortitude contra veneno; o específico cura.'], ['Antiemético', 1, 0.5, 'Tira enjoado; +5 contra ele na cena.'],
      ['Antihistamínico', 1, 0.5, '+5 contra alergia.'], ['Anti-inflamatório', 1, 0.5, '1d8+2 PV temporários.'], ['Antitérmico', 1, 0.5, 'Novo teste contra condição mental, uma vez por cena.'],
      ['Broncodilatador', 1, 0.5, '+5 contra asfixiado e fatigado, no dia.'], ['Coagulante', 1, 0.5, '+5 contra sangramento e, com Medicina, para tirar morrendo.']]),
    eq('Paranormal', [['Catalisador Ampliador', 1, 0.5, 'Gasto no ritual: alcance um passo maior ou área dobrada.'], ['Catalisador Perturbador', 1, 0.5, 'Gasto no ritual: DT +2.'],
      ['Catalisador Potencializador', 1, 0.5, 'Gasto no ritual: +1 dado de dano.'], ['Catalisador Prolongador', 1, 0.5, 'Gasto no ritual: duração dobrada (não instantânea nem sustentada).'],
      ['Ligação Direta Infernal', 2, 1, 'Liga qualquer veículo: RD 20, imune a Sangue, +5 em Pilotagem; falhas pioram.'],
      ['Medidor de Condição Vertebral', 2, 1, 'Vestimenta: +2 em Fortitude; +5 em Medicina para tratar você; acusa efeito paranormal.'],
      ['Pé de Morto', 2, 1, '+5 em Furtividade; mover-se chama só +1 de atenção.'], ['Pen Drive Selado', 2, 0.5, 'Imune a Energia e invasão paranormal.'],
      ['Valete da Salvação', 1, 0.5, 'Padrão: a carta aponta a melhor fuga; em perseguição, corta caminho.'], ['Mod: Lente de Revelação', '+1', 0, 'Câmera de aura vê invisíveis; 1 PE fotografa e revela (Von DT Pre).']]),
  ), 'SaH');
  A.juntar(A.EQUIP, [].concat(
    eq('Acessório', [['Kit de Perícia', 0, 1, 'Sem o kit certo, −5 no teste.'], ['Utensílio', 1, 1, 'Empunhado, +2 numa perícia (menos Luta e Pontaria).'], ['Vestimenta', 1, 1, 'Vestida, +2 numa perícia; no máximo duas.'],
      ['Mod: Aprimorado', '+1', 0, 'Bônus do acessório vira +5.'], ['Mod: Discreto', '+1', -1, '−1 espaço e +5 para ocultar.'], ['Mod: Função Adicional', '+1', 0, '+2 em outra perícia.'], ['Mod: Instrumental', '+1', 0, 'Também serve de kit.']]),
    eq('Explosivo', [['Granada de Atordoamento', 0, 1, 'Médio, raio 6m: atordoado 1 rodada (Fort DT Agi: ofuscado e surdo).'], ['Granada de Fragmentação', 1, 1, 'Raio 6m: 8d6 de perfuração (Reflexos DT Agi, metade).'],
      ['Granada de Fumaça', 0, 1, 'Raio 6m por 2 rodadas: cegos e camuflagem total.'], ['Granada Incendiária', 1, 1, 'Raio 6m: 6d6 de fogo e em chamas (Reflexos DT Agi, metade).'],
      ['Mina Antipessoal', 1, 1, 'Tática DT 15 para instalar; cone de 6m, 12d6 de perfuração (Reflexos DT Int, metade).']]),
    eq('Operacional', [['Algemas', 0, 1, 'Agarre e vença de novo para prender; Acrobacia DT 30 para sair.'], ['Arpéu', 0, 1, 'Pontaria DT 15 para prender; +5 para subir.'], ['Bandoleira', 1, 1, 'Uma vez por rodada saca ou guarda item de graça.'],
      ['Binóculos', 0, 1, '+5 em Percepção à distância.'], ['Bloqueador de Sinal', 1, 1, 'Corta celulares em alcance médio.'], ['Cicatrizante', 1, 1, 'Padrão: cura 2d8+2 PV seu ou de adjacente.'],
      ['Corda', 0, 1, '10m; +5 em Atletismo para descer.'], ['Equipamento de Sobrevivência', 0, 2, '+5 em Sobrevivência para acampar e se orientar, sem precisar de treino.'],
      ['Lanterna Tática', 1, 1, 'Movimento: ofusca um ser em curto por 1 rodada (uma vez por cena cada).'], ['Máscara de Gás', 0, 1, '+10 em Fortitude contra o que se respira.'], ['Mochila Militar', 1, 0, '+2 espaços de carga.'],
      ['Óculos de Visão Térmica', 1, 1, 'Ignora penalidade de camuflagem.'], ['Pé de Cabra', 0, 1, '+5 para arrombar; bate como bastão.'], ['Pistola de Dardos', 1, 1, 'Acertou: inconsciente na cena (Fort DT Agi). 2 dardos.'],
      ['Pistola Sinalizadora', 0, 1, 'Curto, 2d6 de fogo. 2 cargas.'], ['Soqueira', 0, 1, '+1 no dano desarmado; aceita modificações e maldições.'], ['Spray de Pimenta', 1, 1, 'Adjacente cego 1d4 rodadas (Fort DT Agi). 2 usos.'],
      ['Taser', 1, 1, 'Adjacente: 1d6 e atordoado 1 rodada (Fort DT Agi). 2 usos.'], ['Traje Hazmat', 1, 2, '+5 contra ambiente e RD química 10.']]),
    eq('Paranormal', [['Amarras de (Elemento)', 2, 1, 'Armadilha 3×3m (2 PE; Reflexos DT Int ou imóvel) ou laço em curto (1 PE por rodada; Vontade DT Agi ou paralisado). Só criaturas vulneráveis ao elemento.'],
      ['Câmera de Aura Paranormal', 2, 1, 'Padrão e 1 PE: a foto mostra auras na cor do elemento.'], ['Componentes Ritualísticos de (Elemento)', 0, 1, 'Necessários para conjurar rituais do elemento.'],
      ['Emissor de Pulsos Paranormais', 2, 1, 'Completa e 1 PE: atrai criaturas do elemento e afasta as do oposto (Von DT Pre).'], ['Escuta de Ruídos Paranormais', 2, 1, 'Completa e 2 PE: grava 24h; +5 para identificar criatura.'],
      ['Medidor de Estabilidade da Membrana', 2, 1, 'Treinado em Ocultismo avalia o estado da Membrana no lugar.'], ['Scanner de Manifestação de (Elemento)', 2, 1, '1 PE por rodada: direção de tudo do elemento em alcance longo.']]),
  ), 'OP');

  /* ---------- poderes paranormais ---------- */
  const pp = (el, xs) => xs.map(([n, req, t, afin]) => ({ n, el, req: req || '', t, afin: afin || '' }));
  A.juntar(A.PODERES, [].concat(
    pp('Conhecimento', [['Absorver Conhecimento', '', 'Completa e 1 PE com um texto em mãos: faz uma pergunta e obtém a resposta se estiver lá. Ao ler no interlúdio, o dado sobe um passo.', 'Ritual de Conhecimento em 1 pessoa que você toca custa 1 PE a menos.'],
      ['Apatia Herege', 'Conhecimento 1', '2 PE: rola de novo contra condição de medo e fica com o segundo.', 'Decide depois de ver o resultado e fica com o melhor.']]),
    pp('Energia', [['Conexão Empática', 'Energia 1', 'Completa e 2 PE: conversa com um aparelho ligado que você toca, na cena.', '+5 em perícias de Int ou Pre com ele.'],
      ['Valer-se do Caos', '', '+1 dado num teste; se falhar ou o dado extra der 5 ou menos, perde 1d4 de Sanidade.', 'Só perde se falhar ou tirar 1 ou 2 no dado extra.']]),
    pp('Morte', [['Antecipar Vitalidade', '', '+1 dado num teste por carga (até Vigor); com carga, dormir gasta uma em vez de curar.', 'Limite +2 e perde 2 por sono.'],
      ['Aura de Pavor', '', 'Movimento e 2 PE: pessoa ou animal em médio apavorado (Von DT Pre: abalado); uma vez por dia cada.', 'DT +5 e quantos alvos quiser.']]),
    pp('Sangue', [['Espreitar da Besta', '', '+5 em Furtividade; caça com ela em perseguições; ações discretas sem −1 dado.', 'O bônus vira +10.'],
      ['Instintos Sanguinários', '', 'Visão no escuro e faro.', 'Não é flanqueado nem desprevenido; +5 contra armadilhas.']]),
  ), 'SaH');
  A.juntar(A.PODERES, [].concat(
    pp('Varia', [['Aprender Ritual', '', 'Aprende um ritual de 1º círculo e pode trocar outro. Em NEX 45% vai até o 2º, em 75% até o 3º. Pode repetir.', ''],
      ['Resistir a (Elemento)', '', 'Resistência 10 a Conhecimento, Energia, Morte ou Sangue.', 'Resistência 20.']]),
    pp('Conhecimento', [['Expansão de Conhecimento', 'Conhecimento 1', 'Um poder de outra classe.', 'Mais um poder de outra classe.'], ['Percepção Paranormal', '', 'Procurando pistas, rola de novo um dado abaixo de 10.', 'Até dois dados.'],
      ['Precognição', 'Conhecimento 1', '+2 na Defesa e em resistências.', 'Imune a desprevenido.'], ['Sensitivo', '', '+5 em Diplomacia, Intimidação e Intuição.', 'Em teste oposto, o oponente tem −1 dado.'], ['Visão do Oculto', '', '+5 em Percepção e enxerga no escuro.', 'Ignora camuflagem.']]),
    pp('Energia', [['Afortunado', '', 'Rola de novo um 1 em dado que não seja d20, uma vez por rolagem.', 'Também um 1 em d20 por teste.'], ['Campo Protetor', 'Energia 1', 'Esquivando, 1 PE: +5 na Defesa.', '+5 em Reflexos e, passando, nenhum dano.'],
      ['Causalidade Fortuita', '', 'DT para achar pistas −5 até achar uma.', 'Sempre −5.'], ['Golpe de Sorte', 'Energia 1', '+1 na margem de ameaça.', '+1 no multiplicador.'], ['Manipular Entropia', 'Energia 1', '2 PE: alguém em curto rola de novo um dado de um teste de perícia.', 'Quantos dados quiser.']]),
    pp('Morte', [['Encarar a Morte', '', 'Em cenas de ação, limite de PE +1.', 'Total +3.'], ['Escapar da Morte', 'Morte 1', 'Uma vez por cena, cairia a 0 PV: fica com 1.', 'Evita o dano; no massivo, fica com 1.'],
      ['Potencial Aprimorado', '', '+1 PE por NEX.', '+2 PE por NEX.'], ['Potencial Reaproveitado', '', 'Uma vez por rodada, passou em resistência: 2 PE temporários.', '3 PE.'], ['Surto Temporal', 'Morte 2', 'Uma vez por cena, 3 PE: ação padrão extra.', 'Uma vez por turno.']]),
    pp('Sangue', [['Anatomia Insana', 'Sangue 2', '50% de ignorar dano de crítico e furtivo.', 'Imune a eles.'], ['Arma de Sangue', '', 'Movimento e 2 PE: arma leve de 1d6 de Sangue; 1 PE por ataque extra ao agredir.', 'Permanente, 1d10.'],
      ['Sangue de Ferro', '', '+2 PV por NEX.', '+5 em Fortitude; imune a venenos e doenças.'], ['Sangue Fervente', 'Sangue 2', 'Machucado: +1 em Agi ou For.', '+2.'], ['Sangue Vivo', 'Sangue 1', 'Primeira vez machucado na cena: cura acelerada 2 até a metade dos PV.', 'Cura acelerada 5.']]),
  ), 'OP');

  /* ---------- condições que faltavam ---------- */
  const conds = [
    ['Agarrado', 'Desprevenido e imóvel, −1 dado no ataque, só armas leves. Paralisia.'], ['Alquebrado', 'Habilidades e rituais custam +1 PE. Mental.'], ['Asfixiado', 'Prende o fôlego por Vigor rodadas (−1 por dano); depois, morrendo.'],
    ['Debilitado', '−2 dados em Agi, For e Vig; de novo, inconsciente.'], ['Doente', 'Sob efeito de doença.'], ['Enredado', 'Lento, vulnerável e −1 dado no ataque. Paralisia.'], ['Envenenado', 'Conforme o veneno; dano recorrente acumula.'],
    ['Esmorecido', '−2 dados em Int e Pre. Mental.'], ['Exausto', 'Debilitado, lento e vulnerável; de novo, inconsciente. Fadiga.'], ['Fascinado', '−2 dados em Percepção e só observa; ação hostil encerra. Mental.'],
    ['Fatigado', 'Fraco e vulnerável; de novo, exausto. Fadiga.'], ['Frustrado', '−1 dado em Int e Pre; de novo, esmorecido. Mental.'], ['Indefeso', 'Desprevenido, −10 na Defesa, falha em Reflexos, sofre golpe de misericórdia.'],
    ['Ofuscado', '−1 dado em ataque e Percepção. Sentidos.'], ['Petrificado', 'Inconsciente com RD 10.'], ['Surdo', 'Não ouve; −2 dados em Iniciativa; atrapalha rituais. Sentidos.'], ['Surpreendido', 'Desprevenido e sem ações.'], ['Perturbado', 'Sanidade abaixo da metade: role um efeito de insanidade na cena.'],
  ];
  const tem = new Set(A.CONDICOES.map(c => c.n));
  conds.forEach(([n, t]) => { if (!tem.has(n)) A.CONDICOES.push({ n, t, f: 'OP' }); });
})(window.HB);
