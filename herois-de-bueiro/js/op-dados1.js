// Ordem Paranormal · origens, classes, trilhas e poderes do Livro de Regras (OP) e do Sobrevivendo ao Horror (SaH).
// Só a mecânica, resumida com palavras próprias para consulta à mesa. Junta tudo ao que já veio do Achromatopsia.
window.HB = window.HB || {};
(function (HB) {
  const A = HB.ACR;
  A.FONTES = { OP: 'Livro de Regras', SaH: 'Sobrevivendo ao Horror', Acr: 'Achromatopsia' };
  const doAcr = xs => xs.forEach(x => { if (!x.f) x.f = 'Acr'; });
  // Junta itens novos na frente, com a fonte; nome repetido no Achromatopsia ganha o sufixo dele.
  A.juntar = function (lista, novos, f) {
    doAcr(lista);
    const nomes = new Set(novos.map(x => x.n));
    lista.forEach(x => { if (x.f === 'Acr' && nomes.has(x.n)) x.n += ' (Achromatopsia)'; });
    novos.forEach(x => { x.f = f; if (x.autor == null) x.autor = ''; });
    const pos = lista.findIndex(x => x.f === 'Acr');
    lista.splice(pos < 0 ? lista.length : pos, 0, ...novos);
  };

  /* ---------- origens ---------- */
  const ori = xs => xs.map(([n, pericias, poder, t]) => ({ n, pericias, poder, t }));
  const OP = ori([
    ['Acadêmico', 'Ciências, Investigação', 'Saber é Poder', '2 PE: +5 num teste que use Intelecto.'],
    ['Agente de Saúde', 'Intuição, Medicina', 'Técnica Medicinal', 'Soma o Intelecto nos PV que você cura.'],
    ['Amnésico', 'Duas à escolha do mestre', 'Vislumbres do Passado', 'Uma vez por sessão, Intelecto DT 10 para reconhecer alguém ou algum lugar do passado: 1d4 PE temporários e talvez uma informação.'],
    ['Artista', 'Artes, Enganação', 'Magnum Opus', 'Uma vez por missão, alguém da cena reconhece você: +5 em Presença e perícias de Presença contra essa pessoa.'],
    ['Atleta', 'Acrobacia, Atletismo', '110%', '2 PE: +5 em perícia de Força ou Agilidade (menos Luta e Pontaria).'],
    ['Chef', 'Fortitude, Profissão (cozinheiro)', 'Ingrediente Secreto', 'Ao se alimentar no interlúdio, cozinha um prato especial: você e quem se alimentou recebem dois pratos (iguais acumulam).'],
    ['Criminoso', 'Crime, Furtividade', 'O Crime Compensa', 'No fim da missão guarde um item achado; na próxima ele não conta no limite por patente.'],
    ['Cultista Arrependido', 'Ocultismo, Religião', 'Traços do Outro Lado', 'Começa com um poder paranormal, mas com metade da Sanidade inicial.'],
    ['Desgarrado', 'Fortitude, Sobrevivência', 'Calejado', '+1 PV para cada 5% de NEX.'],
    ['Engenheiro', 'Profissão, Tecnologia', 'Ferramentas Favoritas', 'Um item que não seja arma conta uma categoria abaixo.'],
    ['Executivo', 'Diplomacia, Profissão', 'Processo Otimizado', '2 PE: +5 em testes estendidos ou para revisar documentos.'],
    ['Investigador', 'Investigação, Percepção', 'Faro para Pistas', 'Uma vez por cena, 1 PE: +5 para procurar pistas.'],
    ['Lutador', 'Luta, Reflexos', 'Mão Pesada', '+2 no dano corpo a corpo.'],
    ['Magnata', 'Diplomacia, Pilotagem', 'Patrocinador da Ordem', 'Seu limite de crédito é sempre um nível acima.'],
    ['Mercenário', 'Iniciativa, Intimidação', 'Posição de Combate', 'No primeiro turno de cada cena de ação, 2 PE: ação de movimento extra.'],
    ['Militar', 'Pontaria, Tática', 'Para Bellum', '+2 no dano com armas de fogo.'],
    ['Operário', 'Fortitude, Profissão', 'Ferramenta de Trabalho', 'Escolha uma arma simples ou tática ligada ao ofício: sabe usar e tem +1 em ataque, dano e margem de ameaça.'],
    ['Policial', 'Percepção, Pontaria', 'Patrulha', '+2 na Defesa.'],
    ['Religioso', 'Religião, Vontade', 'Acalentar', '+5 em Religião para acalmar; quem você acalma recupera 1d6 + Presença de Sanidade.'],
    ['Servidor Público', 'Intuição, Vontade', 'Espírito Cívico', 'Ao ajudar, 1 PE aumenta o bônus dado em +2.'],
    ['Teórico da Conspiração', 'Investigação, Ocultismo', 'Eu Já Sabia', 'Resistência a dano mental igual ao Intelecto.'],
    ['T.I.', 'Investigação, Tecnologia', 'Motor de Busca', 'Com internet, 2 PE trocam um teste de perícia por Tecnologia (se o mestre deixar).'],
    ['Trabalhador Rural', 'Adestramento, Sobrevivência', 'Desbravador', '2 PE: +5 em Adestramento ou Sobrevivência. Terreno difícil não reduz seu deslocamento.'],
    ['Trambiqueiro', 'Crime, Enganação', 'Impostor', 'Uma vez por cena, 2 PE trocam qualquer teste de perícia por Enganação.'],
    ['Universitário', 'Atualidades, Investigação', 'Dedicação', '+1 PE e mais 1 a cada NEX ímpar (15%, 25%…). Limite de PE por turno +1 (não muda DT).'],
    ['Vítima', 'Reflexos, Vontade', 'Cicatrizes Psicológicas', '+1 de Sanidade para cada 5% de NEX.'],
  ]);
  const SaH = ori([
    ['Amigo dos Animais', 'Adestramento, Percepção', 'Companheiro Animal', 'Entende animais e muda a atitude deles com Adestramento. Tem um aliado animal: +2 numa perícia; em NEX 35% ganha o bônus de um tipo de aliado e em 70% a habilidade dele. Se morrer: −10 de Sanidade permanente.'],
    ['Astronauta', 'Ciências, Fortitude', 'Acostumado ao Extremo', 'Ao sofrer dano de fogo, frio ou mental, 1 PE reduz 5 (+1 PE por uso na cena).'],
    ['Chef do Outro Lado', 'Ocultismo, Profissão (cozinheiro)', 'Fome do Outro Lado', 'Cozinha partes de criaturas (cat. I, 0,5 espaço) no interlúdio, Profissão DT 15 + 1d20: RD 10 contra o elemento, ou vulnerabilidade se falhar, até o fim da próxima cena. Cada refeição custa 1 de Sanidade permanente.'],
    ['Colegial', 'Atualidades, Tecnologia', 'Poder da Amizade', 'Melhor amigo: +2 em perícias em alcance médio e à vista dele. Se ele morrer, −1 PE por 5% de NEX até o fim da missão.'],
    ['Cosplayer', 'Artes, Vontade', 'Não É Fantasia, É Cosplay!', 'Disfarça-se com Artes; +2 em testes ligados ao cosplay que está usando.'],
    ['Diplomata', 'Atualidades, Diplomacia', 'Conexões', '+2 em Diplomacia. 10 min e 2 PE contatando um NPC: troca um teste da área dele por Diplomacia.'],
    ['Explorador', 'Fortitude, Sobrevivência', 'Manual do Sobrevivente', '2 PE: +5 contra armadilha, clima, doença, fome, sede, fumaça, sono, sufocamento ou veneno. Sono precário conta como normal.'],
    ['Experimento', 'Atletismo, Fortitude', 'Mutação', 'RD 2 e +2 numa perícia de For, Agi ou Vig; −1 dado em Diplomacia.'],
    ['Fanático por Criaturas', 'Investigação, Ocultismo', 'Conhecimento Oculto', 'Identifica criaturas por imagem, rastro ou indício. Identificando, +2 em testes contra ela até o fim da missão.'],
    ['Fotógrafo', 'Artes, Percepção', 'Através da Lente', '2 PE: +5 em Investigação, Percepção ou pistas olhando por câmera ou analisando fotos.'],
    ['Inventor Paranormal', 'Profissão (engenheiro), Vontade', 'Invenção Paranormal', 'Invento (cat. 0, 1 espaço) com um ritual de 1º círculo: Profissão DT 15 (+5 por uso na missão) para o efeito básico sem PE. Falha enguiça; manutenção no interlúdio. Troque o ritual a cada missão.'],
    ['Jovem Místico', 'Ocultismo, Religião', 'A Culpa é das Estrelas', 'Número da sorte de 1 a 6. No início da cena, 1 PE e 1d6: acertando, +2 em perícias na cena; errando, soma mais um número para a próxima.'],
    ['Legista do Turno da Noite', 'Ciências, Medicina', 'Luto Habitual', 'Metade do dano mental por cenas de morte e cadáveres. 2 PE: +5 em primeiros socorros ou necropsia.'],
    ['Mateiro', 'Percepção, Sobrevivência', 'Mapa Celeste', 'Vendo o céu, nunca se perde. 2 PE: rola Sobrevivência de novo e fica com o melhor. Sono precário conta como normal.'],
    ['Mergulhador', 'Atletismo, Fortitude', 'Fôlego de Nadador', '+5 PV, prende a respiração por 2 × Vigor rodadas e nada com o deslocamento normal.'],
    ['Motorista', 'Pilotagem, Reflexos', 'Mãos no Volante', 'Sem penalidade de ataque em veículo em movimento. Pilotando, 2 PE: +5 em Pilotagem ou resistência.'],
    ['Nerd Entusiasta', 'Ciências, Tecnologia', 'O Inteligentão', 'O bônus de ler no interlúdio vira +2d6.'],
    ['Profetizado', 'Vontade e mais uma à sua escolha', 'Luta ou Fuga', '+2 em Vontade. Surgindo um sinal da morte que você previu: +2 PE temporários na cena.'],
    ['Psicólogo', 'Intuição, Profissão (psicólogo)', 'Terapia', 'Usa Profissão (psicólogo) como Diplomacia. Uma vez por rodada, 2 PE: troca um teste falho contra dano mental (seu ou de aliado em curto) por Profissão.'],
    ['Repórter Investigativo', 'Atualidades, Investigação', 'Encontrar a Verdade', 'Usa Investigação para persuadir e mudar atitude. 2 PE: +5 em Investigação.'],
  ]);
  A.juntar(A.ORIGENS, SaH, 'SaH');
  A.juntar(A.ORIGENS, OP, 'OP');
  A.ORIGENS.sort((a, b) => ['OP', 'SaH', 'Acr'].indexOf(a.f) - ['OP', 'SaH', 'Acr'].indexOf(b.f));

  /* ---------- classes ---------- */
  const pod = xs => xs.map(([n, req, t]) => ({ n, req: req || '', t }));
  const tri = (n, desc, habs, especial) => ({ n, desc, especial: especial || '', habs: habs.map(([nex, nome, t]) => ({ nex, n: nome, t })) });
  const cl = id => A.CLASSES.find(c => c.id === id);
  A.CLASSES.forEach(c => { doAcr(c.poderes); doAcr(c.trilhas); c.f = ['combatente', 'especialista', 'ocultista'].includes(c.id) ? 'OP' : 'Acr'; });

  // Progressão do Livro de Regras: poder de classe a cada 15%, trilha em 10/40/65/99.
  const NEX_OP = [15, 30, 45, 60, 75, 90];
  const tab = (nome, extra) => {
    const t = {};
    A.NEXES.forEach(n => {
      const xs = [];
      if (extra[n]) xs.push(extra[n]);
      if ([10, 40, 65, 99].includes(n)) xs.push('Habilidade de trilha');
      if (NEX_OP.includes(n)) xs.push('Poder de ' + nome);
      if ([20, 50, 80, 95].includes(n)) xs.push('Aumento de atributo');
      if (n === 50) xs.push('versatilidade');
      if (n === 35 || n === 70) xs.push('Grau de treinamento');
      t[n] = xs.join(', ');
    });
    return t;
  };
  cl('combatente').livro = { nPer: 1, grau: 2, podNex: NEX_OP, pericias: 'Luta ou Pontaria, Fortitude ou Reflexos, mais 1 + Intelecto à escolha', profs: 'Armas simples, armas táticas e proteções leves',
    tabela: tab('combatente', { 5: 'Ataque especial (2 PE, +5)', 25: 'Ataque especial (3 PE, +10)', 55: 'Ataque especial (4 PE, +15)', 85: 'Ataque especial (5 PE, +20)' }),
    habs: [['Ataque Especial', 'Ao atacar, 2 PE para +5 no ataque ou no dano. Em NEX 25%, 55% e 85% pode gastar +1 PE para mais +5 (até 5 PE/+20), dividindo como quiser.'],
      ['Versatilidade', 'Em NEX 50%, um poder da classe ou o primeiro poder de outra trilha dela.']] };
  cl('especialista').livro = { nPer: 7, grau: 5, podNex: NEX_OP, pericias: '7 + Intelecto à escolha', profs: 'Armas simples e proteções leves',
    tabela: tab('especialista', { 5: 'Eclético, perito (2 PE, +1d6)', 25: 'Perito (3 PE, +1d8)', 40: 'Engenhosidade (veterano)', 55: 'Perito (4 PE, +1d10)', 75: 'Engenhosidade (expert)', 85: 'Perito (5 PE, +1d12)' }),
    habs: [['Eclético', '2 PE: faz um teste como se fosse treinado na perícia.'],
      ['Perito', 'Duas perícias treinadas (menos Luta e Pontaria): 2 PE somam 1d6; 3 PE/1d8 em NEX 25%, 4 PE/1d10 em 55%, 5 PE/1d12 em 85%.'],
      ['Engenhosidade', 'Com Eclético, +2 PE para contar como veterano (NEX 40%) ou +4 PE como expert (NEX 75%).'],
      ['Versatilidade', 'Em NEX 50%, um poder da classe ou o primeiro poder de outra trilha dela.']] };
  cl('ocultista').livro = { nPer: 3, grau: 3, podNex: NEX_OP, pericias: 'Ocultismo e Vontade, mais 3 + Intelecto à escolha', profs: 'Armas simples',
    tabela: tab('ocultista', { 5: 'Escolhido pelo Outro Lado (1º círculo)', 25: 'Escolhido pelo Outro Lado (2º círculo)', 55: 'Escolhido pelo Outro Lado (3º círculo)', 85: 'Escolhido pelo Outro Lado (4º círculo)' }),
    habs: [['Escolhido pelo Outro Lado', 'Começa com 3 rituais de 1º círculo e aprende um a cada NEX, fora do limite. 2º círculo em NEX 25%, 3º em 55% e 4º em 85%.'],
      ['Versatilidade', 'Em NEX 50%, um poder da classe ou o primeiro poder de outra trilha dela.']] };

  const TRANSC = ['Transcender', '', 'Escolha um poder paranormal; você não ganha Sanidade neste aumento de NEX. Pode repetir.'];
  const TREINO = ['Treinamento em Perícia', '', 'Treinado em duas perícias; a partir de NEX 35% pode virar veterano e de 70% expert. Pode repetir.'];
  const ARTMAR = ['Artista Marcial', '', 'Desarmado causa 1d6 (1d8 em NEX 35%, 1d10 em 70%), pode ser letal e conta como arma ágil.'];
  // Troca os poderes básicos que o Achromatopsia só repetia pela entrada do livro.
  const tirar = (c, ns) => { c.poderes = c.poderes.filter(p => !(p.f === 'Acr' && ns.includes(p.n))); };

  tirar(cl('combatente'), ['Combater com Duas Armas', 'Golpe Pesado', 'Saque Rápido', 'Transcender', 'Treinamento em Perícia']);
  A.juntar(cl('combatente').poderes, pod([
    ['Apego Angustiado', '', 'Morrendo, não fica inconsciente; cada rodada assim custa 2 de Sanidade.'],
    ['Caminho para Forca', '', 'Sacrifício em perseguição, 1 PE: +1 dado extra aos outros. Chamar atenção em furtividade, 1 PE: visibilidade dos aliados próximos −2.'],
    ['Ciente das Cicatrizes', 'treinado em Luta ou Pontaria', 'Usa Luta ou Pontaria para achar pistas ligadas a armas ou ferimentos.'],
    ['Correria Desesperada', '', '+3m de deslocamento e +1 dado para fugir em perseguição.'],
    ['Engolir o Choro', '', 'Condições não penalizam testes para fugir nem Furtividade.'],
    ['Instinto de Fuga', 'treinado em Intuição', '+2 em todas as perícias em cenas de perseguição.'],
    ['Mochileiro', 'Vig 2', '+5 espaços de carga e uma vestimenta a mais.'],
    ['Paranoia Defensiva', '', 'Uma vez por cena, uma rodada e 3 PE: você e aliados escolhem +5 de Defesa contra um ataque ou +5 num teste.'],
    ['Sacrificar os Joelhos', 'treinado em Atletismo', 'Uma vez por perseguição, 2 PE: passa automaticamente no esforço extra.'],
    ['Sem Tempo, Irmão', '', 'Uma vez por investigação, facilita sem teste, mas o mestre rola um evento a mais.'],
    ['Valentão', '', 'Força em vez de Presença em Intimidação; uma vez por cena, 1 PE para assustar como ação livre.'],
  ]), 'SaH');
  A.juntar(cl('combatente').poderes, pod([
    ['Armamento Pesado', 'For 2', 'Proficiência com armas pesadas.'], ARTMAR,
    ['Ataque de Oportunidade', '', 'Quando alguém sai de perto por vontade própria, reação e 1 PE: ataque corpo a corpo.'],
    ['Combater com Duas Armas', 'Agi 3, treinado em Luta ou Pontaria', 'Com duas armas (uma leve), Agredir dá um ataque com cada; −1 dado nos ataques até o próximo turno.'],
    ['Combate Defensivo', 'Int 2', 'Ao agredir, −1 dado nos ataques e +5 na Defesa até o próximo turno.'],
    ['Golpe Demolidor', 'For 2, treinado em Luta', 'Ao quebrar ou atacar objeto, 1 PE: +2 dados de dano.'],
    ['Golpe Pesado', '', '+1 dado de dano do mesmo tipo com armas corpo a corpo.'],
    ['Incansável', '', 'Uma vez por cena, 2 PE: ação de investigação extra usando Força ou Agilidade.'],
    ['Presteza Atlética', '', 'Ao facilitar investigação, 1 PE: usa Força ou Agilidade; passando, o próximo aliado a usar o bônus tem +1 dado.'],
    ['Proteção Pesada', 'NEX 30%', 'Proficiência com proteções pesadas.'],
    ['Reflexos Defensivos', 'Agi 2', '+2 na Defesa e em testes de resistência.'],
    ['Saque Rápido', 'treinado em Iniciativa', 'Saca ou guarda itens como ação livre. Contando munição, recarrega uma vez por rodada como ação livre.'],
    ['Segurar o Gatilho', 'NEX 60%', 'Acertou com arma de fogo, ataca de novo o mesmo alvo por 2 PE por ataque já feito no turno, até errar ou bater o limite.'],
    ['Sentido Tático', 'Int 2, treinado em Percepção e Tática', 'Movimento e 2 PE: soma Intelecto na Defesa e resistências até o fim da cena.'],
    ['Tanque de Guerra', 'Proteção Pesada', 'Proteção pesada dá +2 de Defesa e de RD.'],
    ['Tiro Certeiro', 'treinado em Pontaria', 'Soma Agilidade no dano com armas de disparo e ignora a penalidade contra alvo em corpo a corpo.'],
    ['Tiro de Cobertura', '', 'Padrão e 1 PE: Pontaria contra Vontade; vencendo, o alvo não sai do lugar e tem −5 nos ataques até seu próximo turno (medo).'],
    TRANSC, TREINO,
  ]), 'OP');
  A.juntar(cl('combatente').trilhas, [
    tri('Agente Secreto', 'Investigador de governo a serviço da Ordem.', [
      [10, 'Carteirada', 'Treino em Diplomacia ou Enganação (ou +2). A cada missão recebe documentos com privilégios: acesso, porte de arma, jurisdição.'],
      [40, 'O Sorriso', '+2 em Diplomacia e Enganação; 2 PE repetem um teste falho delas. Uma vez por cena acalma a si mesmo.'],
      [65, 'Método Investigativo', 'Urgência da investigação +1 rodada. 2 PE (+2 por uso) anulam um evento de investigação.'],
      [99, 'Multifacetado', 'Uma vez por cena, 5 de Sanidade: ganha as habilidades até NEX 65% de outra trilha de combatente ou especialista até o fim da cena.']]),
    tri('Caçador', 'Estuda, rastreia e abate o que se esconde no escuro.', [
      [10, 'Rastrear o Paranormal', 'Treino em Sobrevivência (ou +2); usa ela para identificar criaturas e achar pistas e rastros paranormais.'],
      [40, 'Estudar Fraquezas', 'Interlúdio com uma pista ligada ao ser: uma informação útil e +1 em testes contra ele por pista, na missão.'],
      [65, 'Atacar das Sombras', 'Move-se furtivo sem penalidade; atacar com arma silenciosa só custa −1 dado; visibilidade inicial −1.'],
      [99, 'Estudar a Presa', 'Um tipo de ser vira sua presa: +1 dado em perícias, +1 na margem e no multiplicador, e RD 5 contra ele.']]),
    tri('Monstruoso', 'O corpo vira morada de uma Entidade. Poder alto, preço alto.', [
      [10, 'Ser Amaldiçoado', 'Treino em Ocultismo (ou +2). Escolha um elemento e faça a etapa ritualística diária (sem ela, fome e sede). Sangue: RD 5 balístico e Sangue, faro, Vigor no dano do contra-ataque, −1 dado em Ciências e Intuição. Morte: RD 5 perfuração e Morte, imune a fadiga, Força nos PV, −1 dado em Diplomacia e Enganação. Conhecimento: RD 5 balístico e Conhecimento, visão no escuro, Int na Defesa, −1 dado em Atletismo e Acrobacia. Energia: RD 5 corte, eletricidade, fogo e Energia, Agi na RD do bloqueio, −1 dado em Investigação e Percepção.'],
      [40, 'Ser Macabro', 'RD vai a 10 e a penalidade a −2 dados. Sangue: PE por Força; movimento e PE (até a Força) curam 1d8 PV cada. Morte: +1 dado em Intimidação, PE por Vigor, só morre no quarto turno. Conhecimento: Int +1, Int em Enganação e nos PE. Energia: PE por Agilidade; acertando corpo a corpo, +1d6 de Energia por PE (até a Agilidade).'],
      [65, 'Ser Assustador', 'RD vai a 15; Presença −1. Sangue: 50% de ignorar crítico e furtivo; mordida 1d8 e 1 PE para morder junto. Morte: morrendo, Vigor DT 15 acorda com 1 PV; crítico ou abate dá 2 PE. Conhecimento: abre mão de uma perícia treinada por Int dados de bônus. Energia: RD vale para químico; drena eletricidade por 1d4 a 4d4 PE.'],
      [99, 'Ser Aterrorizante', 'RD vai a 20, efeitos permanentes e você conta como criatura. Sangue: Int −1, For +1, mordida cura 5 PV, ritual Forma Monstruosa. Morte: Pre −1, Vig +1, imune a Morte e volta no dia seguinte. Conhecimento: For −1, Int +1, percepção às cegas, ritual de 4º círculo. Energia: For −1, Agi +1, flutua 12m, ritual Deflagração de Energia.']],
      'Usa a progressão de NEX da regra opcional Nível e Exposição. Em NEX 75% fica perturbado para sempre e perde a Ordem; em 99% a Sanidade cai para 1.'),
  ], 'SaH');
  A.juntar(cl('combatente').trilhas, [
    tri('Aniquilador', 'Uma arma favorita e muito dano.', [
      [10, 'A Favorita', 'Uma arma escolhida cai uma categoria.'],
      [40, 'Técnica Secreta', 'A favorita cai duas categorias. Ao atacar, 2 PE por efeito: Amplo (mais um alvo adjacente) ou Destruidor (+1 no multiplicador).'],
      [65, 'Técnica Sublime', 'Novos efeitos: Letal (+2 na margem; duas vezes, +5) e Perfurante (ignora 5 de RD).'],
      [99, 'Máquina de Matar', 'A favorita cai três categorias, +2 na margem e +1 dado de dano.']]),
    tri('Comandante de Campo', 'Coordena os aliados em combate.', [
      [10, 'Inspirar Confiança', 'Reação e 2 PE: aliado em alcance curto rola de novo o teste.'],
      [40, 'Estrategista', 'Padrão e 1 PE por aliado (até o Intelecto): cada um ganha uma ação de movimento no próximo turno.'],
      [65, 'Brecha na Guarda', 'Uma vez por rodada, aliado causou dano em alcance curto: reação e 2 PE para outro ataque no mesmo inimigo. Os poderes anteriores vão a alcance médio.'],
      [99, 'Oficial Comandante', 'Padrão e 5 PE: cada aliado visível em alcance médio ganha uma ação padrão.']]),
    tri('Guerreiro', 'O corpo como arma.', [
      [10, 'Técnica Letal', '+2 na margem de ameaça corpo a corpo.'],
      [40, 'Revidar', 'Ao bloquear, reação e 2 PE: ataque corpo a corpo no atacante.'],
      [65, 'Força Opressora', 'Acertou corpo a corpo, 1 PE: derrubar ou empurrar livre (empurrar tem +5 por 10 de dano). Derrubando, 1 PE para atacar o caído.'],
      [99, 'Potência Máxima', 'Ataque Especial corpo a corpo tem os bônus dobrados.']]),
    tri('Operações Especiais', 'Mais ações que qualquer outro.', [
      [10, 'Iniciativa Aprimorada', '+5 em Iniciativa e movimento extra na primeira rodada.'],
      [40, 'Ataque Extra', 'Uma vez por rodada, 2 PE: um ataque adicional.'],
      [65, 'Surto de Adrenalina', 'Uma vez por rodada, 5 PE: ação padrão ou de movimento extra.'],
      [99, 'Sempre Alerta', 'Ação padrão extra no início de cada combate.']]),
    tri('Tropa de Choque', 'Duro na queda, entre os aliados e o perigo.', [
      [10, 'Casca Grossa', '+1 PV por 5% de NEX; soma Vigor na RD do bloqueio.'],
      [40, 'Cai Dentro', 'Oponente em curto ataca aliado: reação e 1 PE; Vontade DT Vig ou ele ataca você.'],
      [65, 'Duro de Matar', 'Reação e 2 PE: metade do dano não paranormal (em NEX 85%, também paranormal).'],
      [99, 'Inquebrável', 'Machucado: +5 de Defesa e RD 5. Morrendo: continua agindo.']]),
  ], 'OP');

  tirar(cl('especialista'), ['Mochila de Utilidades', 'Transcender', 'Treinamento em Perícia']);
  A.juntar(cl('especialista').poderes, pod([
    ['Acolher o Terror', '', 'Pode se entregar ao medo uma vez a mais por sessão.'],
    ['Contatos Oportunos', 'treinado em Crime', 'Interlúdio: um aliado local de um tipo à escolha até o fim da missão (um por vez).'],
    ['Disfarce Sutil', 'Pre 2, treinado em Enganação', '1 PE: disfarça-se em ação completa e sem kit (com kit, +5).'],
    ['Esconderijo Desesperado', '', 'Move-se furtivo sem penalidade; esconder-se em cena de furtividade baixa a visibilidade em 2.'],
    ['Especialista Diletante', 'NEX 30%', 'Um poder de outra classe (não de trilha nem paranormal).'],
    ['Flashback', '', 'O poder de uma segunda origem.'],
    ['Leitura Fria', 'treinado em Intuição', 'No interlúdio, três perguntas pessoais sobre um NPC; cada uma sem resposta dá 2 PE temporários.'],
    ['Mãos Firmes', 'treinado em Furtividade', '2 PE: +1 dado para se esconder ou manusear algo em silêncio.'],
    ['Plano de Fuga', '', 'Intelecto para criar obstáculos em perseguição; uma vez por cena, 2 PE para passar direto.'],
    ['Remoer Memórias', 'Int 1', 'Uma vez por cena, 2 PE: troca um teste de perícia de Int ou Pre por Intelecto DT 15.'],
    ['Resistir à Pressão', 'treinado em Investigação', 'Uma vez por investigação, 5 PE: urgência +1 rodada, com +2 em perícias para todos nela.'],
  ]), 'SaH');
  A.juntar(cl('especialista').poderes, pod([
    ARTMAR,
    ['Balística Avançada', '', 'Proficiência com armas táticas de fogo e +2 de dano com elas.'],
    ['Conhecimento Aplicado', 'Int 2', '2 PE: usa Intelecto numa perícia (menos Luta e Pontaria).'],
    ['Hacker', 'treinado em Tecnologia', '+5 para invadir sistemas, em ação completa.'],
    ['Mãos Rápidas', 'Agi 3, treinado em Crime', '1 PE: Crime como ação livre.'],
    ['Mochila de Utilidades', '', 'Um item (não arma) cai uma categoria e ocupa 1 espaço a menos.'],
    ['Movimento Tático', 'treinado em Atletismo', '1 PE: ignora penalidade de terreno difícil e escalada no turno.'],
    ['Na Trilha Certa', '', 'Achou pista: 1 PE para +1 dado no próximo teste; custo e bônus acumulam.'],
    ['Nerd', '', 'Uma vez por cena, 2 PE e Atualidades DT 20: uma informação útil.'],
    ['Ninja Urbano', '', 'Proficiência com armas táticas corpo a corpo e de disparo (não de fogo) e +2 de dano com elas.'],
    ['Pensamento Ágil', '', 'Uma vez por rodada de investigação, 2 PE: procurar pistas de novo.'],
    ['Perito em Explosivos', '', 'Soma Intelecto na DT dos explosivos e exclui até Intelecto alvos.'],
    ['Primeira Impressão', '', '+2 dados no primeiro teste social (Diplomacia, Enganação, Intimidação ou Intuição) da cena.'],
    TRANSC, TREINO,
  ]), 'OP');
  A.juntar(cl('especialista').trilhas, [
    tri('Bibliotecário', 'O conhecimento é a arma.', [
      [10, 'Conhecimento Prático', '2 PE: usa Intelecto numa perícia (menos Luta e Pontaria); já tendo Conhecimento Aplicado, custa 1 PE a menos.'],
      [40, 'Leitor Contumaz', 'O dado de ler no interlúdio vira 1d8 e vale em qualquer perícia; 2 PE para +1 dado.'],
      [65, 'Rato de Biblioteca', 'Uma vez por cena, em lugar cheio de livros, ganha o benefício de ler ou revisar caso.'],
      [99, 'A Força do Saber', 'Intelecto +1, soma Intelecto nos PE e uma perícia passa a usar Intelecto.']]),
    tri('Perseverante', 'O último de pé.', [
      [10, 'Soluções Improvisadas', '2 PE: rola de novo 1 dado de um teste e fica com o melhor.'],
      [40, 'Fuga Obstinada', '+1 dado para fugir; como presa, aguenta 4 falhas.'],
      [65, 'Determinação Inquestionável', 'Uma vez por cena, padrão e 5 PE: tira uma condição de medo, mental ou de paralisia.'],
      [99, 'Só Mais um Passo…', 'Uma vez por rodada, 5 PE: em vez de cair a 0 PV, fica com 1 (não vale para dano massivo).']]),
    tri('Muambeiro', 'Fabrica e acha o item certo.', [
      [10, 'Mascate', 'Treino em Profissão (armeiro, engenheiro ou químico), +5 de carga e DT −10 para improvisar itens.'],
      [40, 'Fabricação Própria', 'Fabrica itens mundanos na metade do tempo.'],
      [65, 'Laboratório de Campo', 'Outra Profissão de fabricação (ou +5); fabrica e conserta itens paranormais em campo.'],
      [99, 'Achado Conveniente', 'Completa e 5 PE: produz um item até categoria III (não paranormal) que dura a cena.']]),
  ], 'SaH');
  A.juntar(cl('especialista').trilhas, [
    tri('Atirador de Elite', 'Um tiro, uma morte.', [
      [10, 'Mira de Elite', 'Proficiência com armas de balas longas e soma Intelecto no dano delas.'],
      [40, 'Disparo Letal', 'Ao mirar, 1 PE: +2 na margem do próximo ataque.'],
      [65, 'Disparo Impactante', 'Com arma de calibre grosso, 2 PE: derrubar, desarmar, empurrar ou quebrar à distância.'],
      [99, 'Atirar para Matar', 'Crítico com arma de fogo causa dano máximo.']]),
    tri('Infiltrador', 'Entra, neutraliza e some.', [
      [10, 'Ataque Furtivo', 'Uma vez por rodada, 1 PE contra alvo desprevenido ou flanqueado (corpo a corpo ou curto): +1d6 (2d6 em NEX 40%, 3d6 em 65%, 4d6 em 99%).'],
      [40, 'Gatuno', '+5 em Atletismo e Crime; esconde-se andando o deslocamento normal.'],
      [65, 'Assassinar', 'Movimento e 3 PE analisam um alvo: o próximo Ataque Furtivo dobra os dados extras e pode deixá-lo inconsciente ou morrendo (Fort DT Agi).'],
      [99, 'Sombra Fugaz', '3 PE: sem a penalidade de −15 em Furtividade após atacar.']]),
    tri('Médico de Campo', 'Mantém o grupo vivo.', [
      [10, 'Paramédico', 'Padrão e 2 PE: cura 2d10 PV de aliado adjacente; +1d10 em NEX 40%, 65% e 99%, por +1 PE cada.'],
      [40, 'Equipe de Trauma', 'Padrão e 2 PE: tira uma condição (menos morrendo) de aliado adjacente.'],
      [65, 'Resgate', 'Uma vez por rodada, chega de graça a aliado machucado ou morrendo em curto. Ao curar, ambos ganham +5 de Defesa. Carregar gente pesa a metade.'],
      [99, 'Reanimação', 'Uma vez por cena, completa e 10 PE: revive quem morreu na cena (menos dano massivo).']],
      'Precisa ser treinado em Medicina e ter um kit de medicina.'),
    tri('Negociador', 'Lábia e influência.', [
      [10, 'Eloquência', 'Completa e 1 PE por alvo em curto: Diplomacia, Enganação ou Intimidação contra Vontade para fascinar enquanto se concentrar.'],
      [40, 'Discurso Motivador', 'Padrão e 4 PE: você e aliados em curto têm +1 dado em perícias na cena (em NEX 65%, 8 PE para +2 dados).'],
      [65, 'Eu Conheço um Cara', 'Uma vez por missão, um favor da rede de contatos: trocar equipamento, descanso, resgate.'],
      [99, 'Truque de Mestre', '5 PE: copia uma habilidade que viu um aliado usar na cena (paga os custos dela).']]),
    tri('Técnico', 'Equipamento sempre pronto.', [
      [10, 'Inventário Otimizado', 'Soma Intelecto à Força para a carga.'],
      [40, 'Remendão', 'Completa e 1 PE: conserta um item até o fim da cena. Equipamento geral cai uma categoria.'],
      [65, 'Improvisar', 'Completa e 2 PE + 2 por categoria: cria um equipamento geral que dura a cena.'],
      [99, 'Preparado para Tudo', 'Movimento e 3 PE por categoria: tira da bolsa um item qualquer (não arma).']]),
  ], 'OP');

  tirar(cl('ocultista'), ['Transcender', 'Treinamento em Perícia']);
  A.juntar(cl('ocultista').poderes, pod([
    ['Deixe os Sussurros Guiarem', '', 'Uma vez por cena, 2 PE e uma rodada: +2 em perícias de investigação na cena; cada falha custa 1 de Sanidade.'],
    ['Domínio Esotérico', 'Int 3', 'Combina dois catalisadores diferentes num ritual.'],
    ['Estalos Macabros', '', '1 PE: distrai ou finta com Ocultismo (+5 contra pessoa ou animal).'],
    ['Minha Dor me Impulsiona', 'Vig 2', 'Com 5+ de dano nos PV, 1 PE: +1d6 em Acrobacia, Atletismo ou Furtividade.'],
    ['Nos Olhos do Monstro', '', 'Uma rodada e 3 PE encarando a criatura: +5 em testes contra ela (menos ataque) na cena.'],
    ['Olhar Sinistro', 'Pre 1', 'Presença em Ocultismo, e Ocultismo para coagir.'],
    ['Sentido Premonitório', '', '3 PE (+1 por rodada): sabe com uma rodada de antecedência eventos, fim da urgência e ações inimigas. Não vale em combate.'],
    ['Sincronia Paranormal', 'Pre 2', 'Padrão e 2 PE (+1 por rodada): divide Presença dados de bônus por rodada entre aliados em médio, em perícias de Int ou Pre.'],
    ['Traçado Conjuratório', '', 'Completa e 1 PE: símbolo de 1,5m; dentro dele, +2 em Ocultismo, resistências e DT dos rituais.'],
  ]), 'SaH');
  A.juntar(cl('ocultista').poderes, pod([
    ['Camuflar Ocultismo', '', 'Livre: esconde símbolos. +2 PE: conjura sem componentes nem gestos (Ocultismo DT 25 para notar).'],
    ['Criar Selo', '', 'Interlúdio e o PE do ritual: fabrica um selo dele. Máximo de selos igual à Presença.'],
    ['Envolto em Mistério', '', '+5 em Enganação e Intimidação contra não treinados em Ocultismo.'],
    ['Especialista em Elemento', '', 'DT +2 nos rituais de um elemento.'],
    ['Ferramentas Paranormais', '', 'Um item paranormal cai uma categoria; ativa itens paranormais sem PE.'],
    ['Fluxo de Poder', 'NEX 60%', 'Mantém dois rituais sustentados com uma ação livre, pagando cada um.'],
    ['Guiado pelo Paranormal', '', 'Uma vez por cena, 2 PE: ação de investigação extra.'],
    ['Identificação Paranormal', '', '+10 em Ocultismo para identificar criaturas, objetos ou rituais.'],
    ['Improvisar Componentes', '', 'Uma vez por cena, completa e Investigação DT 15: acha componentes de um elemento.'],
    ['Intuição Paranormal', '', 'Ao facilitar investigação, soma Intelecto ou Presença.'],
    ['Mestre em Elemento', 'Especialista em Elemento, NEX 45%', 'Rituais do elemento custam 1 PE a menos.'],
    ['Ritual Potente', 'Int 2', 'Soma Intelecto no dano ou cura dos rituais.'],
    ['Ritual Predileto', '', 'Um ritual custa 1 PE a menos (acumula).'],
    ['Tatuagem Ritualística', '', 'Rituais pessoais em você custam 1 PE a menos.'],
    TRANSC, TREINO,
  ]), 'OP');
  A.juntar(cl('ocultista').trilhas, [
    tri('Exorcista', 'A fé contra o Outro Lado.', [
      [10, 'Revelação do Mal', 'Treino em Religião (ou +2); usa Religião para notar traços paranormais e no lugar de Ocultismo.'],
      [40, 'Poder da Fé', 'Veterano em Religião (ou +1 dado). Falhou em resistência: 2 PE para repetir com Religião.'],
      [65, 'Parareligiosidade', '+2 PE no ritual: efeito de um catalisador à escolha.'],
      [99, 'Chagas da Resistência', 'Sanidade cairia a 0: gaste 10 PV e fique com 1.']]),
    tri('Possuído', 'Há algo crescendo dentro de você.', [
      [10, 'Poder Não Desejado', 'Todo poder de ocultista vira Transcender. Tem 3 PP + 2 por Transcender; cada PP cura 10 PV ou 2 PE (limite por turno: Presença). Recupera 1 PP ao dormir.'],
      [40, 'As Sombras Dentro de Mim', 'Recupera 2 PP ao dormir. 2 PE: +1 dado em Acrobacia, Atletismo e Furtividade por uma rodada e visibilidade −1.'],
      [65, 'Ele Me Ensina', 'Transcender ou o primeiro poder de outra trilha de ocultista.'],
      [99, 'Tornamo-nos Um', 'Conforme a afinidade, por 6 PE. Sangue: cura 50 PV e muda bônus de For, Vig e Intimidação para +35. Morte: turno extra no fim da rodada. Conhecimento: um poder qualquer na cena. Energia: teletransporte em médio.']]),
    tri('Parapsicólogo', 'Cura mentes com o que as quebra.', [
      [10, 'Terapia', 'Profissão (psicólogo) como Diplomacia; 2 PE trocam um teste falho contra dano mental por ela. Já tendo, custa 1 a menos e +2.'],
      [40, 'Palavras-chave', 'Ao acalmar, cada PE gasto (até o limite) devolve 1 de Sanidade.'],
      [65, 'Reprogramação Mental', '5 PE e interlúdio: outra pessoa ganha um poder geral, da classe ou inicial de outra trilha até o próximo interlúdio.'],
      [99, 'A Sanidade Está Lá Fora', 'Movimento e 5 PE: tira todas as condições de medo ou mentais de alguém adjacente.']],
      'Precisa ser treinado em Profissão (psicólogo).'),
  ], 'SaH');
  A.juntar(cl('ocultista').trilhas, [
    tri('Conduíte', 'Alcance, velocidade e controle dos rituais.', [
      [10, 'Ampliar Ritual', '+2 PE: alcance um passo maior ou área dobrada.'],
      [40, 'Acelerar Ritual', 'Uma vez por rodada, +4 PE: conjura como ação livre.'],
      [65, 'Anular Ritual', 'Alvo de um ritual: gaste o mesmo PE e vença Ocultismo oposto para cancelá-lo.'],
      [99, 'Canalizar o Medo', 'Aprende o ritual Canalizar o Medo.']]),
    tri('Flagelador', 'Dor vira poder.', [
      [10, 'Poder do Flagelo', 'Paga rituais com PV: 2 PV por PE (só voltam com descanso).'],
      [40, 'Abraçar a Dor', 'Reação e 2 PE: metade do dano não paranormal.'],
      [65, 'Absorver Agonia', 'Derrubando inimigos a 0 PV com ritual, ganha PE temporários iguais ao círculo.'],
      [99, 'Medo Tangível', 'Aprende o ritual Medo Tangível.']]),
    tri('Graduado', 'Mais rituais que todo mundo.', [
      [10, 'Saber Ampliado', 'Um ritual de 1º círculo a mais e outro a cada círculo novo, fora do limite.'],
      [40, 'Grimório Ritualístico', 'Grimório (1 espaço) com Intelecto rituais de 1º ou 2º círculo; mais um por círculo novo. Conjurar dele pede ação completa antes.'],
      [65, 'Rituais Eficientes', 'DT dos rituais +5.'],
      [99, 'Conhecendo o Medo', 'Aprende o ritual Conhecendo o Medo.']]),
    tri('Intuitivo', 'Mente blindada.', [
      [10, 'Mente Sã', 'Resistência paranormal +5.'],
      [40, 'Presença Poderosa', 'Soma Presença no limite de PE para rituais (não na DT).'],
      [65, 'Inabalável', 'RD mental e paranormal 10; passando em Vontade para metade, não sofre nada.'],
      [99, 'Presença do Medo', 'Aprende o ritual Presença do Medo.']]),
    tri('Lâmina Paranormal', 'Ritual e espada.', [
      [10, 'Lâmina Maldita', 'Aprende Amaldiçoar Arma (ou custa 1 a menos); ataca com Ocultismo com a arma amaldiçoada.'],
      [40, 'Gladiador Paranormal', 'Acertou corpo a corpo: 2 PE temporários (máximo por cena: seu limite de PE).'],
      [65, 'Conjuração Marcial', 'Uma vez por rodada, conjurou com ação padrão: 2 PE para um ataque corpo a corpo livre.'],
      [99, 'Lâmina do Medo', 'Aprende o ritual Lâmina do Medo.']]),
  ], 'OP');

  /* ---------- poderes gerais (SaH) ---------- */
  const tr = (per, mais) => `Treino em ${per} (ou +2). ${mais}`;
  const GERAIS = pod([
    ['Acrobático', 'Agi 2', tr('Acrobacia', 'Terreno difícil não reduz deslocamento nem impede investida.')],
    ['Ás do Volante', 'Agi 2', tr('Pilotagem', 'Uma vez por rodada, Pilotagem evita o dano ao veículo.')],
    ['Atlético', 'For 2', tr('Atletismo', '+3m de deslocamento.')],
    ['Atraente', 'Pre 2', '+5 em Artes, Diplomacia, Enganação e Intimidação com quem possa se atrair por você.'],
    ['Dedos Ágeis', 'Agi 2', tr('Crime', 'Arromba com padrão, furta com livre (1/rodada), sabota com completa.')],
    ['Detector de Mentiras', 'Pre 2', tr('Intuição', 'Mentir para você tem −10.')],
    ['Especialista em Emergências', 'Int 2', tr('Medicina', 'Aplica remédios com movimento; saca um por rodada de graça.')],
    ['Estigmado', '', 'Troca dano mental de medo por perda de PV.'],
    ['Foco em Perícia', 'treinado na perícia', '+1 dado numa perícia (menos Luta e Pontaria). Pode repetir com outra.'],
    ['Informado', 'Int 2', tr('Atualidades', 'Usa Atualidades em testes de informação.')],
    ['Interrogador', 'For 2', tr('Intimidação', 'Coage com ação padrão, uma vez por cena por pessoa.')],
    ['Inventário Organizado', 'Int 2', 'Soma Intelecto na carga; itens de 0,5 espaço ocupam 0,25.'],
    ['Mentiroso Nato', 'Pre 2', tr('Enganação', 'Mentira muito implausível só custa −1 dado.')],
    ['Observador', 'Int 2', tr('Investigação', 'Soma Intelecto em Intuição.')],
    ['Pai de Pet', 'Pre 2', tr('Adestramento', 'Animal aliado: +2 em duas perícias (menos Luta e Pontaria).')],
    ['Palavras de Devoção', 'Pre 2', tr('Religião', 'Uma vez por cena, completa e 3 PE: RD mental 5 para até 2 × Presença pessoas.')],
    ['Parceiro', 'treinado em Diplomacia, NEX 30%', 'Um aliado fixo de um tipo à escolha.'],
    ['Pensamento Tático', 'Int 2', tr('Tática', 'Analisou o terreno: você e aliados em médio têm movimento extra na primeira rodada ali.')],
    ['Personalidade Esotérica', 'Int 2', '+3 PE e treino em Ocultismo (ou +2).'],
    ['Persuasivo', 'Pre 2', tr('Diplomacia', 'Penalidade por pedidos custosos cai 5.')],
    ['Pesquisador Científico', 'Int 2', tr('Ciências', 'Usa Ciências para identificar criaturas e animais.')],
    ['Proativo', 'Agi 2', tr('Iniciativa', 'Tirou 19 ou 20 num dado: ação padrão extra no primeiro turno.')],
    ['Provisões de Emergência', '', 'Uma vez por missão, interlúdio: novo equipamento da sua patente num esconderijo.'],
    ['Racionalidade Inflexível', 'Int 3', 'Intelecto no lugar de Presença em Vontade e nos PE.'],
    ['Rato de Computador', 'Int 2', tr('Tecnologia', 'Hackeia, localiza e opera com ação completa; uma vez por investigação procura pista no computador de graça.')],
    ['Resposta Rápida', 'Agi 2', tr('Reflexos', 'Falhou em Percepção contra surpresa: 2 PE para rolar Reflexos.')],
    ['Sentidos Aguçados', 'Pre 2', tr('Percepção', 'Não fica desprevenido contra quem não vê; rola de novo a falha por camuflagem.')],
    ['Sobrevivencialista', 'Int 2', tr('Sobrevivência', '+2 contra clima; terreno natural difícil não atrapalha.')],
    ['Sorrateiro', 'Agi 2', tr('Furtividade', 'Sem penalidade por andar furtivo ou seguir alguém em local aberto.')],
    ['Talentoso', 'Pre 2', tr('Artes', 'Ao impressionar, +1 no bônus a cada 5 pontos acima da DT.')],
    ['Teimosia Obstinada', 'Pre 2', tr('Vontade', '2 PE: +5 contra condição mental ou mudança de atitude.')],
    ['Tenacidade', 'Vig 2', tr('Fortitude', 'Morrendo e consciente, Fortitude DT 20 (+10 por tentativa) livre encerra a condição.')],
    ['Vitalidade Reforçada', 'Vig 2', '+1 PV por 5% de NEX e +2 em Fortitude.'],
    ['Vontade Inabalável', 'Pre 2', '+1 PE por 10% de NEX e +2 em Vontade.'],
  ]);
  GERAIS.forEach(p => { p.f = 'SaH'; p.autor = ''; });
  A.PODERES_GERAIS = GERAIS;
})(window.HB);
