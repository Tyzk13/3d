// Ordem Paranormal — descrição (o que é e como parece) de cada ritual e arma, em palavras próprias.
// O efeito em regra continua no campo t de cada item; aqui entra o campo d. Formato: Nome|descrição.
(function (HB) {
  'use strict';
  const A = HB.ACR;
  const RIT = `
Amaldiçoar Arma|Você grava símbolos do Outro Lado na arma, que passa a carregar a energia do elemento escolhido.
Compreensão Paranormal|O Conhecimento abre sua mente para a linguagem: palavras, escritos e até animais passam a fazer sentido.
Enfeitiçar|Sua presença fica irresistível para uma pessoa, que passa a tratar você como alguém de confiança.
Ouvir os Sussurros|Você escuta as vozes do Outro Lado e faz uma pergunta a elas. Nem sempre dizem a verdade.
Perturbação|Uma palavra de comando invade a mente do alvo e o corpo dele obedece antes de pensar.
Tecer Ilusão|Você cria uma imagem ou um som falso, sem corpo nem cheiro, para enganar quem está perto.
Terceiro Olho|Seus olhos passam a enxergar os rastros do paranormal, que brilham em volta de pessoas, objetos e lugares.
Amaldiçoar Tecnologia|A Energia entra num equipamento e faz ele funcionar além do que foi projetado.
Coincidência Forçada|O caos se dobra a seu favor e pequenas coincidências começam a ajudar você.
Eletrocussão|Uma descarga elétrica salta da sua mão até o alvo e queima circuitos no caminho.
Embaralhar|Cópias suas surgem ao redor e se movem junto, confundindo quem tenta acertar você.
Luz|Um objeto passa a brilhar com uma luz de cores instáveis, forte como uma lanterna.
Polarização Caótica|Você cria um campo magnético em volta do corpo, que puxa ou afasta metal.
Cicatrização|O tempo corre mais rápido nas feridas do alvo, que se fecham em segundos e deixam a idade no lugar.
Consumir Manancial|Você suga um pouco do tempo de vida de plantas, insetos e do solo em volta para se fortalecer.
Decadência|Espirais de Morte envolvem o alvo e fazem a carne dele apodrecer.
Definhar|Um jato de cinzas atinge o alvo e leva embora o fôlego e a força dele.
Espirais da Perdição|Espirais escuras se prendem ao corpo do alvo e deixam os golpes dele lentos.
Nuvem de Cinzas|Uma nuvem espessa de fuligem sobe do chão e esconde tudo o que está dentro dela.
Arma Atroz|Veias de Sangue cobrem a arma, que fica faminta e procura a carne do inimigo.
Armadura de Sangue|Seu sangue sai pela pele e endurece em placas que protegem o corpo.
Corpo Adaptado|O corpo muda por dentro para aguentar lugares onde uma pessoa comum morreria.
Distorcer Aparência|Carne, rosto e cabelo se remodelam até você parecer outra pessoa.
Fortalecimento Sensorial|Visão, audição e olfato ficam aguçados como os de um predador.
Ódio Incontrolável|Uma fúria cega toma conta do alvo, que bate mais forte e quase não sente dor.
Cinerária|Uma névoa carregada de paranormal toma o lugar e deixa os rituais mais difíceis de resistir.
Aprimorar Mente|A mente do alvo recebe um impulso do Conhecimento e pensa com mais clareza.
Detecção de Ameaças|Um sexto sentido avisa quando existe algo por perto que quer ferir você.
Esconder dos Olhos|Você some da percepção dos outros, que olham para o lugar e não veem nada.
Invadir Mente|Você força a entrada na mente de alguém, para machucar ou para conversar sem voz.
Localização|Você sente em que direção está uma pessoa ou objeto e a que distância.
Chamas do Caos|Você comanda o fogo: acende, apaga, esquenta ou joga chamas de um lugar para outro.
Contenção Fantasmagórica|Laços de Energia surgem do chão e prendem o corpo do alvo.
Dissonância Acústica|Um ruído distorcido engole todos os sons da área e deixa todos surdos.
Sopro do Caos|O ar obedece você: levanta, empurra ou vira uma ventania.
Tela de Ruído|Uma película de estática cobre seu corpo e absorve os golpes.
Desacelerar Impacto|O tempo fica lento em volta de quem cai ou de um projétil, e o impacto quase some.
Eco Espiral|Uma cópia de cinzas do alvo guarda os ferimentos dele e depois devolve todos de uma vez.
Miasma Entrópico|Uma nuvem tóxica explode no lugar e sufoca quem respira perto.
Paradoxo|Uma esfera se fecha no ponto escolhido e destrói tudo com o tempo correndo errado.
Velocidade Mortal|O tempo do alvo passa mais rápido, e o resto do mundo parece devagar para ele.
Aprimorar Físico|Os músculos do alvo se expandem e respondem melhor, com força ou agilidade.
Descarnar|Cortes surgem sozinhos na pele do alvo e não param de sangrar.
Flagelo de Sangue|Uma marca de Sangue é gravada no alvo com uma ordem. Desobedecer dói muito.
Hemofagia|Você arranca o sangue do alvo pela pele e usa a vida dele para se curar.
Transfusão Vital|Sua própria vida passa pelo toque e fecha as feridas de outra pessoa.
Proteção contra Rituais|Uma aura de Medo envolve o alvo e enfraquece o que vem do Outro Lado.
Rejeitar Névoa|Um redemoinho limpa a névoa do lugar e atrapalha quem tenta conjurar rituais.
Alterar Memória|Você entra nas lembranças recentes do alvo e reescreve ou apaga o que aconteceu.
Contato Paranormal|Você faz um trato com uma entidade de Conhecimento, que ajuda e cobra em sanidade.
Mergulho Mental|Você mergulha nos pensamentos do alvo e procura respostas que ele não pode esconder.
Vidência|Uma superfície que reflete mostra e deixa ouvir alguém distante, como uma janela.
Convocação Instantânea|Um objeto marcado com seu símbolo some de onde está e aparece na sua mão.
Salto Fantasma|Seu corpo vira Energia pura e reaparece em outro ponto.
Transfigurar Água|Você controla a água: congela, derrete, cria ondas ou faz tudo virar vapor.
Transfigurar Terra|Terra, pedra e lama mudam de forma e de dureza conforme sua vontade.
Âncora Temporal|Uma aura espiralada prende o alvo ao lugar onde ele está, como se o tempo o segurasse.
Poeira da Podridão|Uma poeira escura toma a área, apodrece os vivos e impede que se curem.
Tentáculos de Lodo|Uma fenda se abre no chão e solta tentáculos de lodo que agarram quem está perto.
Zerar Entropia|Você tira o movimento do alvo, que congela no tempo ainda consciente.
Ferver Sangue|O sangue do alvo esquenta até ferver dentro das veias.
Forma Monstruosa|Seu corpo cresce e se deforma até virar uma criatura de Sangue, movida pela violência.
Purgatório|Uma poça de sangue cobre o chão e deixa os inimigos sensíveis a cada golpe.
Vomitar Pestes|Você vomita um enxame de criaturas de Sangue, que devoram o que estiver no caminho.
Dissipar Ritual|Você rompe a ligação com o Outro Lado e apaga os rituais ativos na área.
Controle Mental|Você toma a vontade do alvo, que passa a cumprir suas ordens como um fantoche.
Inexistir|Um toque começa a apagar o alvo da realidade, corpo e lembrança.
Possessão|Sua consciência deixa o corpo e assume o controle do corpo de outra pessoa.
Alterar Destino|Você vê alguns segundos à frente e muda o que ia acontecer.
Deflagração de Energia|Toda a Energia que você acumulou explode em volta e destrói qualquer tecnologia.
Teletransporte|Você e seus aliados viram Energia e reaparecem em outro lugar, mesmo muito longe.
Convocar o Algoz|Uma figura que só o alvo enxerga direito surge e o persegue até alcançar. Ela tem a forma do maior medo dele.
Distorção Temporal|O tempo para em volta de você, e só você continua se mexendo.
Fim Inevitável|Um buraco negro se abre no espaço e puxa tudo para a destruição.
Capturar o Coração|Uma paixão doentia nasce no alvo, que passa a querer ajudar você a qualquer custo.
Invólucro de Carne|Uma cópia sua, de carne e sangue, se ergue do chão e segue suas ordens.
Vínculo de Sangue|Uma marca liga seu corpo ao de outra pessoa, e a dor de um passa para o outro.
Canalizar o Medo|Você entrega parte do seu poder a alguém, que pode conjurar um ritual seu.
Conhecendo o Medo|Você mostra ao alvo o Medo em sua forma pura, e a mente dele se quebra.
Lâmina do Medo|Uma lâmina feita de Medo rasga o corpo e a alma do alvo. A ferida nunca parece certa.
Medo Tangível|Seu corpo vira manifestação do Medo e deixa de seguir as fraquezas humanas.
Presença do Medo|O Medo sai de você em ondas e esmaga a mente e o corpo de quem está perto.
Esfolar|A pele do alvo se abre em cortes finos, como se fosse arrancada por garras invisíveis.
Sede de Adrenalina|O corpo ignora os próprios limites para vencer um salto, uma escalada ou uma queda.
Odor da Caçada|Seu olfato vira o de um caçador, e o cheiro da presa não sai mais da sua cabeça.
Martírio de Sangue|Você se entrega ao Sangue e vira uma fera. O preço pode ser não voltar a ser humano.
Apagar as Luzes|As luzes ao redor morrem de uma vez, e só você continua enxergando.
Língua Morta|Um cadáver volta a falar por alguns instantes e responde o que sabia em vida.
Fedor Pútrido|Seu corpo ganha a aparência e o cheiro de um cadáver.
Singularidade Temporal|O tempo de um objeto corre até o fim, e ele enferruja, racha ou vira pó.
Desfazer Sinapses|Você corta as ligações do cérebro do alvo, que sente dor e perde o raciocínio.
Aurora da Verdade|Uma luz dourada se espalha e ninguém dentro dela consegue mentir ou se esconder.
Relembrar Fragmento|Um papel queimado, rasgado ou apagado volta a mostrar o que estava escrito.
Pronunciar Sigilo|Você fala um sigilo proibido, e o som sozinho altera o alvo.
Overclock|Você força um aparelho além do limite para arrancar dele a informação que esconde.
Tremeluzir|Seu corpo vibra tão rápido que consegue atravessar paredes.
Mutar|Todo som em volta de você desaparece: passos, voz e até a respiração.
Milagre Ionizante|Uma descarga de radiação limpa o corpo do alvo de um mal, com risco de deixar outro.
Acumular|Um objeto em movimento congela no ar e guarda força até ser solto.
Adoentar|Você cria uma toxina ou doença no sangue do alvo.
Amaldiçoar Proteção|Símbolos do elemento cobrem sua proteção e a deixam mais resistente ao paranormal.
Amplificação Acústica|Cada som que você faz vira uma onda de choque.
Aplicar Vetor|Você dá uma direção e uma velocidade a algo, que é lançado como se tivesse sido empurrado.
Aposta Brutal|Você aposta a própria vida em troca de poder, sangrando a cada instante.
Aposta Viciada|Você aposta contra a sorte de alguém: cada erro dele é seu ganho, cada acerto é sua perda.
Aprimorar Corpo|O corpo do alvo fica mais denso e difícil de derrubar.
Aprimorar Movimento|O tempo ajuda cada passo, e o alvo se move com leveza.
Aprimorar Raciocínio|Os impulsos do cérebro aceleram, e o alvo reage antes dos outros.
Arco da Verdade|Um arco de luz dourada surge nas suas mãos e dispara flechas de Conhecimento.
Área Demarcada|Símbolos no chão formam uma barreira contra criaturas do elemento oprimido.
Arma Impossível|A arma deixa de fazer sentido para os olhos e passa a ferir com o próprio Medo.
Arrancar o Cerne|Sua mão atravessa o corpo do alvo e sai com um órgão.
Arsenal Entrelaçado|Seu sangue se une às armas, e você paga com o corpo para bater mais forte.
Artilharia Medonha|Um disparo enorme de Medo se forma e avança devagar, sem que nada o segure.
Asas de Ícaro|Uma pena vira um par de asas douradas nas suas costas. Elas falham se você for ferido.
Ascensão de Espinhos|Espinhos de sangue brotam do chão e prendem o alvo no lugar.
Ataque Fantasma|Golpes invisíveis ficam parados no ar, esperando alguém passar.
Aterrissagem|Você vira um raio, sobe e cai com força no meio dos inimigos.
Auto-Mutilar|O sangue do alvo se rebela e rasga o próprio corpo por dentro.
Bang!|Você aponta o dedo como uma arma e dispara uma bala de luz dourada.
Bang! (Energia)|Você aponta o dedo como uma arma e dispara um clarão vermelho que queima.
Batimento Sincronizado|Dois corações batem juntos, e a cura de um chega também ao outro.
Bênção da Lua de Sangue|Uma lua vermelha surge no alto, fere os inimigos e cura os amigos.
Bênção Maldita|Você divide todos em dois grupos, e a dor de um vira a cura do outro.
Cadeia Muscular|Fibras extras crescem sobre os músculos e recebem os golpes no lugar do corpo.
Calabouço do Medo|Todos ficam presos num espaço criado pelo Medo, onde quem dita o ritmo é você.
Callback|Você deixa uma marca no chão e pode voltar a ela num piscar de olhos.
Cauterizar|Uma corrente elétrica fecha as feridas queimando a pele. Funciona, mas dói.
Chama da Clarividência|Uma chama branca ilumina o que passaria despercebido numa investigação.
Chamas Impossíveis|Um fogo que não deveria existir, misturado com Medo, cobre a arma ou vira uma bola de chamas.
Chifres de Lúcifer|Chifres de sangue crescem na sua cabeça e deixam seus golpes e saltos mais fortes.
Ciclo Alterado|A idade do alvo avança ou volta uma fase da vida.
Cinturão|Pedaços do chão se soltam e giram em volta de você como asteroides.
Clone das Sombras|A sombra do alvo se levanta, ganha corpo e tenta matar o dono.
Cobertor de Escuridão|Uma escuridão viva cobre a área, protege os aliados e sufoca os outros.
Cobertura de Sangue|Uma parede de sangue se ergue do chão e serve de proteção.
Cobrir em Lodo|Uma camada de lodo escuro endurece sobre um item e o deixa mais resistente.
Coletora|Uma foice feita de Morte surge na sua mão e colhe a vida de quem ela corta.
Colunas de Sangue|Pilares pontudos de sangue sobem do chão e atravessam o alvo.
Contatar o Medo|Você toca o Medo diretamente e quase deixa de ser notado pelo mundo.
Coroa de Energia|Cristais flutuam em volta da sua cabeça e disparam contra os inimigos.
Corrente de Tesla|Fios de eletricidade ligam os aparelhos do lugar e formam uma armadilha.
Correntes do Controle|Correntes douradas prendem a vontade do alvo a uma ordem sua.
Corrupção Medonha|Você deixa o Medo entrar no corpo ou na mente e troca humanidade por poder.
Corvos das Sombras|Corvos feitos de sombra atendem seu chamado para atacar ou carregar coisas.
Costuras do Sangue|Fios de sangue costuram as feridas do alvo, que fica frágil logo depois.
Criar Maldição|Você inventa uma maldição e a coloca num item por algum tempo.
Cubo Perfeito|Um cubo de Energia se fecha e recebe os ataques que tentam passar por ele.
Desabrochar Aurífico|Uma flor dourada nasce na mente do alvo e abre caminho para fora.
Desabrochar Frígido|Uma flor de gelo cresce no sangue do alvo e congela o corpo por dentro.
Desaceleração Temporal|Uma bolha deixa tudo lento, menos você.
Desfazer Maldição|Você cala a maldição de um item, que volta a ser comum por um tempo.
Dilaceração|Com um gesto, os cortes que a arma já fez se abrem de novo.
Disparos Compactos|A Energia se comprime num vórtice e sai em tiros ardentes.
Efeito de Maré|Uma onda atravessa a matéria em linha reta e empurra o que está nela.
Enciclopédia Mental|O texto ou desenho de uma superfície some dela e passa para a sua memória.
Enganação Corpórea|Você conta uma mentira ao corpo do alvo, e o corpo acredita.
Entalpia|Você tira ou coloca calor em alguém ou em um objeto.
Entrelaçar|Correntes do elemento escolhido surgem do nada e prendem o alvo.
Esfera Reveladora|Uma esfera de luz atinge o alvo e mostra os pontos fracos dele.
Espiral do Silêncio|Um assunto fica preso na garganta do alvo, que não consegue falar dele.
Espreitar|Seu corpo se desfaz em cinzas e se move quase sem ser visto.
Exorcizar|Um raio de luz expulsa a criatura da realidade por alguns dias.
Explosivo da Rainha|Um toque transforma um lugar ou objeto em bomba, pronta para quando alguém chegar.
Face|Um rosto que não deveria existir aparece e ri, e quem ouve perde um pouco da razão.
Falso Conforto|O tempo do descanso rende mais, e quem dorme acorda como se tivesse dormido bem melhor.
Feixe Celestial|Uma coluna de luz cai do céu sobre o alvo, sem se importar com paredes.
Ferrão Perturbador|Um ferrão de luz perfura a mente do alvo e o deixa sem reação.
Fissionar|Você quebra os átomos de um objeto e o transforma numa bomba.
Flagelo Mental (variação)|Uma ordem é gravada na mente do alvo, e desobedecer castiga o pensamento.
Foco de Ódio|Todos passam a acreditar que a culpa de tudo é de uma pessoa só.
Fraquejar|Os reflexos e a resistência do alvo envelhecem por um momento.
Gerar Entropia|O corpo do alvo acelera junto com a desordem à volta dele.
Globo Espião|Um olho voador de carne observa o lugar e mostra tudo para você.
Halt|Seu corpo para no mesmo instante, sem sentir a queda nem a batida.
Heartstop|O coração do alvo para, e a dor espera ele voltar a bater.
Icógnita|O próximo ritual sai com um elemento que nem você sabe qual será.
Ilusão de Medo|Uma visão feita de Medo puro toma os sentidos do alvo e pode nunca mais sair.
Intensificar Emoções|As emoções do alvo explodem e não deixam espaço para pensar.
Jaula de Sangue|Uma gaiola viva de carne se fecha sobre o alvo e aperta aos poucos.
Lâmina Adaptada|A arma muda de forma no meio do golpe, como se fosse líquida.
Lâmina Astral|A lâmina passa a cortar também a mente de quem ela acerta.
Lâmina de Conhecimento|Cada golpe da arma lê o inimigo e conta a você quem ele é.
Lapso|O espaço entre você e o alvo some, e ele aparece ao seu lado.
Lembranças Mórbidas|Cadáveres se erguem com restos de memória e obedecem ordens simples.
Lente Áurea|Um brilho nos seus olhos mostra as emoções das pessoas em cores.
Marca da Morte|Uma marca escura no alvo atrai a Morte, que passa a feri-lo mais.
Marca da Sanguinolência|Suas unhas deixam uma marca que você pode fazer sangrar de longe.
Memento Manancial|Um casulo de lodo envolve o corpo e troca anos de vida por cura.
Mestre do Medo|Você se abre a todos os elementos ao mesmo tempo, pelo caminho do Medo.
Metamorfose|A matéria se rearranja e um objeto ganha outra forma.
Mundo dos Sonhos|O alvo fica preso num sonho que consome a mente dele a cada instante.
Névoa Negatória|Uma névoa aprende com cada ferida e passa a barrar aquele tipo de golpe.
O Medo Final|O ápice de tudo o que você conjurou volta de uma vez, num som que ninguém deveria ouvir.
Obra-Prima|Seu sangue vira arte: escudo, explosão, prisão ou outra forma que a luta pedir.
Perfume Carnal|Um cheiro irresistível sai da sua pele e deixa as pessoas dispostas a ajudar.
Playback|O lugar mostra de novo, em holograma, algo que aconteceu ali.
Ponto de Vista|Sua visão passa para os olhos de um animal.
Previsão do Medo|O Medo mostra o futuro, e você sabe exatamente como não falhar.
Prisão de Tendões|Tendões saem do chão, enrolam o alvo e tiram a força dele.
Projeção Astral|Seu espírito sai do corpo e anda por aí, sem peso e quase invisível.
Purificação|Uma luz calma limpa o corpo e fecha as feridas aos poucos.
Rastro de Fúria|Um rastro vermelho fica por onde você passa e enfurece quem pisa nele.
Refinamento Áureo|O Conhecimento guia suas mãos, e você luta com a cabeça em vez da força.
Relapso|A mente do alvo volta alguns anos e esquece o que viveu desde então.
Repulsão|Uma esfera vermelha explode e joga todos para longe.
Restauração Primordial|O corpo volta ao estado em que deveria estar, inteiro. A mente paga por isso.
Retaliação Caótica|Você joga com o acaso no meio do golpe: ou ele some, ou vem pior.
Retrogênesis|O alvo fica mais jovem e perde o que aprendeu nesses anos.
Roda-Roda|Uma roleta de Energia gira no ar e sorteia o castigo.
Rota de Fuga|O caminho mais seguro para sair dali aparece na sua mente.
Roubo Cinético|Você rouba o movimento do alvo e corre com ele.
Santuário de Sangue|Um templo de carne cresce em volta e fere todos que estão dentro.
Saque Rápido (ritual)|Seus itens saltam para a mão antes mesmo de você procurar por eles.
Sigilos de Proteção|Sigilos dourados aparecem na sua pele e usam o que você sabe para resistir.
Sino Consumidor|Um sino de lodo se ergue, e o som dele para o tempo de quem escuta.
Sobrepujar a Dor|O alvo transforma medo e desespero em força para continuar lutando.
Suportar|Você tira o sofrimento da mente de alguém e carrega no lugar dele.
Supressão de Ruído|O barulho de uma ação some, como se nada tivesse acontecido.
Suprimir Sentimentos|Suas emoções ficam frias e ninguém consegue ler o seu rosto.
Toque da Morte|Seu toque deixa feridas que o tempo não cura.
Tornar Condutor|O corpo do alvo passa a atrair eletricidade.
Tribunal das Máscaras|Figuras mascaradas surgem e julgam o alvo pela acusação que você fizer.
Troca Equivalente|A vida que sai de um corpo entra em outro, na mesma medida.
Ufania|O orgulho pelas vitórias dos aliados vira força para o seu próximo passo.
Vazio de Energia|Uma esfera roxa atravessa o lugar e apaga tudo o que toca.
Voo|A gravidade deixa de valer para você, que sobe e se move pelo ar.
Voz do Demônio|Sua voz engrossa e se multiplica, e quem escuta treme.
XD|Você abraça o caos e perde a razão rindo, mais forte do que nunca.
Amaldiçoar Arma (variação)|A arma é marcada com o Medo, em vez de um dos quatro elementos.
Amaldiçoar Proteção (Medo)|A proteção é marcada com o Medo e enfraquece qualquer ataque paranormal.`;
  const ARM = `
Coronhada|Golpe com o cabo ou a coronha da arma de fogo, para quando o inimigo chega perto demais.
Faca|Lâmina curta de cozinha, caça ou bolso. Fácil de achar e de esconder.
Martelo|Ferramenta de oficina com cabeça de metal.
Punhal|Lâmina estreita e pontuda, feita para furar.
Bastão|Taco, cano ou pedaço de madeira firme.
Machete|Facão largo usado para abrir caminho no mato.
Lança|Haste comprida com ponta afiada.
Cajado|Vara longa de madeira, segurada com as duas mãos.
Arco|Arco comum de caça ou esporte.
Besta|Arco montado numa coronha, com gatilho e corda travada.
Pistola|Arma curta semiautomática, a mais comum entre policiais.
Revólver|Arma curta de tambor, simples e confiável.
Fuzil de Caça|Arma longa de caçadores e sitiantes.
Machadinha|Machado pequeno, de uma mão, bom para cortar lenha e lançar.
Nunchaku|Arma das artes marciais que gira rápido e é difícil de prever.
Corrente|Corrente pesada de metal, usada como chicote.
Espada|Lâmina longa e reta, clássica, de um ou dois gumes.
Florete|Espada leve da esgrima, para estocadas.
Machado|Lâmina pesada na ponta de um cabo, feita para derrubar árvores.
Maça|Bastão com cabeça de metal que amassa até armaduras.
Acha|Machado de guerra de cabo longo.
Gadanho|Foice grande de cabo comprido, a mesma da figura da Morte.
Katana|Espada japonesa curva, de um gume só, muito afiada.
Marreta|Ferramenta de demolição com cabeça enorme de ferro.
Montante|Espada quase do tamanho de uma pessoa.
Motosserra|Serra a motor com corrente de dentes, barulhenta e difícil de controlar.
Arco Composto|Arco moderno com roldanas, mais forte e preciso.
Balestra|Besta pesada, de disparo muito forte e recarga lenta.
Submetralhadora|Arma automática compacta, que cabe numa mão.
Espingarda|Arma longa que espalha chumbo, devastadora de perto.
Fuzil de Assalto|Arma militar de tiro rápido, usada por exércitos.
Fuzil de Precisão|Arma de longo alcance com luneta, para um tiro certeiro.
Bazuca|Lançador de foguetes de ombro, feito contra veículos.
Lança-chamas|Tanque de combustível ligado a um bico que cospe fogo.
Metralhadora|Arma pesada que dispara sem parar, em geral apoiada no chão.
Pregador Pneumático|Ferramenta de construção que atira pregos com ar comprimido.
Estilingue (SaH)|Forquilha com elástico forte, que atira pedras, bolinhas e até granadas.
Revólver Compacto|Revólver pequeno de cano curto, feito para andar escondido.
Baioneta|Lâmina que se prende na ponta de uma arma longa.
Faca Tática|Faca militar equilibrada, boa para atacar e aparar.
Gancho de Carne|Gancho de açougue com ponta afiada, que pode ser preso a uma corda.
Bastão Policial|Bastão com empunhadura lateral, usado pela polícia.
Picareta|Ferramenta de mineração com ponta que fura pedra.
Shuriken (SaH)|Estrelas de metal afiadas, lançadas com a mão.
Pistola Pesada|Pistola de calibre grosso e coice forte.
Espingarda de Cano Duplo|Espingarda antiga com dois canos, que podem atirar juntos.
Estaca|Pedaço de madeira ou metal com a ponta afiada.
Adaga|Lâmina curta de dois gumes, fácil de esconder na roupa.
Wakizashi|Espada japonesa curta, par tradicional da katana.
Cassetete|Bastão curto de borracha ou madeira, para dominar sem matar.
Lâmina Curta|Espada pequena, maior que uma adaga e menor que uma espada.
Cutelo|Faca larga e pesada de açougueiro.
Porrete|Pedaço grosso de madeira que cabe numa mão.
Lança Extensa|Lança mais comprida que o normal, para manter o inimigo longe.
Macuahuitl|Arma asteca de madeira com lâminas de obsidiana nas bordas.
Dardo de Caça|Dardo leve de arremesso, com ponta que pode levar veneno.
Zarabatana|Tubo comprido em que se sopra para lançar dardos em silêncio.
Besta Leve|Besta pequena, que se dispara com uma mão só.
Arco Curto|Arco menor, fácil de usar em movimento.
Estilingue|Forquilha com elástico, que atira qualquer coisa pequena.
Funda|Tira de couro que gira e arremessa pedras.
Glock-17|Pistola austríaca leve, muito usada por polícias.
M1911|Pistola americana clássica das guerras do século XX.
PP|Pistola pequena e discreta, famosa entre espiões.
Cano Curto|Espingarda serrada, fácil de carregar e ruim de mirar.
UZI|Submetralhadora israelense compacta, de tiro rápido.
Carabina|Arma longa mais leve e curta que um fuzil.
FBP|Submetralhadora portuguesa simples e resistente.
Garra Acoplada|Lâminas presas ao antebraço ou à mão, como garras.
Neko-te|Pontas de metal vestidas nos dedos, usadas por ninjas.
Karambit|Faca curva em forma de garra, com anel para o dedo.
Bastão Retrátil|Bastão de metal que se estende com um movimento do pulso.
Bastão de Choque|Bastão com eletrodos na ponta.
Chicote|Tira longa de couro que estala e enrola no alvo.
Espada Serrilhada|Espada com dentes de serra, que rasga em vez de cortar.
Hunga Munga|Lâmina africana de várias pontas, de forma imprevisível.
Mangual|Cabo ligado por corrente a uma bola de espinhos.
Kusarigama|Foice pequena presa a uma corrente com peso.
Tridente|Lança de três pontas, de pescadores e gladiadores.
Rapieira|Espada fina de duelo, com guarda trabalhada.
Sabre|Espada curva de cavalaria, feita para cortar em movimento.
Shuang Gou|Espada chinesa com ponta em gancho.
Foice|Lâmina curva de colheita num cabo longo.
Lâmina Energizada|Lâmina com circuito próprio, que acumula carga e a dispara.
Odachi|Katana gigante, longa demais para lutas apertadas.
Kunai|Lâmina curta de arremesso com anel no cabo.
Shuriken|Estrela de metal afiada, lançada com a mão.
Bumerangue Laminado|Bumerangue com fio cortante, que volta para a mão.
Besta Acoplada|Besta pequena presa ao antebraço.
Arpão|Lançador que dispara uma ponta com corda e puxa o que acertar.
Besta de Cano Duplo|Besta que carrega dois projéteis de uma vez.
MAC 11|Submetralhadora minúscula, que descarrega o pente em segundos.
Desert Eagle|Pistola enorme, de calibre pesado e barulho inconfundível.
M12|Submetralhadora italiana estável, comum em forças policiais.
MP7|Arma compacta moderna, com pente grande e munição curta.
Revólver Perfurante|Revólver modificado com bateria, que atravessa vários alvos num tiro carregado.
Revólver Pimenteiro|Pistola antiga de vários canos, que atira todos em sequência.
Sten|Submetralhadora britânica da Segunda Guerra, barata e simples.
AA12|Espingarda automática que dispara cartuchos em sequência.
AK-47|Fuzil soviético lendário, que funciona em qualquer condição.
AK-74|Sucessor do AK-47, mais fácil de controlar.
Canhão de Plasma|Arma experimental que dispara gás superaquecido.
FAMAS|Fuzil francês compacto, com o pente atrás do gatilho.
FN FAL|Fuzil belga pesado, usado por muitos anos no Brasil.
M16|Fuzil americano leve, famoso desde o Vietnã.
M39|Fuzil de atirador com luneta e tiro semiautomático.
M82|Fuzil gigante que fura blindagem a grande distância.
MP5|Submetralhadora alemã precisa, favorita de equipes de elite.
P90|Arma compacta de formato incomum, com pente de 50 balas em cima.
Railgun|Protótipo que acelera um projétil com ímãs e atravessa tudo.
Remington 870|Espingarda de bomba clássica, comum em viaturas.
SPAS-12|Espingarda de combate italiana, robusta e pesada.
Thompson|Submetralhadora dos gângsteres, com tambor redondo de balas.
Claymore|Espada escocesa enorme, que exige braço forte.
Espadão Serrilhado|Espada gigante com dentes, que destroça o que atinge.
Foice Grande|Foice de guerra enorme, movida com o corpo todo.
Lança Pesada|Lança grossa e reforçada, difícil de erguer.
Maça Pesada|Maça de cabeça enorme, para esmagar.
Mangual Gigante|Bola de espinhos do tamanho de uma cabeça, presa a uma corrente grossa.
Machado de Batalha|Machado de guerra de lâmina larga.
Martelo de Guerra|Martelo gigante que afunda chão e armadura.
Fat Mac|Fuzil de calibre absurdo, que dá um único tiro.
Minigun|Metralhadora de canos giratórios, normalmente presa a veículos.
RPG|Lançador de foguete portátil, que explode no impacto.
RPK|Metralhadora leve da família do AK, com bipé.`;
  const ler = txt => new Map(txt.trim().split('\n').map(l => { const i = l.indexOf('|'); return [l.slice(0, i), l.slice(i + 1)]; }));
  const pr = ler(RIT), pa = ler(ARM);
  A.RITUAIS.forEach(r => { r.d = pr.get(r.n) || ''; });
  A.ARMAS.forEach(a => { a.d = pa.get(a.n) || ''; });
})(window.HB);
