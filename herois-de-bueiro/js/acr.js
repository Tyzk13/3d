// Ordem Paranormal RPG (Livro de Regras, Sobrevivendo ao Horror e Achromatopsia): ficha, testes (Nd20, fica o maior), NEX, criação fácil, compêndio e ameaças.
// Dados em acr-dados1..4.js e acr-classes.js (Projeto Achromatopsia, de Dorcamo e colaboradores; suplemento não oficial).
(function (HB) {
  const UI = HB.UI, S = HB.S, esc = UI.esc, A = HB.ACR;
  const ATTRS = [['AGI', 'Agilidade'], ['FOR', 'Força'], ['INT', 'Intelecto'], ['PRE', 'Presença'], ['VIG', 'Vigor']];
  const GRAUS = ['Leigo', 'Treinado', 'Veterano', 'Expert', 'Mestre'], BON = [0, 5, 10, 15, 20];
  const AUM_NEX = [20, 50, 80, 95], GRAU_NEX = [35, 70], TRILHA_NEX = [10, 40, 65, 99];
  const GRAU_QTD = { combatente: 2, especialista: 5, ocultista: 3, portador: 4, demibesta: 2 };
  const ELEMENTOS = ['Conhecimento', 'Energia', 'Morte', 'Sangue'];
  const PER = A.PERICIAS, perDe = id => PER.find(p => p.id === id);
  const CONDICOES = ['Abalado', 'Apavorado', 'Atordoado', 'Caído', 'Cego', 'Desprevenido', 'Em Chamas', 'Enjoado', 'Enlouquecendo', 'Fraco', 'Lento', 'Machucado', 'Morrendo', 'Sangrando', 'Vulnerável', 'Eletrificado', 'Frígido', 'Lépido'];

  // ---------- Cálculos ----------
  const dTxt = v => (v <= 0 ? '2d20↓' : v + 'd20');
  const val = (o, a) => (o.attrs && o.attrs[a] != null ? o.attrs[a] | 0 : 1);
  // Progressão: h.prog 'OP' usa a tabela do Livro de Regras; sem o campo (fichas antigas) ou 'Acr', a do Achromatopsia.
  const DO_LIVRO = {};
  const cls = h => { const c = A.classe(h.classe); if (!c || !c.livro || h.prog !== 'OP') return c;
    return DO_LIVRO[c.id] = DO_LIVRO[c.id] || Object.assign({}, c, c.livro, { chave: '', nomeChave: '', livroOP: true }); };
  const origem = h => (h.prog == null && A.ORIGENS.find(o => o.n === h.origem + ' (Achromatopsia)')) || A.ORIGENS.find(o => o.n === h.origem);
  const ehMundano = h => { const c = A.classe(h.classe); return !h.classe || !!(c && c.porNivel); };
  // Lista agrupada por livro.
  const opcoesLivro = (xs, v, vazio) => `<option value="">${esc(vazio)}</option>` + Object.entries(A.FONTES).map(([k, nm]) => { const g = xs.filter(x => x.f === k); return g.length ? `<optgroup label="${esc(nm)}">${g.map(x => `<option value="${esc(x.n)}" ${x.n === v ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</optgroup>` : ''; }).join('');
  const fonteDe = x => (x && x.f ? A.FONTES[x.f] : ''), comFonte = (s, x) => [s, fonteDe(x)].filter(Boolean).join(' · ');
  const rotNivel = (c, n) => (c.porNivel ? (c.nomeNivel || 'Nível') + ' ' + n : 'NEX ' + n + '%');
  const nexIdx = h => Math.max(1, A.NEXES.filter(x => x <= (h.nex | 0)).length);
  const grau = (h, id) => Math.max(0, Math.min(4, ((h.pericias || {})[id] | 0)));
  const bonusPer = (h, id) => BON[grau(h, id)] + (((h.perOutros || {})[id]) | 0);
  // Regra opcional (SaH): nível e NEX separados. h.nex continua guardando o degrau da classe (nível = NEX ÷ 5)
  // e h.expo guarda o NEX como exposição ao Outro Lado. Assim dá para ligar e desligar sem perder nada.
  const sep = h => h.modoNex === 'sep';
  const expo = h => Math.max(0, Math.min(99, h.expo | 0));
  const nivelDe = n => A.NEXES.indexOf(n) + 1;
  const degrau = (h, n) => (sep(h) ? 'nível ' + nivelDe(n) : 'NEX ' + n + '%');
  const emNivel = (h, t) => (sep(h) ? String(t || '').replace(/NEX (\d+)%/g, (m, n) => (A.NEXES.includes(+n) ? 'nível ' + nivelDe(+n) : m)) : t || '');
  const ALTERACOES = [
    [25, '', 'Ocultismo mesmo sem treino (+2 se for treinado). −5 em Diplomacia, Enganação ou Intimidação (escolha).'],
    [35, '', 'Some um atributo, menos Presença, no total de PE (anote em PE extra). −5 em Atletismo, Fortitude ou Reflexos (escolha).'],
    [50, '', 'Na próxima vez que Transcender, ganha afinidade com um elemento e passa a sofrer as alterações dele.'],
    [60, 'Sangue', '+1 dado em Sobrevivência e imune a calor e frio extremos. Não pode mais escolher 10.'],
    [75, 'Sangue', 'Conjura Aprimorar Físico em si (−1 PE se já conhece). −1 dado em Ciências, Medicina e Tecnologia.'],
    [90, 'Sangue', 'Conjura Forma Monstruosa (−1 PE se já conhece); +2 PE tiram as penalidades enquanto durar. A penalidade de 75% vai a −2 dados.'],
    [60, 'Morte', '+1 dado em Iniciativa e Reflexos. −1 dado em Diplomacia e Intuição.'],
    [75, 'Morte', 'Conjura Velocidade Mortal (−1 PE se já conhece). A penalidade vai a −2 dados e inclui Enganação e Intimidação.'],
    [90, 'Morte', 'Não pode ser surpreendido e age sabendo o que farão os mais lentos. Perde 3 PE na primeira conversa com alguém em cada cena.'],
    [60, 'Conhecimento', 'Enxerga auras como em Terceiro Olho (−1 PE se já conhece). Fica sempre ofuscado.'],
    [75, 'Conhecimento', 'Sente perigos como em Detecção de Ameaças (−1 PE se já conhece). A penalidade de ofuscado vai a −2 dados.'],
    [90, 'Conhecimento', 'Conjura Vidência sem superfície reflexiva (−1 PE se já conhece). Fora da escuridão, fica cego.'],
    [60, 'Energia', 'Conjura Coincidência Forçada (−1 PE se já conhece). Role 1d6 por cena: 1 ruído, −1 dado em Presença · 2 o mestre pode trocar o alvo de uma ação no par ou ímpar · 3 um tique obrigatório, ou −1 SAN · 4 confuso por 1 rodada · 5 um número maldito no d20 causa 1d6 de Energia em volta · 6 nada.'],
    [75, 'Energia', 'Conjura Tela de Ruído (−1 PE se já conhece). Os efeitos do 1d6 pioram.'],
    [90, 'Energia', 'Conjura Salto Fantasma (−1 PE se já conhece). Não precisa falar para conjurar; digitando o ritual, DT +2. Os efeitos do 1d6 pioram de novo.'],
  ];
  const MARCOS_EXPO = [25, 35, 50, 60, 75, 90];
  // Sobe a exposição e diz qual alteração chegou.
  function expor(h, q) {
    const a = expo(h); h.expo = Math.max(0, Math.min(99, a + q));
    const novos = MARCOS_EXPO.filter(x => x > a && x <= h.expo);
    return `NEX ${a}% → ${h.expo}%.` + (novos.length ? ` Alteração de NEX ${novos.join('% e ')}%: veja na aba Progressão. Você também pode Transcender.` : '');
  }
  const ganhoRitual = (h, c) => (sep(h) && c ? ' ' + expor(h, c) : '');
  function painelExpo(h) {
    const e = expo(h), prox = MARCOS_EXPO.find(x => x > e), vale = ALTERACOES.filter(([n, el]) => n <= e && (!el || el === h.afinidade));
    return `<div class="bloco acr-expo"><div class="bloco-topo"><h3>Exposição ao Outro Lado</h3><span class="pontos">NEX ${e}%</span></div>
      <p class="dica">O NEX não sobe com o nível, só com o contato com o paranormal${prox ? `. Próxima alteração em <b>${prox}%</b>` : ''}.</p>
      <div class="comp-btns">${[[1, 'Moderada', 'mexer com a origem do paranormal ou lugar com Membrana danificada'], [2, 'Profunda', 'contato direto com criatura até VD 300'], [5, 'Total', 'Membrana arruinada ou criatura acima de VD 300'], [-1, 'Corrigir', 'tirar 1%']].map(([q, n, t]) => `<button type="button" class="btn pequeno" data-act="acr-expor" data-q="${q}" title="${t}">${n} ${q > 0 ? '+' : '−'}${Math.abs(q)}%</button>`).join('')}</div>
      <p class="dica">Moderada: mexer com a origem ou lugar danificado. Profunda: criatura até VD 300. Total: Membrana arruinada ou criatura maior. Ritual adicionado do livro já soma o círculo sozinho.</p>
      ${vale.length ? `<ul class="prog-inicio">${vale.map(([n, el, t]) => `<li><b>${n}%${el ? ' · ' + el : ''}:</b> ${esc(t)}</li>`).join('')}</ul>` : '<p class="dica">Nenhuma alteração ainda.</p>'}
      ${vale.length ? `<div class="comp-btns">${botaoLivro('paranormais', 'Transcender: pegar poder paranormal')}</div>` : ''}${e >= 60 && !h.afinidade ? '<p class="regra">Escolha a afinidade no topo da ficha para ver as alterações do elemento.</p>' : ''}</div>`;
  }
  const proxNex = n => A.NEXES.find(x => x > (n | 0));
  // Perícias que a origem dá (pelos nomes no texto).
  const perDaOrigem = o => (o ? PER.filter(p => new RegExp('\\b' + p.nome + '\\b', 'i').test(o.pericias)).map(p => p.id) : []);
  function derivados(h) {
    const c = cls(h) || { pv: [8, 3], pe: [1, 1], san: [8, 3] }, mund = ehMundano(h);
    const n = mund ? Math.max(1, Math.min(c.maxNivel || 10, h.nivel | 0 || 1)) : nexIdx(h), porPasso = c.semAttr ? 0 : 1;
    const vig = val(h, 'VIG'), pre = val(h, 'PRE');
    const pvMax = c.pv[0] + vig + (n - 1) * (c.pv[1] + vig * porPasso) + (h.pvExtra | 0) + (h.classe === 'sobrevivente' && h.trilha === 'Durão' ? (n >= 3 ? 6 : n >= 2 ? 4 : 0) : 0);
    const peMax = c.pe[0] + pre + (n - 1) * (c.pe[1] + pre * porPasso) + (h.peExtra | 0);
    let sanMax = c.san[0] + (n - 1) * c.san[1] + (h.sanExtra | 0);
    if (h.origem === 'Afetado' && (h.nex | 0) < 50) sanMax = Math.ceil(sanMax * 2 / 3);
    const limite = c.semAttr ? 1 : mund ? Math.max(1, Math.floor(n / 2)) : ((h.nex | 0) >= 99 ? 20 : Math.max(1, Math.floor((h.nex | 0) / 5)));
    const aumentos = c.semAttr ? (n >= 3 ? 1 : 0) : mund ? [2, 8].filter(x => x <= n).length : AUM_NEX.filter(x => x <= (h.nex | 0)).length;
    const ptsAttr = (c.ptsBase || 4) + (ATTRS.some(([a]) => val(h, a) === 0) ? 1 : 0) + aumentos;
    const gastoAttr = ATTRS.reduce((s, [a]) => s + Math.max(0, val(h, a) - 1), 0);
    const circ = (h.nex | 0) >= 85 ? 4 : (h.nex | 0) >= 55 ? 3 : (h.nex | 0) >= 25 ? 2 : 1;
    const r = { n, mund, pvMax, manaMax: peMax, sanMax, limite, defesa: 10 + val(h, 'AGI') + (h.protDef | 0) + (h.defExtra | 0), dtRitual: 10 + limite + pre, aumentos, ptsAttr, gastoAttr,
      limiteAttr: aumentos && !c.semAttr ? (mund ? 4 : 5) : 3, circ };
    return HB.modoManual ? HB.modoManual(h, r) : r;
  }
  const sanAtual = (h, d) => (h.san == null ? d.sanMax : h.san | 0);
  const pvAtual = (h, d) => (h.pv == null ? d.pvMax : h.pv);
  const peAtual = (h, d) => (h.mana == null ? d.manaMax : h.mana);

  // ---------- Dados ----------
  // Nd20 e fica o maior; com 0 dados ou menos, 2d20 e fica o menor.
  function rolarD20(qtd, bonus, quem, titulo, extra) {
    const pior = qtd <= 0, n = pior ? 2 : Math.min(10, qtd);
    const ds = Array.from({ length: n }, () => ({ l: 20, v: HB.D.d(20) }));
    const nat = pior ? Math.min(...ds.map(x => x.v)) : Math.max(...ds.map(x => x.v));
    let marcou = false; ds.forEach(x => { if (!marcou && x.v === nat) marcou = true; else x.fora = true; });
    const r = { tipo: 'teste', quem, titulo, formula: (pior ? '2d20 (fica o menor)' : n + 'd20 (fica o maior)') + (bonus ? (bonus > 0 ? ' + ' : ' − ') + Math.abs(bonus) : ''),
      dados: ds, bonus, total: nat + bonus, nat, nota: [nat === 20 ? '20 natural' : nat === 1 ? '1 natural' : '', extra].filter(Boolean).join(' · ') };
    return r;
  }
  const parseTeste = s => { const m = String(s || '').match(/(\d+)\s*d20\s*([+-]\s*\d+)?/i); return m ? { q: +m[1], b: m[2] ? +m[2].replace(/\s/g, '') : 0 } : { q: 1, b: 0 }; };
  // Dano: soma todos os NdM e números (palavras são ignoradas); no crítico, multiplica só os dados.
  function rolarDano(expr, mult) {
    const dados = []; let total = 0, sinal = 1;
    String(expr || '').replace(/([+-])|(\d+)\s*d\s*(\d+)|(\d+)/gi, (m, s, q, l, num) => {
      if (s) { sinal = s === '-' ? -1 : 1; return m; }
      if (l) { for (let k = 0; k < (+q || 1) * (mult || 1) && dados.length < 60; k++) { const v = HB.D.d(+l); dados.push({ l: +l, v, neg: sinal < 0 }); total += sinal * v; } }
      else if (num) total += sinal * +num;
      sinal = 1; return m;
    });
    return { dados, total };
  }
  const critDe = c => { const s = String(c || 'x2'), m = s.match(/^(\d+)/), x = s.match(/x(\d)/i); return { margem: m ? +m[1] : 20, mult: x ? +x[1] : 2 }; };

  // ---------- Modificações e maldições presas na arma ----------
  // Cada ataque guarda extras: [{ nome, el? }]. Só entra no cálculo o que vale sempre; o que custa PE ou depende da situação fica no texto.
  const EXTRAS = A.MODS_ARMA.map(m => ({ n: m.n, t: m.t, f: m.f, para: m.para, mun: /^(munição|bateria)/i.test(m.para) }))
    .concat(A.MALDICOES.filter(m => m.para === 'Arma').map(m => ({ n: m.n, t: m.t, f: m.f, el: m.el, mald: true })));
  const EFEITO = {
    'Certeira': { atq: 2 }, 'Cruel': { dano: 2 }, 'Perigosa': { margem: 2 }, 'Alongada': { atq: 2 }, 'Mira Laser': { margem: 2 }, 'Calibre Grosso': { dado: 1 },
    'Dum Dum': { mult: 1 }, 'Explosiva': { mais: '2d6' }, 'Afiada': { dado: 1 }, 'Massiva': { mult: 1, esp: 1 }, 'Discreta': { esp: -1 }, 'Serrilhada': { dano: 5 }, 'Fragmentada': { mais: '2d4' },
    'Erosiva': { mais: '1d8' }, 'Lancinante': { vezes: '1d8' }, 'Predadora': { dobra: true }, 'Reescrevedora': { mais: '2d6' }, 'Incandescente': { mais: '1d6' }, 'Tempestuosa': { mais: '1d6' },
    'Necrozada': { mais: '2d8' }, 'Corrompida': { mais: '1d10' }, 'Leitora': { q: -1 }, 'Áurea': { atq: 5, per: 'ocultismo' },
    'Inflexível': o => ({ atq: val(o, 'INT'), mais: val(o, 'INT') > 1 ? Math.floor(val(o, 'INT') / 2) + 'd6' : '' }),
  };
  const extraDe = nome => EXTRAS.find(x => x.n === nome);
  const efeitoDe = (o, nome) => { const e = EFEITO[String(nome).replace(' (Achromatopsia)', '')]; return typeof e === 'function' ? e(o) : e || {}; };
  // Quanto a categoria sobe: +I por modificação; maldições: a primeira +II e as outras +I. Munição modificada não muda a arma.
  const catExtra = xs => { const es = (xs || []).map(x => extraDe(x.nome)).filter(Boolean), m = es.filter(e => e.mald).length; return es.filter(e => !e.mald && !e.mun).length + (m ? m + 1 : 0); };
  const elExtra = x => { const e = extraDe(x.nome) || {}; return e.mald ? (e.el === 'Varia' ? x.el || '' : e.el) : ''; };
  const NEUTRO = { Sangue: 'Energia', Energia: 'Sangue', Morte: 'Conhecimento', Conhecimento: 'Morte' };
  const combinam = (a, b) => !a || !b || a === b || a === 'Medo' || b === 'Medo' || NEUTRO[a] === b;
  const conflito = xs => { const es = (xs || []).map(elExtra).filter(Boolean); for (const a of es) for (const b of es) if (!combinam(a, b)) return [a, b]; return null; };
  function serveNaArma(e, a) {
    if (e.mald) return true;
    const p = e.para.toLowerCase(), arma = acharPor(A.ARMAS, a.nome) || {}, tipo = a.tipo || 'corpo';
    if (/bateria/.test(p)) return /eletrônic/i.test(arma.t || '');
    if (/todas|qualquer/.test(p)) return true;
    if (tipo === 'fogo') return /fogo|muniç/.test(p);
    if (tipo === 'disparo') return /disparo|besta/.test(p) || p === 'munição' || /, munição/.test(p);
    if (tipo === 'arremesso') return /arremesso/.test(p);
    return /corpo/.test(p) || (p === 'arremesso' && /arremess/i.test(arma.t || '') && !/Achromatopsia/.test(e.n));
  }
  const maisDado = (expr, n) => (n ? String(expr).replace(/(\d*)\s*d\s*(\d+)/i, (m, q, l) => (+(q || 1) + n) + 'd' + l) : expr);
  // Ao mudar os extras, a categoria e os espaços da mesma arma no inventário acompanham.
  function ajustarInventario(o, a, antes) {
    const it = acharPor((o.inventario || []).map(x => ({ n: x.nome, x })), a.nome); if (!it) return;
    const esp = xs => (xs || []).reduce((q, x) => q + (efeitoDe(o, x.nome).esp | 0), 0), dc = catExtra(a.extras) - catExtra(antes), de = esp(a.extras) - esp(antes);
    if (dc && /^\d*$/.test(String(it.x.cat == null ? '' : it.x.cat))) it.x.cat = Math.max(0, (it.x.cat | 0) + dc);
    if (de) it.x.esp = (it.x.esp == null ? 1 : +it.x.esp || 0) + de;
  }
  function blocoExtras(a, i) {
    const xs = a.extras || [], arma = acharPor(A.ARMAS, a.nome), cat = arma ? (arma.cat | 0) + catExtra(xs) : null, ruim = conflito(xs);
    return `<div class="acr-extras"><h4>Modificações e maldições ${xs.length && cat != null ? `<small>categoria ${['0', 'I', 'II', 'III', 'IV'][cat] || cat + ' (passa de IV)'}</small>` : ''}</h4>
      ${xs.map((x, j) => { const e = extraDe(x.nome) || { t: '' }; return `<div class="acr-extra"><details><summary>${esc(x.nome)}<small>${e.mald ? 'Maldição · ' + esc(elExtra(x) || 'escolha o elemento') : 'Modificação' + (e.mun ? ' · munição' : '')}</small></summary><p>${esc(e.t)}</p></details>
        ${e.el === 'Varia' || x.nome === 'Antielemento' ? `<select id="ax-e-${i}-${j}" data-f="ataques.${i}.extras.${j}.el" data-re aria-label="Elemento de ${esc(x.nome)}">${opcoes([['', 'Elemento…']].concat(Object.keys(NEUTRO).map(k => [k, k])), x.el || '')}</select>` : ''}
        <button type="button" class="icone" data-act="acr-extra-tirar" data-i="${i}" data-j="${j}" aria-label="Tirar ${esc(x.nome)}">✕</button></div>`; }).join('')}
      ${ruim ? `<p class="regra">Atenção: ${ruim[0]} e ${ruim[1]} não combinam na mesma arma. Uma maldição anula a outra.</p>` : ''}
      <button type="button" class="btn pequeno" data-act="acr-extra" data-i="${i}">Colocar modificação ou maldição</button></div>`;
  }
  const ehVilao = o => o.vd !== undefined || !!o.base || o.categoria !== undefined;
  function ataquesDe(o) {
    if (ehVilao(o)) return (o.ataques || []).map(a => { const t = parseTeste(a.teste); return { nome: a.nome || 'Ataque', q: t.q, b: t.b, dano: a.dano || '1d6', bd: 0, crit: critDe(a.crit), obs: a.obs || '' }; });
    return (o.ataques || []).map(a => {
      const attr = a.attr || 'FOR', somaAttr = a.tipo === 'corpo' || a.tipo === 'arremesso';
      const xs = a.extras || [], ef = xs.map(x => efeitoDe(o, x.nome)), soma = k => ef.reduce((q, e) => q + (e[k] | 0), 0), crit = critDe(a.crit);
      const per = (ef.find(e => e.per) || {}).per || a.pericia || 'luta';
      // base multiplica no crítico; mais (dados extras) não multiplica.
      const base = [maisDado(a.dano || '1d6', soma('dado'))].concat(ef.map(e => e.vezes)).filter(Boolean).join(' + '), mais = ef.map(e => e.mais).filter(Boolean).join(' + ');
      if (ef.some(e => e.dobra)) crit.margem = 21 - (21 - crit.margem) * 2;
      crit.margem = Math.max(2, crit.margem - soma('margem')); crit.mult += soma('mult');
      return { nome: a.nome || 'Ataque', q: Math.max(0, val(o, attr) + soma('q')), b: bonusPer(o, per) + (a.bonus | 0) + soma('atq'), dano: base + (mais ? ' + ' + mais : ''), base, mais, bd: (a.danoBonus | 0) + soma('dano') + (somaAttr ? val(o, a.tipo === 'arremesso' ? 'FOR' : attr) : 0),
        crit, obs: [a.tipoDano, a.obs, xs.map(x => x.nome + (elExtra(x) ? ' (' + elExtra(x) + ')' : '')).join(', ')].filter(Boolean).join(' · '), attr, pericia: per };
    });
  }
  function teste(o, id, opts = {}) {
    const quem = o.nome || '', aj = opts.ajuste | 0;
    if (ehVilao(o)) {
      if (val(o, id) !== undefined && ATTRS.some(([a]) => a === id)) return rolarD20(val(o, id) + aj, 0, quem, ATTRS.find(([a]) => a === id)[1]);
      const t = (o.testes || {})[id]; if (!t) return null; const p = parseTeste(t);
      return rolarD20(p.q + aj, p.b, quem, (perDe(id) || { nome: id }).nome);
    }
    const at = ATTRS.find(([a]) => a === id);
    if (at) return rolarD20(val(o, id) + aj, 0, quem, at[1], aj ? (aj > 0 ? '+' : '') + aj + ' dado' : '');
    const pid = id === 'iniciativa' ? 'iniciativa' : String(id).replace(/^p:/, ''), p = perDe(pid); if (!p) return null;
    return rolarD20(val(o, p.attr) + aj, bonusPer(o, pid), quem, p.nome, [GRAUS[grau(o, pid)], aj ? (aj > 0 ? '+' : '') + aj + ' dado' : ''].filter(Boolean).join(' · '));
  }
  function ataque(o, i, opts = {}) {
    const a = ataquesDe(o)[i]; if (!a) return null;
    const r = rolarD20(a.q, a.b, o.nome || '', a.nome, a.obs); r.tipo = 'ataque';
    const crit = r.nat >= a.crit.margem; if (crit) r.critico = true;
    const d = rolarDano(a.base || a.dano, crit ? a.crit.mult : 1);
    if (a.mais) { const e = rolarDano(a.mais, 1); d.dados = d.dados.concat(e.dados); d.total += e.total; }
    r.dano = { formula: (a.base || a.dano) + (crit ? ' (dados x' + a.crit.mult + ')' : '') + (a.mais ? ' + ' + a.mais : '') + (a.bd ? ' + ' + a.bd : ''), dados: d.dados, total: Math.max(0, d.total + a.bd) };
    if (opts.alvoDef != null) { r.alvoDef = opts.alvoDef; r.acertou = r.total >= opts.alvoDef; r.rotuloAlvo = 'Def'; }
    return r;
  }
  function combatente(o) {
    const v = ehVilao(o), d = v ? null : derivados(o);
    const testes = ATTRS.map(([a, n]) => ({ id: a, rotulo: n, curto: a, texto: val(o, a) + 'd20', mini: val(o, a) + 'd20' }));
    if (v) Object.entries(o.testes || {}).forEach(([k, t]) => testes.push({ id: k, rotulo: (perDe(k) || { nome: k }).nome, curto: k.slice(0, 4).toUpperCase(), texto: t, mini: t }));
    else PER.forEach(p => { if (grau(o, p.id) > 0 || p.id === 'iniciativa') testes.push({ id: 'p:' + p.id, rotulo: p.nome, curto: p.nome.slice(0, 4).toUpperCase(), texto: val(o, p.attr) + 'd20+' + bonusPer(o, p.id), mini: '+' + bonusPer(o, p.id) }); });
    return {
      pvMax: v ? o.pvMax | 0 : d.pvMax, manaMax: v ? o.manaMax | 0 : d.manaMax, def: v ? o.defesa | 0 : d.defesa, dureza: 0, agi: val(o, 'AGI'), ordemClasse: 0,
      linha: v ? (o.categoria || 'Ameaça') + (o.vd ? ' · VD ' + o.vd : '') : nomeClasse(o),
      numeros: v ? [['Defesa', o.defesa | 0], ['VD', o.vd | 0], ['Desl.', o.desl || '9m']] : [['Defesa', d.defesa], [d.mund ? 'Nível' : sep(o) ? 'Nível · NEX' : 'NEX', d.mund ? d.n : sep(o) ? d.n + ' · ' + expo(o) + '%' : (o.nex | 0) + '%'], ['Limite PE', d.limite], ['SAN', sanAtual(o, d) + '/' + d.sanMax]],
      testes, escudo: testes.slice(0, 5).concat(testes.filter(t => /percep|iniciat|vontade|reflex|fortit/i.test(t.id)).slice(0, 3)),
      ataques: ataquesDe(o).map(a => ({ nome: a.nome, sub: `${a.q}d20+${a.b} · dano ${a.dano}${a.bd ? ' + ' + a.bd : ''} · ${a.crit.margem}/x${a.crit.mult}${a.obs ? ' · ' + a.obs : ''}` })),
      poderes: (v ? o.poderes || [] : (o.habilidades || []).concat(o.rituais || []).filter(x => x.custo)).map(p => ({ nome: p.nome || 'Habilidade', custo: p.custo | 0, desc: p.desc || '' })),
      multiAtaque: false,
    };
  }

  // ---------- Ficha ----------
  function novoPersonagem() {
    return { sistema: 'acr', nome: 'Novo agente', jogador: '', foto: '', classe: '', prog: 'OP', pp: 0, origem: '', trilha: '', afinidade: '', nex: 5, nivel: 1,
      attrs: { AGI: 1, FOR: 1, INT: 1, PRE: 1, VIG: 1 }, pericias: {}, perOutros: {}, protDef: 0, ataques: [], habilidades: [], rituais: [], inventario: [], pessoal: {},
      pv: null, mana: null, san: null, condicoes: [], escolhas: { classe: {}, origem: {} }, criado: Date.now() };
  }
  const patente = n => (n >= 90 ? 'Agente de Elite' : n >= 65 ? 'Oficial de Operações' : n >= 45 ? 'Agente Especial' : n >= 20 ? 'Operador' : 'Recruta');
  // Livro de Regras: a patente vem dos pontos de prestígio e define quantos itens de cada categoria.
  const PATENTES = [[200, 'Agente de Elite', [3, 3, 3, 2], 'ilimitado'], [100, 'Oficial de Operações', [3, 3, 2, 1], 'alto'], [50, 'Agente Especial', [3, 2, 1, 0], 'médio'], [20, 'Operador', [3, 1, 0, 0], 'médio'], [0, 'Recruta', [2, 0, 0, 0], 'baixo']];
  const patOP = h => PATENTES.find(p => (h.pp | 0) >= p[0]) || PATENTES[4];
  const patenteDe = h => (h.prog === 'OP' ? patOP(h)[1] : patente(h.nex | 0));
  const nomeClasse = h => { const c = cls(h); return [c ? c.nome : 'Sem classe', ehMundano(h) ? rotNivel(c || { porNivel: true }, h.nivel | 0 || 1) + (sep(h) ? ' · NEX ' + expo(h) + '%' : '') : sep(h) ? 'Nível ' + nexIdx(h) + ' · NEX ' + expo(h) + '%' : 'NEX ' + (h.nex | 0) + '%', h.trilha, h.origem].filter(Boolean).join(' · '); };

  function pentagono(o) {
    const pos = [[160, 30], [282, 118], [236, 262], [84, 262], [38, 118]];
    return `<svg class="hexagono penta" viewBox="0 0 320 300" role="group" aria-label="Atributos">
      <polygon class="hex-anel" points="${pos.map(p => p.join(',')).join(' ')}"/>
      ${ATTRS.map(([a, n], i) => `<g class="hex-no" data-act="rolar-attr" data-attr="${a}" tabindex="0" role="button" aria-label="Rolar ${n}">
        <circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="32"/><text x="${pos[i][0]}" y="${pos[i][1] + 4}" class="hex-dado">${val(o, a)}</text>
        <text x="${pos[i][0]}" y="${pos[i][1] + 22}" class="hex-sigla">${a}</text></g>`).join('')}
      <text x="160" y="160" class="hex-centro">Nd20</text><text x="160" y="180" class="hex-centro-sub">fica o maior</text></svg>`;
  }
  const passo = (campo, valor, rot, max, min = 0) => `<div class="passo"><button class="seta" data-act="sh-passo" data-f="${campo}" data-d="-1" data-min="${min}" data-max="${max}" aria-label="Diminuir ${esc(rot)}">−</button><b>${valor}</b><button class="seta" data-act="sh-passo" data-f="${campo}" data-d="1" data-min="${min}" data-max="${max}" aria-label="Aumentar ${esc(rot)}">+</button></div>`;
  const opcoes = (xs, atual, vazio) => (vazio != null ? `<option value="">${esc(vazio)}</option>` : '') + xs.map(x => { const [v, n] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(v)}" ${String(v) === String(atual) ? 'selected' : ''}>${esc(n)}</option>`; }).join('');
  const botaoLivro = (dest, rot) => `<button type="button" class="btn pequeno comp-btn" data-act="acr-livro" data-dest="${dest}">${esc(rot)}</button>`;
  function bonusBarra(estado) {
    const b = estado.ajuste | 0;
    return `<div class="ajuste" aria-label="Dados a mais ou a menos na próxima rolagem"><span class="aj-rot">Próxima rolagem</span>
      ${[-2, -1, 0, 1, 2, 3].map(i => `<button class="chip ${b === i ? 'on' : ''}" data-act="ajuste-fixo" data-v="${i}">${i ? (i > 0 ? '+' : '−') + Math.abs(i) + ' dado' : 'normal'}</button>`).join('')}</div>`;
  }
  function san(h, d) {
    const s = sanAtual(h, d), pct = d.sanMax ? Math.max(0, Math.min(100, s / d.sanMax * 100)) : 0;
    return `<div class="barra-san"><div class="bs-topo"><b>${s}</b><span>/ ${d.sanMax}</span></div><div class="bs-trilho"><span style="width:${pct}%"></span></div>
      <div class="bs-botoes">${[-5, -1, 1, 5].map(x => `<button class="chip" data-act="acr-san" data-d="${x}">${x > 0 ? '+' : '−'}${Math.abs(x)}</button>`).join('')}</div></div>`;
  }

  function pendencias(h, d) {
    const c = cls(h), p = [];
    if (!c) p.push('escolha a classe'); if (!h.origem) p.push('escolha a origem');
    if (h.modoCalc !== 'manual') {
      const s = d.ptsAttr - d.gastoAttr; if (s > 0) p.push(`${s} ponto${s > 1 ? 's' : ''} de atributo`); if (s < 0) p.push(`${-s} ponto de atributo a mais`);
      if (ATTRS.some(([a]) => val(h, a) > d.limiteAttr)) p.push(`nenhum atributo passa de ${d.limiteAttr} agora`);
    }
    if (c && !d.mund && (h.nex | 0) >= 10 && c.trilhas.length && !h.trilha) p.push('escolha a trilha');
    if (c && c.trilhaNiveis && d.n >= c.trilhaNiveis[0] && !h.trilha) p.push('escolha a trilha');
    if (!sep(h) && !d.mund && (h.nex | 0) >= 50 && !h.afinidade) p.push('escolha a afinidade (NEX 50%)');
    return p;
  }

  function ficha(h, estado) {
    const d = derivados(h), aba = estado.aba || 'combate', c = cls(h), o = origem(h);
    const pode = HB.P.podeEditarHeroi(h), dono = h.dono === HB.P.eu();
    const camps = HB.P.campanhasDoHeroi(h).filter(HB.P.ehMembro);
    const pend = pendencias(h, d), sA = d.ptsAttr - d.gastoAttr;
    return `<section class="pagina ficha acr ${pode ? '' : 'leitura'}" data-doc="herois:${esc(h.id)}">
      ${pode ? '' : `<p class="faixa">Ficha de ${esc(HB.A.nome(h.dono))}. Você pode ver e rolar, mas só o dono e o mestre da campanha mudam os números.</p>`}
      <div class="ficha-topo">
        <label class="foto-troca" title="Trocar foto">${UI.foto(h.foto, h.nome, 'grande')}<input type="file" accept="image/*" data-foto hidden><span>Trocar foto</span></label>
        <div class="ficha-ident">
          <label class="campo linha"><span>Agente</span><input id="a-nome" data-f="nome" value="${esc(h.nome)}"></label>
          <label class="campo linha"><span>Jogador</span><input id="a-jogador" data-f="jogador" value="${esc(h.jogador || '')}"></label>
          <div class="ficha-sel acr-sel">
            <label class="campo"><span>Classe</span><select id="a-classe" data-f="classe" data-re>${opcoes(A.CLASSES.map(x => [x.id, x.nome]), h.classe, 'Escolha…')}</select></label>
            ${d.mund ? `<label class="campo"><span>${esc(c && c.nomeNivel || 'Nível')}</span><input id="a-nivel" type="number" min="1" max="${c && c.maxNivel || 10}" data-f="nivel" data-re value="${d.n}"></label>`
              : `<label class="campo"><span>${sep(h) ? 'Nível' : 'NEX'}</span><select id="a-nex" data-f="nex" data-num data-re>${opcoes(A.NEXES.map((n, i) => [n, sep(h) ? i + 1 : n + '%']), h.nex | 0)}</select></label>`}
            ${sep(h) ? `<label class="campo"><span>NEX (exposição) %</span><input id="a-expo" type="number" min="0" max="99" data-f="expo" data-re value="${expo(h)}"></label>` : ''}
            <label class="campo"><span>Evolução</span><select id="a-modonex" data-f="modoNex" data-re>${opcoes([['', 'Só NEX'], ['sep', 'Nível e NEX separados']], h.modoNex || '')}</select></label>
            <label class="campo"><span>Origem</span><select id="a-origem" data-f="origem" data-re>${opcoesLivro(A.ORIGENS, o ? o.n : h.origem, 'Escolha…')}</select></label>
            ${c && c.trilhas.length ? `<label class="campo"><span>Trilha</span><select id="a-trilha" data-f="trilha" data-re>${opcoesLivro(c.trilhas, h.trilha, c.trilhaNiveis ? (d.n >= 2 ? 'Escolha…' : 'no 2º estágio') : (h.nex | 0) >= 10 ? 'Escolha…' : 'em ' + degrau(h, 10))}</select></label>` : ''}
            ${c && c.livro ? `<label class="campo"><span>Progressão</span><select id="a-prog" data-f="prog" data-re>${opcoes([['OP', 'Livro de Regras'], ['Acr', 'Achromatopsia']], h.prog || 'Acr')}</select></label>` : ''}
            <label class="campo"><span>Afinidade</span><select id="a-afin" data-f="afinidade" data-re>${opcoes(ELEMENTOS, h.afinidade, 'Nenhuma')}</select></label>
          </div></div>
        <div class="ficha-acoes">${camps.map(x => `<a class="chip-link" href="#campanha-${esc(x.id)}">${esc(x.nome)}</a>`).join('')}
          ${dono || !h.dono ? '<button class="btn pequeno" data-act="duplicar-heroi">Duplicar</button><button class="btn pequeno perigo-txt" data-act="apagar-heroi">Apagar</button>' : ''}</div>
      </div>
      <div class="ficha-fixa" aria-hidden="true"><b>${esc(h.nome)}</b>${UI.barraMini('pv', pvAtual(h, d), d.pvMax)}${UI.barraMini('mana', peAtual(h, d), d.manaMax)}<span>SAN ${sanAtual(h, d)}</span></div>
      ${pend.length ? `<p class="pendente">Para fechar a ficha: ${esc(pend.join(' · '))}.</p>` : ''}
      <div class="ficha-grade">
        <div class="col-esq">
          ${pentagono(h)}
          <div class="acr-numeros">${[['Defesa', d.defesa], ['Limite PE', d.limite], ['DT ritual', d.dtRitual], [d.mund ? (c && c.nomeNivel) || 'Nível' : 'Patente', d.mund ? d.n : patenteDe(h)]].map(([r, v]) => `<div><small>${r}</small><b>${v}</b></div>`).join('')}</div>
          <div class="recursos"><h4>Vida (PV)</h4>${UI.barra('pv', pvAtual(h, d), d.pvMax, 'heroi:' + h.id)}<h4>Esforço (PE)</h4>${UI.barra('mana', peAtual(h, d), d.manaMax, 'heroi:' + h.id)}<h4>Sanidade (SAN)</h4>${san(h, d)}</div>
          ${c ? `<p class="dica">${esc(c.nome)}: PV ${c.pv[0]}+VIG (+${c.pv[1]}${c.semAttr ? '' : '+VIG'}), PE ${c.pe[0]}+PRE (+${c.pe[1]}${c.semAttr ? '' : '+PRE'}), SAN ${c.san[0]} (+${c.san[1]}) ${c.porNivel ? 'por ' + (c.nomeNivel || 'nível').toLowerCase() : sep(h) ? 'por nível' : 'por NEX'}.</p>` : ''}
          <div class="condicoes" aria-label="Condições">${CONDICOES.map(x => `<button class="cond ${(h.condicoes || []).includes(x) ? 'on' : ''}" data-act="condicao" data-v="${x}" aria-pressed="${(h.condicoes || []).includes(x)}">${x}</button>`).join('')}</div>
        </div>
        <div class="col-meio">
          <div class="bloco"><div class="bloco-topo"><h3>Atributos</h3><span class="pontos ${sA < 0 ? 'ruim' : sA === 0 ? 'ok' : ''}">${d.gastoAttr} / ${d.ptsAttr} pts</span></div>
            <div class="tabela-rolagem"><table class="tabela-attr"><tbody>${ATTRS.map(([a, n]) => `<tr><th scope="row">${n}</th><td>${passo('attrs.' + a, val(h, a), n, 6)}</td><td><button class="btn-dado" data-act="rolar-attr" data-attr="${a}">${dTxt(val(h, a))}</button></td></tr>`).join('')}</tbody></table></div>
            <p class="dica">Todos começam em 1 com ${c && c.ptsBase || 4} pontos; baixar um para 0 dá +1 ponto; máximo 3 na criação. ${sep(h) ? 'Aumentos nos níveis 4, 10, 16 e 19' : 'Aumentos em NEX 20, 50, 80 e 95%'} (até 5). Teste: role tantos d20 quanto o atributo e fique com o maior; com 0, role 2d20 e fique com o menor.</p></div>
          ${bonusBarra(estado)}
          <div class="bloco"><div class="bloco-topo"><h3>Perícias</h3><span class="pontos">${PER.filter(p => grau(h, p.id) > 0).length} treinadas</span></div>
            <div class="tabela-rolagem"><table class="tabela-attr pericias acr-per"><thead><tr><th>Perícia</th><th>Grau</th><th>Outros</th><th>Total</th><th></th></tr></thead><tbody>${PER.map(p => `<tr class="${grau(h, p.id) ? 'treinada' : ''}">
              <th scope="row">${esc(p.nome)}${p.so ? '<sup title="Só treinada">*</sup>' : ''}${p.carga ? '<sup title="Penalidade de carga">+</sup>' : ''} <small>${p.attr}</small></th>
              <td><select id="ap-g-${p.id}" data-f="pericias.${p.id}" data-num data-re aria-label="Grau em ${esc(p.nome)}">${opcoes(GRAUS.map((g, i) => [i, g]), grau(h, p.id))}</select></td>
              <td><input id="ap-o-${p.id}" class="mini-num" type="number" data-f="perOutros.${p.id}" data-re value="${((h.perOutros || {})[p.id]) | 0}" aria-label="Outros bônus em ${esc(p.nome)}"></td>
              <td><b>+${bonusPer(h, p.id)}</b></td>
              <td><button class="btn-dado" data-act="rolar-attr" data-attr="p:${p.id}" ${p.so && !grau(h, p.id) ? 'disabled title="Só treinada"' : ''}>${dTxt(val(h, p.attr))}</button></td></tr>`).join('')}</tbody></table></div>
            <p class="dica">Treinado +5, Veterano +10, Expert +15, Mestre +20. * só treinada. + sofre penalidade de carga.</p></div>
        </div>
        <div class="col-dir">
          <div class="abas" role="tablist">${[['combate', 'Combate'], ['habilidades', 'Habilidades'], ['rituais', 'Rituais'], ['inventario', 'Inventário'], ['progressao', 'Progressão'], ['pessoal', 'Pessoal']].map(([k, n]) => `<button role="tab" aria-selected="${aba === k}" class="aba ${aba === k ? 'ativa' : ''}" data-act="aba" data-aba="${k}">${n}</button>`).join('')}</div>
          <div class="aba-corpo">${aba === 'progressao' ? (sep(h) ? painelExpo(h) : '') + HB.progressaoHTML(h, HB.Sistemas.de(h), d) : abaFicha(h, aba, d, c, o)}</div>
        </div>
      </div></section>`;
  }
  function lista(o, campo, rotulo, item, dica, extra) {
    const xs = o[campo] || [];
    return `${dica ? `<p class="dica">${dica}</p>` : ''}${extra || ''}<div class="itens">${xs.map((x, i) => `<div class="item">${item(x, i)}<button class="icone apagar-item" data-act="remover-item" data-campo="${campo}" data-i="${i}" aria-label="Remover">✕</button></div>`).join('') || '<p class="vazio">Nada aqui ainda.</p>'}</div>
      <button class="btn largo" data-act="sh-adicionar" data-campo="${campo}">${esc(rotulo)}</button>`;
  }
  const TIPOS_ATQ = [['corpo', 'Corpo a corpo (soma atributo)'], ['arremesso', 'Arremesso (soma Força)'], ['disparo', 'Disparo'], ['fogo', 'Fogo']];
  function abaFicha(h, aba, d, c, o) {
    if (aba === 'combate') {
      const atq = ataquesDe(h);
      return `<form class="rolar-livre" data-act-submit="rolar-livre"><label class="sr" for="livre-${esc(h.id)}">Rolar dados</label><input id="livre-${esc(h.id)}" name="expr" placeholder="Rolar dados: 2d6+3" autocomplete="off"><button class="btn">Rolar</button></form>
        <div class="comp-btns">${botaoLivro('armas', 'Adicionar arma do livro')}</div>
        ${lista(h, 'ataques', 'Novo ataque', (a, i) => `<div class="item-topo"><input id="aa-n-${i}" class="item-nome" data-f="ataques.${i}.nome" value="${esc(a.nome || '')}" placeholder="Faca, revólver…"><button class="btn pequeno primario" data-act="rolar-ataque" data-i="${i}">Atacar</button></div>${descLivro(acharPor(A.ARMAS, a.nome))}
          <div class="ataque-campos">
            <label class="campo"><span>Perícia</span><select id="aa-p-${i}" data-f="ataques.${i}.pericia" data-re>${opcoes(PER.filter(p => ['luta', 'pontaria', 'ocultismo', 'artes', 'medicina', 'profissao'].includes(p.id)).map(p => [p.id, p.nome]), a.pericia || 'luta')}</select></label>
            <label class="campo"><span>Atributo</span><select id="aa-a-${i}" data-f="ataques.${i}.attr" data-re>${opcoes(ATTRS.map(([x, n]) => [x, n]), a.attr || 'FOR')}</select></label>
            <label class="campo"><span>Tipo</span><select id="aa-t-${i}" data-f="ataques.${i}.tipo" data-re>${opcoes(TIPOS_ATQ, a.tipo || 'corpo')}</select></label>
            <label class="campo"><span>Dano</span><input id="aa-d-${i}" data-f="ataques.${i}.dano" value="${esc(a.dano || '1d6')}"></label>
            <label class="campo mini"><span>Crítico</span><input id="aa-c-${i}" data-f="ataques.${i}.crit" value="${esc(a.crit || 'x2')}" placeholder="19/x3"></label>
            <label class="campo mini"><span>+ Ataque</span><input id="aa-b-${i}" type="number" data-f="ataques.${i}.bonus" data-re value="${a.bonus | 0}"></label>
            <label class="campo mini"><span>+ Dano</span><input id="aa-db-${i}" type="number" data-f="ataques.${i}.danoBonus" data-re value="${a.danoBonus | 0}"></label></div>
          <div class="ataque-resumo"><span><small>Teste</small> ${atq[i].q}d20 + ${atq[i].b}</span><span><small>Dano</small> ${esc(atq[i].dano)}${atq[i].bd ? ' + ' + atq[i].bd : ''}</span><span><small>Crítico</small> ${atq[i].crit.margem}${atq[i].crit.margem < 20 ? '–20' : ''} / x${atq[i].crit.mult}</span></div>
          ${blocoExtras(a, i)}
          <input id="aa-o-${i}" data-f="ataques.${i}.obs" value="${esc(a.obs || '')}" placeholder="Alcance, munição, efeito…">`)}
        <p class="dica">Ataque: atributo em d20 (fica o maior) + perícia; acerta com resultado ≥ Defesa. No crítico (dado natural dentro da margem), os dados de dano são multiplicados. Ataque Especial e outros bônus vão em “+ Ataque”/“+ Dano”.</p>`;
    }
    if (aba === 'habilidades') {
      const extra = `<div class="comp-btns">${botaoLivro('poderes', 'Poderes da classe')}${botaoLivro('trilha', 'Trilha e classe')}${botaoLivro('paranormais', 'Poderes paranormais')}${botaoLivro('narrativas', 'Habilidades narrativas')}${botaoLivro('origens', 'Poder de origem')}</div>`;
      return lista(h, 'habilidades', 'Nova habilidade', (x, i) => `<div class="item-topo"><input id="ah-n-${i}" class="item-nome" data-f="habilidades.${i}.nome" value="${esc(x.nome || '')}" placeholder="Poder, habilidade…">
        <label class="campo mini"><span>PE</span><input id="ah-c-${i}" type="number" data-f="habilidades.${i}.custo" value="${x.custo | 0}"></label>${x.custo ? `<button class="btn pequeno" data-act="acr-usar" data-campo="habilidades" data-i="${i}">Usar</button>` : ''}</div><textarea id="ah-d-${i}" rows="2" data-f="habilidades.${i}.desc">${esc(x.desc || '')}</textarea>`,
        'Toque num botão para pegar do livro: aparece só o que a sua classe e trilha podem ter, com os requisitos.', extra);
    }
    if (aba === 'rituais') {
      return lista(h, 'rituais', 'Novo ritual', (x, i) => `<div class="item-topo"><input id="ar-n-${i}" class="item-nome" data-f="rituais.${i}.nome" value="${esc(x.nome || '')}" placeholder="Ritual">
        <label class="campo mini"><span>PE</span><input id="ar-c-${i}" type="number" data-f="rituais.${i}.custo" value="${x.custo | 0}"></label><button class="btn pequeno primario" data-act="acr-conjurar" data-i="${i}">Conjurar</button></div>
        <small class="item-sub">${esc([x.el, x.circulo ? x.circulo + 'º círculo' : '', x.ficha].filter(Boolean).join(' · '))}</small>${descLivro(acharPor(A.RITUAIS, x.nome))}<textarea id="ar-d-${i}" rows="3" data-f="rituais.${i}.desc">${esc(x.desc || '')}</textarea>`,
        `DT para resistir: <b>${d.dtRitual}</b> (10 + limite de PE + Presença) · círculo liberado: <b>${d.circ}º</b> · custo 1º 1 PE, 2º 3, 3º 6, 4º 10. Rituais de Medo também tiram SAN igual ao custo.`,
        `<div class="comp-btns">${botaoLivro('rituais', 'Adicionar ritual do livro')}</div>`);
    }
    if (aba === 'inventario') {
      const esp = (h.inventario || []).reduce((s, x) => s + (+x.esp || 0) * (x.qtd == null ? 1 : +x.qtd || 0), 0), cap = val(h, 'FOR') ? 5 * val(h, 'FOR') : 2;
      return `<div class="acr-carga"><label class="campo mini"><span>Defesa da proteção</span><input id="a-protdef" type="number" data-f="protDef" data-re value="${h.protDef | 0}"></label><span>Carga <b>${esp}</b> / ${cap} espaços</span>${d.mund ? '' : h.prog === 'OP' ? `<label class="campo mini"><span>Prestígio (PP)</span><input id="a-pp" type="number" data-f="pp" data-re value="${h.pp | 0}"></label><span>Patente: <b>${patenteDe(h)}</b> · crédito ${patOP(h)[3]} · itens por missão: ${patOP(h)[2].map((q, i) => ['I', 'II', 'III', 'IV'][i] + ' <b>' + q + '</b>').join(' · ')}</span>` : `<span>Patente: <b>${patente(h.nex | 0)}</b></span>`}</div>
        ${lista(h, 'inventario', 'Novo item', (x, i) => `<div class="item-topo"><input id="ai-n-${i}" class="item-nome" data-f="inventario.${i}.nome" value="${esc(x.nome || '')}" placeholder="Item">
          <label class="campo mini"><span>Cat.</span><input id="ai-c-${i}" data-f="inventario.${i}.cat" value="${esc(x.cat == null ? '' : x.cat)}"></label><label class="campo mini"><span>Esp.</span><input id="ai-e-${i}" type="number" step="0.5" data-f="inventario.${i}.esp" data-re value="${x.esp == null ? 1 : x.esp}"></label><label class="campo mini"><span>Qtd</span><input id="ai-q-${i}" type="number" data-f="inventario.${i}.qtd" data-re value="${x.qtd == null ? 1 : x.qtd}"></label></div>
          ${descLivro(acharPor(A.ARMAS, x.nome))}${(q => (q && (q.a.extras || []).length ? `<p class="item-desc"><b>Na arma:</b> ${esc(q.a.extras.map(e => e.nome).join(', '))}.</p>` : ''))(acharPor((h.ataques || []).map(a => ({ n: a.nome, a })), x.nome))}<textarea id="ai-d-${i}" rows="2" data-f="inventario.${i}.desc" placeholder="Efeito, maldições, modificações…">${esc(x.desc || '')}</textarea>`, 'Carga: 5 espaços por ponto de Força (2 com Força 0).', `<div class="comp-btns">${botaoLivro('itens', 'Equipamento, proteções e itens amaldiçoados')}${botaoLivro('armas', 'Armas')}${botaoLivro('mods', 'Modificações e maldições')}</div>`)}`;
    }
    return [['aparencia', 'Aparência', 3], ['personalidade', 'Personalidade', 3], ['historia', 'História', 5], ['objetivo', 'Objetivo', 2], ['notas', 'Anotações', 3]]
      .map(([k, n, r]) => `<label class="campo"><span>${n}</span><textarea id="ap-${k}" rows="${r}" data-f="pessoal.${k}">${esc((h.pessoal || {})[k] || '')}</textarea></label>`).join('');
  }

  // ---------- "Adicionar do livro" ----------
  const textoArma = a => `${a.dano}${a.dano === '?' ? '' : ''} · crítico ${a.crit} · ${a.alc} · ${a.tipo} · cat. ${a.cat} · ${a.esp} esp. ${a.t}`;
  const porReq = req => (req ? 'Requisito: ' + req + '. ' : '');
  // Texto em regra completo do ritual (vai para a ficha) e a descrição do livro pelo nome (não é gravada na ficha).
  const regraRit = r => r.t + (r.dis ? '\nDiscente: ' + r.dis : '') + (r.ver ? '\nVerdadeiro: ' + r.ver : '');
  const semAc = t => String(t || '').trim().toLowerCase();
  const acharPor = (xs, nome) => { const k = semAc(nome); return k && xs.find(x => semAc(x.n) === k); };
  const descLivro = x => (x && x.d ? `<p class="item-desc">${esc(x.d)}</p>` : '');
  const corpoRit = r => `<p>${esc(r.d)}</p><p><b>Efeito.</b> ${esc(r.t)}</p>${r.dis ? `<p><b>Discente.</b> ${esc(r.dis)}</p>` : ''}${r.ver ? `<p><b>Verdadeiro.</b> ${esc(r.ver)}</p>` : ''}`;
  const corpoArma = a => `<p>${esc(a.d)}</p>${a.t ? `<p><b>Na regra.</b> ${esc(a.t)}</p>` : ''}<p><b>Números.</b> Dano ${esc(a.dano)}, crítico ${esc(a.crit)}, alcance ${esc(a.alc)}, ${esc(a.tipo)}, categoria ${esc(a.cat)}, ${esc(a.esp)} esp.</p>`;
  // Cartões de ritual com seta de descrição, para escolher ao criar o personagem.
  const cartasRit = (rs, campo, sel, max) => `<div class="cri-cartoes cri-origens cri-rituais">${rs.map(r => { const on = sel.includes(r.n), off = !on && sel.length >= max;
    return `<div class="cri-origem ${on ? 'on' : ''}"><button type="button" class="cri-cartao ${on ? 'on' : ''}" aria-pressed="${on}" data-act="cri-toggle" data-f="${campo}" data-v="${esc(r.n)}" data-max="${max}" ${off ? 'disabled' : ''}><b>${esc(r.n)}</b><small>${esc(r.el.join('/'))} · ${esc(fonteDe(r))}</small><span>${esc(r.d)}</span></button>
      <details><summary>O que o ritual faz</summary><p><small>${esc(r.ficha)}</small></p>${corpoRit(r).replace(/^<p>.*?<\/p>/, '')}</details></div>`; }).join('')}</div>`;
  function itensDe(dest, h) {
    const c = cls(h) || {}, tr = (c.trilhas || []).find(t => t.n === h.trilha);
    const hab = (n, t, s, f) => ({ n, s, t, f, add: x => (x.habilidades = (x.habilidades || []).concat({ nome: n, custo: (t.match(/(\d+) PE/) || [])[1] | 0, desc: t })) });
    const rq = p => emNivel(h, p.req), semTr = p => !(sep(h) && p.n === 'Transcender');
    if (dest === 'poderes') return (c.poderes || []).filter(semTr).map(p => hab(p.n, porReq(rq(p)) + p.t, (c.nome || '') + ' · poder' + (p.req ? ' · ' + rq(p) : ''), p.f)).concat(c.porNivel && !c.semAttr ? [] : A.PODERES_GERAIS.map(p => hab(p.n, porReq(rq(p)) + p.t, 'Poder geral' + (p.req ? ' · ' + rq(p) : ''), p.f)));
    if (dest === 'trilha') return (c.habs || []).map(x => hab(x[0], x[1], (c.nome || '') + ' · habilidade de classe')).concat((c.transfig || []).map(x => hab('Transfiguração: ' + x[0], x[1], 'Demi-Besta · membro')))
      .concat((tr ? [tr] : c.trilhas || []).flatMap(t => t.habs.map(x => hab(x.n, x.t, t.n + ' · ' + (c.porNivel ? rotNivel(c, x.nex) : degrau(h, x.nex)), t.f)))).concat(c.viraAgente ? [hab('Virar agente', c.viraAgente, c.nome)] : []);
    if (dest === 'paranormais') return A.PODERES.map(p => hab(p.n, porReq(p.req) + p.t + (p.afin ? ' Afinidade: ' + p.afin : ''), p.el + (p.autor ? ' · por ' + p.autor : ''), p.f));
    if (dest === 'narrativas') return A.NARRATIVAS.map(x => hab(x.n, x.t, 'Habilidade narrativa' + (x.autor ? ' · por ' + x.autor : ''), x.f));
    if (dest === 'origens') return A.ORIGENS.map(x => hab(x.poder, x.t, 'Origem ' + x.n + ' · perícias: ' + x.pericias, x.f));
    if (dest === 'rituais') { const d = derivados(h);
      return A.RITUAIS.map(r => ({ n: r.n, f: r.f, rit: r, html: corpoRit(r), s: r.el.join('/') + ' · ' + r.c + 'º círculo' + (r.c > d.circ ? ' (ainda não liberado)' : '') + ' · ' + r.ficha, t: r.d + ' ' + r.t + (r.dis ? ' Discente: ' + r.dis : '') + (r.ver ? ' Verdadeiro: ' + r.ver : ''),
        add: x => (x.rituais = (x.rituais || []).concat({ nome: r.n, el: r.el.join('/'), circulo: r.c, custo: A.CUSTO_CIRCULO[r.c], ficha: r.ficha, desc: regraRit(r) }), ganhoRitual(x, r.c)) })); }
    const inv = (n, s, t, cat, esp, f) => ({ n, s, t, f, add: x => (x.inventario = (x.inventario || []).concat({ nome: n, qtd: 1, cat, esp: esp == null ? 1 : esp, desc: t })) });
    if (dest === 'armas') return A.ARMAS.map(a => ({ n: a.n, f: a.f, s: a.g, html: corpoArma(a), t: a.d + ' ' + textoArma(a), add: x => {
      const fogo = /fogo/.test(a.g), disp = /disparo/.test(a.g), arr = /arremesso/.test(a.g), agil = /Ágil/.test(a.t);
      x.ataques = (x.ataques || []).concat({ nome: a.n, pericia: fogo || disp || arr ? 'pontaria' : 'luta', attr: fogo || disp || agil || arr ? 'AGI' : 'FOR', tipo: fogo ? 'fogo' : disp ? 'disparo' : arr ? 'arremesso' : 'corpo', dano: a.dano === '?' ? '1d4' : a.dano.replace(/\/.*$/, ''), crit: a.crit, bonus: 0, danoBonus: 0, tipoDano: a.tipo, obs: a.alc !== '—' ? 'Alcance ' + a.alc : '' });
      x.inventario = (x.inventario || []).concat({ nome: a.n, qtd: 1, cat: a.cat, esp: a.esp, desc: textoArma(a) }); } }));
    if (dest === 'itens') return A.PROTECOES.map(p => inv(p.n, 'Proteção ' + p.tipo + ' · Defesa +' + p.def + (p.local ? ' (' + p.local + ')' : ''), p.t || ('Defesa +' + p.def + (p.local ? ' local: ' + p.local : '')), p.cat, p.esp, p.f))
      .concat(A.EQUIP.map(e => inv(e.n, e.tipo + ' · cat. ' + e.cat + ' · ' + e.esp + ' esp.', e.t, e.cat, e.esp, e.f)))
      .concat(A.ESPECIAIS.map(e => inv(e.n, 'Item amaldiçoado especial · ' + e.el + (e.cat ? ' · cat. ' + e.cat : '') + (e.unico ? ' · único' : ''), e.t, e.cat, 1, e.f)));
    if (dest === 'mods') return A.MODS_ARMA.map(m => inv('Modificação: ' + m.n, 'Arma · ' + m.para, m.t, '+I', 0, m.f)).concat(A.MODS_PROTECAO.map(m => inv('Modificação: ' + m.n, 'Proteção', m.t, '+I', 0, m.f)))
      .concat(A.MODS_EXPLOSIVO.map(m => inv('Modificação: ' + m.n, 'Explosivo', m.t, '+I', 0))).concat(A.MALDICOES.map(m => inv('Maldição: ' + m.n, 'Maldição de ' + m.para + ' · ' + m.el, m.t, '+II', 0, m.f)));
    return [];
  }
  const TIT = { extras: 'Modificações e maldições', poderes: 'Poderes da classe', trilha: 'Habilidades de classe e trilha', paranormais: 'Poderes paranormais', narrativas: 'Habilidades narrativas', origens: 'Poderes de origem', rituais: 'Rituais', armas: 'Armas', itens: 'Equipamento e itens', mods: 'Modificações e maldições' };
  // Filtro de rituais (círculo e elemento), igual no compêndio, no seletor da ficha, ao subir e ao criar.
  // attrs(campo, valor) devolve os data-* do botão em cada tela.
  const chipsRit = (campo, atual, attrs, max) => `<div class="filtros filtro-rit" role="group" aria-label="${campo === 'c' ? 'Filtrar por círculo' : 'Filtrar por elemento'}">${(campo === 'c' ? [['', 'Todos os círculos']].concat([1, 2, 3, 4].filter(n => n <= (max || 4)).map(n => [String(n), n + 'º círculo'])) : [['', 'Todos os elementos']].concat(['Conhecimento', 'Energia', 'Morte', 'Sangue', 'Medo'].map(e => [e, e])))
    .map(([v, n]) => `<button type="button" class="chip ${String(atual || '') === v ? 'on' : ''}" aria-pressed="${String(atual || '') === v}" ${attrs(campo, v)}>${n}</button>`).join('')}</div>`;
  const passaRit = (r, c, el) => (!c || r.c === +c) && (!el || r.el.includes(el));
  function seletor(dest, h, pronto, op = {}) {
    let grupo = '';
    const itens = op.itens || itensDe(dest, h), fontes = Object.keys(A.FONTES).filter(k => itens.some(e => e.f === k)); let fonte = '';
    const fr = { c: '', el: '' }, chR = k => chipsRit(k, fr[k], (c, v) => `data-fr="${c}" data-v="${v}"`);
    const listar = f => itens.map((e, i) => ({ e, i })).filter(({ e }) => (!fonte || (e.f || 'Acr') === fonte) && (!e.rit || passaRit(e.rit, fr.c, fr.el)) && (!grupo || e.gr === grupo)).filter(({ e }) => !f || (e.n + ' ' + e.s + ' ' + e.t).toLowerCase().includes(f))
      .map(({ e, i }) => `<div class="comp-item"><div><b>${esc(e.n)}</b><small>${esc(comFonte(e.s, e))}</small>${e.html || `<p>${esc(e.t.length > 260 ? e.t.slice(0, 260) + '…' : e.t)}</p>`}</div><button type="button" class="btn pequeno primario" data-comp="${i}">Adicionar</button></div>`).join('') || '<p class="vazio">Nada encontrado.</p>';
    const j = UI.janela(op.titulo || 'Adicionar do livro: ' + TIT[dest], `<label class="campo"><span>Buscar</span><input id="comp-busca" placeholder="nome, efeito, palavra…" maxlength="60"></label>${fontes.length > 1 ? `<div class="filtros">${[['', 'Todos os livros']].concat(fontes.map(k => [k, A.FONTES[k]])).map(([k, n]) => `<button type="button" class="chip ${k ? '' : 'on'}" data-fonte="${k}">${esc(n)}</button>`).join('')}</div>` : ''}${dest === 'rituais' ? chR('c') + chR('el') : ''}${op.grupos ? `<div class="filtros filtro-rit" role="group" aria-label="Filtrar por tipo">${[['', 'Tudo']].concat(op.grupos.map(g => [g, g])).map(([k, n]) => `<button type="button" class="chip ${k ? '' : 'on'}" data-gr="${esc(k)}">${esc(n)}</button>`).join('')}</div>` : ''}<div class="comp-lista" id="comp-lista">${listar('')}</div>`, [{ rotulo: 'Fechar', acao: f => f() }]);
    j.classList.add('larga');
    const inp = j.querySelector('#comp-busca');
    inp.addEventListener('input', () => { j.querySelector('#comp-lista').innerHTML = listar(inp.value.trim().toLowerCase()); });
    j.addEventListener('click', ev => { const q = ev.target.closest('[data-fr]'); if (!q) return; ev.stopPropagation(); fr[q.dataset.fr] = q.dataset.v;
      q.parentNode.querySelectorAll('.chip').forEach(x => { x.classList.toggle('on', x === q); x.setAttribute('aria-pressed', x === q); }); j.querySelector('#comp-lista').innerHTML = listar(inp.value.trim().toLowerCase()); });
    j.addEventListener('click', ev => { const q = ev.target.closest('[data-gr]'); if (!q) return; ev.stopPropagation(); grupo = q.dataset.gr;
      j.querySelectorAll('[data-gr]').forEach(x => x.classList.toggle('on', x === q)); j.querySelector('#comp-lista').innerHTML = listar(inp.value.trim().toLowerCase()); });
    j.addEventListener('click', ev => { const q = ev.target.closest('[data-fonte]'); if (!q) return; ev.stopPropagation(); fonte = q.dataset.fonte;
      j.querySelectorAll('[data-fonte]').forEach(x => x.classList.toggle('on', x === q)); j.querySelector('#comp-lista').innerHTML = listar(inp.value.trim().toLowerCase()); });
    j.addEventListener('click', ev => { const b = ev.target.closest('[data-comp]'); if (!b) return; ev.stopPropagation(); pronto(itens[+b.dataset.comp]); b.textContent = 'Adicionado ✓'; b.disabled = true; });
  }

  // ---------- Ações próprias ----------
  let fonteComp = '';
  const ritComp = { c: '', el: '' };
  HB.ACR.acoes = ({ render, docDe }) => ({
    'acr-fonte'(el) { fonteComp = el.dataset.v || ''; render(); },
    'acr-rit'(el) { ritComp[el.dataset.k === 'c' ? 'c' : 'el'] = el.dataset.v || ''; render(); },
    'acr-livro'(el) {
      const x = docDe(el); if (!x || el.closest('.leitura')) return;
      seletor(el.dataset.dest, x.o, e => { const extra = e.add(x.o); S.salvar(x.col, x.o, 200); render(); UI.aviso(e.n + ' adicionado.' + (typeof extra === 'string' ? extra : ''), 'info'); });
    },
    'acr-extra'(el) {
      const x = docDe(el); if (!x || el.closest('.leitura')) return; const i = +el.dataset.i, a = (x.o.ataques || [])[i]; if (!a) return;
      const itens = EXTRAS.filter(e => serveNaArma(e, a) && !(a.extras || []).some(y => y.nome === e.n)).map(e => ({ n: e.n, f: e.f, t: e.t, gr: e.mald ? (e.el === 'Varia' ? 'Qualquer elemento' : e.el) : 'Modificações', s: e.mald ? 'Maldição · ' + (e.el === 'Varia' ? 'elemento à escolha' : e.el) : 'Modificação · ' + e.para }));
      seletor('extras', x.o, e => {
        const y = docDe(el) || x, b = (y.o.ataques || [])[i]; if (!b) return; const antes = (b.extras || []).slice();
        b.extras = antes.concat({ nome: e.n }); ajustarInventario(y.o, b, antes); S.salvar(y.col, y.o, 200); render(); const c = conflito(b.extras);
        UI.aviso(`${e.n} colocada em ${b.nome || 'ataque'}.` + (c ? ` Atenção: ${c[0]} e ${c[1]} não combinam.` : ''), 'info');
      }, { itens, titulo: 'Modificar: ' + (a.nome || 'ataque'), grupos: ['Modificações', 'Conhecimento', 'Energia', 'Morte', 'Sangue', 'Medo', 'Qualquer elemento'].filter(g => itens.some(e => e.gr === g)) });
    },
    'acr-extra-tirar'(el) {
      const x = docDe(el); if (!x || el.closest('.leitura')) return; const a = (x.o.ataques || [])[+el.dataset.i]; if (!a || !a.extras) return;
      const antes = a.extras.slice(); a.extras = antes.filter((y, j) => j !== +el.dataset.j); ajustarInventario(x.o, a, antes); S.salvar(x.col, x.o, 200); render();
    },
    'acr-expor'(el) { const x = docDe(el); if (!x || el.closest('.leitura')) return; const m = expor(x.o, +el.dataset.q); S.salvar(x.col, x.o, 200); render(); UI.aviso(m, 'info'); },
    'acr-san'(el) { const x = docDe(el); if (!x) return; const d = derivados(x.o); x.o.san = Math.max(0, Math.min(d.sanMax, sanAtual(x.o, d) + +el.dataset.d)); S.salvar(x.col, x.o, 200); render(); },
    'acr-usar'(el) {
      const x = docDe(el); if (!x) return; const it = (x.o[el.dataset.campo] || [])[+el.dataset.i], d = derivados(x.o), pe = peAtual(x.o, d), c = it.custo | 0;
      if (c > d.limite) UI.aviso(`Atenção: ${c} PE passa do seu limite por turno (${d.limite}).`, 'info');
      if (c > pe) return UI.aviso(`PE insuficiente: custa ${c} e restam ${pe}.`, 'info');
      x.o.mana = pe - c; S.salvar(x.col, x.o, 200); render(); UI.aviso(`${it.nome || 'Habilidade'}: −${c} PE.`, 'info');
    },
    'acr-conjurar'(el) {
      const x = docDe(el); if (!x) return; const h = x.o, r = (h.rituais || [])[+el.dataset.i]; if (!r) return;
      const d = derivados(h), pe = peAtual(h, d), c = r.custo | 0;
      if (c > pe) return UI.aviso(`PE insuficiente: ${r.nome} custa ${c} e restam ${pe}.`, 'info');
      if (c > d.limite) UI.aviso(`Atenção: ${c} PE passa do limite por turno (${d.limite}).`, 'info');
      h.mana = pe - c; let nota = `DT para resistir ${d.dtRitual}`;
      if (/Medo/.test(r.el || '')) { h.san = Math.max(0, sanAtual(h, d) - c); nota += h.prog === 'OP' ? ` · Medo: −${c} SAN e −1 SAN permanente` : ` · Medo: −${c} SAN; faça Ocultismo DT ${20 + c}`; }
      else nota += ` · Custo do Paranormal: Ocultismo DT ${20 + c} ou −${c} SAN (por 5 ou mais, −1 permanente)`;
      S.salvar(x.col, h, 200); render(); UI.aviso(`${r.nome} conjurado: −${c} PE. ${nota}.`, 'info');
    },
  });

  // ---------- Criação guiada (usa os ajudantes do criador) ----------
  function passosCriacao(sis, X) {
    const { cartoes, chips, passo: p2, ok, falta, linha, passoIdentidade } = X;
    const cri = h => (h._cri = h._cri || { fixas: [], livres: [], extra: [] });
    const fixasDe = h => { const c = cls(h); return c ? c.fixas || [] : []; };
    const doOrig = h => perDaOrigem(origem(h));
    const livresMax = h => { const c = cls(h); return c ? Math.max(0, c.nPer + val(h, 'INT')) : 0; };
    return [passoIdentidade(sis),
      { titulo: 'Classe', html: h => cartoes(A.CLASSES.map(c => ({ id: c.id, nome: c.nome, sub: `PV ${c.pv[0]}+VIG · PE ${c.pe[0]}+PRE · SAN ${c.san[0]} · ${c.livro ? 'Livro de Regras' : fonteDe(c)}`, desc: 'Perícias: ' + c.pericias + '. ' + c.profs + '.' })), 'classe', h.classe || '')
          + ((A.classe(h.classe) || {}).livro ? `<h3>Como o personagem evolui</h3>${cartoes([{ id: 'OP', nome: 'Livro de Regras', sub: 'Recomendado', desc: 'Progressão oficial: um poder em NEX 15, 30, 45, 60, 75 e 90%.' }, { id: 'Acr', nome: 'Achromatopsia', sub: 'Suplemento de fãs', desc: 'Mais poderes por NEX, habilidades novas e o grau Mestre.' }], 'prog', h.prog || 'Acr')}` : '')
          + (cls(h) ? `<h3>Nível e NEX</h3>${cartoes([{ id: '', nome: 'Só NEX', sub: 'Padrão do livro', desc: 'O NEX é tudo: experiência e exposição ao paranormal.' }, { id: 'sep', nome: 'Nível e NEX separados', sub: 'Opcional · Sobrevivendo ao Horror', desc: 'O nível dá PV, PE, SAN, poderes e trilha. O NEX começa em 0% e só sobe com o contato com o Outro Lado, trazendo alterações.' }], 'modoNex', h.modoNex || '')}` : '')
          + (cls(h) ? `<div class="cri-desc"><b>${esc(cls(h).nome)} no começo</b>${(cls(h).habs || []).slice(0, 2).map(x => `<p><b>${esc(x[0])}.</b> ${esc(x[1])}</p>`).join('')}</div>` : ''),
        valido: h => (cls(h) ? ok(cls(h).nome + ' escolhido.') : falta('Escolha uma classe.')) },
      { titulo: 'Origem', html: h => { const o = origem(h), f = (h._busca || '').toLowerCase();
          return `<label class="campo"><span>Filtrar origens</span><input id="cri-busca-origem" data-w="_busca" data-re value="${esc(h._busca || '')}" placeholder="policial, ocultismo, Sobrevivendo ao Horror…" maxlength="40"></label>
            <p class="dica">Toque na origem para escolher. A seta embaixo mostra a descrição e o que a habilidade faz.</p>
            <div class="cri-cartoes cri-origens">${A.ORIGENS.filter(x => !f || (x.n + ' ' + x.pericias + ' ' + x.desc + ' ' + x.poder + ' ' + x.t + ' ' + fonteDe(x)).toLowerCase().includes(f)).map(x => { const on = o === x;
              return `<div class="cri-origem ${on ? 'on' : ''}"><button type="button" class="cri-cartao ${on ? 'on' : ''}" aria-pressed="${on}" data-act="cri-set" data-f="origem" data-v="${esc(x.n)}"><b>${esc(x.n)}</b><small>${esc(comFonte(x.pericias, x))}</small><span>${esc(x.poder)}</span></button>
                <details ${on ? 'open' : ''}><summary>Descrição e habilidade</summary><p>${esc(x.desc)}</p><p><b>${esc(x.poder)}.</b> ${esc(x.t)}</p></details></div>`; }).join('')}</div>`; },
        valido: h => (origem(h) ? ok(h.origem + ' escolhida.') : falta('Escolha uma origem.')) },
      { titulo: 'Atributos', html: h => { const d = derivados(h), man = h.modoCalc === 'manual';
          return `${man ? '<p class="dica">Manual: de 0 a 5.</p>' : `<p class="pontos-grande ${d.gastoAttr > d.ptsAttr ? 'ruim' : d.gastoAttr === d.ptsAttr ? 'ok' : ''}">${d.gastoAttr} / ${d.ptsAttr} pontos · todos começam em 1 · baixar um para 0 dá +1 ponto · máximo 3</p>`}
            <div class="cri-attrs">${ATTRS.map(([a, n]) => `<div class="cri-attr"><b>${n}</b>${p2('attrs.' + a, val(h, a), n, 0, man ? 5 : 3)}${linha(a === 'VIG' ? 'Soma em PV' : a === 'PRE' ? 'Soma em PE' : a === 'INT' ? 'Perícias extras' : a === 'AGI' ? 'Defesa' : 'Dano corpo a corpo', a === 'AGI' ? 10 + val(h, a) : '+' + val(h, a))}</div>`).join('')}</div>
            <p class="dica">Agilidade: Defesa, Pontaria, Reflexos. Força: Luta, Atletismo e dano. Intelecto: perícias de conhecimento e quantas perícias você treina. Presença: PE, Vontade e rituais. Vigor: PV e Fortitude.</p>`; },
        valido: h => { if (h.modoCalc === 'manual') return ok('Atributos definidos.'); const d = derivados(h); return d.gastoAttr > d.ptsAttr ? falta('Pontos demais.') : d.gastoAttr < d.ptsAttr ? falta('Distribua mais ' + (d.ptsAttr - d.gastoAttr) + ' ponto(s).') : ATTRS.filter(([a]) => val(h, a) === 0).length > 1 ? falta('Só um atributo pode ficar em 0.') : ok('Atributos prontos.'); } },
      { titulo: 'Perícias', html: h => { const c = cls(h), k = cri(h), orig = doOrig(h), fx = fixasDe(h), max = livresMax(h);
          const bloq = orig.concat(k.fixas || []);
          return `<p class="dica">Da origem (automáticas): <b>${esc(orig.map(id => perDe(id).nome).join(', ') || origem(h) && origem(h).pericias || '—')}</b>${origem(h) && orig.length < 2 ? ' · escolha a(s) que faltar nas livres' : ''}.</p>
            ${fx.map((g, gi) => `<h3>Da classe: escolha uma</h3>${chips(g.map(id => ({ id, nome: perDe(id).nome })), '_cri.fixas', k.fixas || [], 0, [])}`).join('')}
            <h3>Livres <small>${(k.livres || []).length} / ${max}</small></h3>${chips(PER.map(p => ({ id: p.id, nome: p.nome + ' (' + p.attr + ')' })), '_cri.livres', k.livres || [], max, bloq)}
            <p class="dica">${esc(c ? c.pericias : '')}. Se a origem e a classe derem a mesma perícia, escolha outra livre.</p>`; },
        valido: h => { const c = cls(h), k = cri(h), fx = fixasDe(h);
          const okFixas = fx.every(g => (k.fixas || []).filter(id => g.includes(id)).length === 1);
          if (!okFixas) return falta('Escolha uma perícia de cada grupo da classe.');
          return (k.livres || []).length < livresMax(h) ? ok('Faltam ' + (livresMax(h) - (k.livres || []).length) + ' livres (dá para escolher depois).') : ok('Perícias prontas.'); } },
      { titulo: 'Começo da classe', html: h => { const c = cls(h) || {}, k = cri(h);
          let x = `<div class="cri-desc"><b>${c.porNivel ? rotNivel(c, 1) : sep(h) ? 'Nível 1' : 'NEX 5%'}</b><p>${esc((c.tabela || {})[c.porNivel ? 1 : 5] || '')}</p>${(c.habs || []).filter(([n]) => /Ataque Especial|Eclético|Perito|Escolhido|Arsenal Maldito|Preciso|Transfiguração|Empenho|Crescendo/.test(n)).map(([n, t]) => `<p><b>${esc(n)}.</b> ${esc(t)}</p>`).join('')}</div>`;
          if (c.id === 'ocultista') x += `<h3>3 rituais de 1º círculo <small>${(k.rituais || []).length}/3</small></h3>${chipsRit('el', k.fel, (c, v) => `data-act="cri-set" data-f="_cri.fel" data-v="${v}"`)}${cartasRit(A.RITUAIS.filter(r => r.c === 1 && (passaRit(r, '', k.fel) || (k.rituais || []).includes(r.n))), '_cri.rituais', k.rituais || [], 3)}`;
          if (c.id === 'especialista') x += `<h3>Perito: 2 perícias treinadas <small>${(k.perito || []).length}/2</small></h3>${chips(PER.filter(p => !['luta', 'pontaria'].includes(p.id)).map(p => ({ id: p.id, nome: p.nome })), '_cri.perito', k.perito || [], 2)}`;
          if (c.id === 'portador') x += `<h3>Preciso para o Trabalho: uma perícia</h3>${chips(PER.map(p => ({ id: p.id, nome: p.nome })), '_cri.preciso', k.preciso || [], 1)}`;
          if (c.id === 'demibesta') x += `<h3>Transfiguração de Membros</h3>${cartoes(c.transfig.map(([n, t]) => ({ id: n, nome: n, desc: t })), '_cri.transfig', k.transfig || '')}`;
          if (c.id === 'mundano') x += `<h3>Poder mundano (nível 1)</h3>${cartoes(c.poderes.map(p => ({ id: p.n, nome: p.n, desc: p.t })), '_cri.poder', k.poder || '')}`;
          return x; },
        valido: h => { const c = cls(h) || {}, k = cri(h);
          if (c.id === 'ocultista' && (k.rituais || []).length !== 3) return falta('Escolha 3 rituais.');
          if (c.id === 'demibesta' && !k.transfig) return falta('Escolha o membro transfigurado.');
          return ok('Pronto.'); } },
      { titulo: 'Resumo', html: h => { const d = derivados(h), k = cri(h), pers = [...new Set(doOrig(h).concat(k.fixas || [], k.livres || []))];
          return `<div class="cri-resumo">${linha('Classe · origem', esc(nomeClasse(h)))}${linha('PV', d.pvMax)}${linha('PE', d.manaMax)}${linha('SAN', d.sanMax)}${linha('Defesa', d.defesa)}${linha('Limite de PE', d.limite)}
            ${ATTRS.map(([a, n]) => linha(n, val(h, a))).join('')}${linha('Perícias treinadas', esc(pers.map(id => perDe(id).nome).join(', ') || '—'))}${linha('Poder de origem', esc(origem(h) ? origem(h).poder : '—'))}</div>
            <p class="dica">Armas, itens, poderes e rituais você adiciona na ficha com os botões “do livro”.</p>`; },
        valido: () => ok('Tudo certo. Crie a ficha.') },
    ];
  }
  function finalizar(h) {
    const k = h._cri || {}, c = cls(h) || {}, o = origem(h);
    h.pericias = h.pericias || {};
    [...new Set(perDaOrigem(o).concat(k.fixas || [], k.livres || []))].forEach(id => { h.pericias[id] = Math.max(1, h.pericias[id] | 0); });
    const add = (nome, desc, custo) => { h.habilidades = (h.habilidades || []).concat({ nome, custo: custo | 0, desc }); };
    if (o) add(o.poder + ' (origem)', o.t);
    (c.habs || []).filter(([n]) => /Ataque Especial|Eclético|Perito|Arsenal Maldito|Preciso|Empenho|Crescendo/.test(n)).forEach(([n, t]) => add(n, t));
    if (k.perito && k.perito.length) add('Perito: ' + k.perito.map(id => perDe(id).nome).join(' e '), '2 PE para +1d6 nessas perícias.');
    if (k.preciso && k.preciso.length) add('Preciso para o Trabalho: ' + perDe(k.preciso[0]).nome, 'Teste de Precisão nessa perícia.');
    if (k.transfig) { const t = (c.transfig || []).find(x => x[0] === k.transfig); add('Transfiguração de Membros: ' + k.transfig, '2 PE para ativar/desativar (−5 em Diplomacia). ' + (t ? t[1] : ''), 2); }
    if (k.poder) { const p = (c.poderes || []).find(x => x.n === k.poder); if (p) add(p.n, p.t); }
    (k.rituais || []).forEach(n => { const r = A.RITUAIS.find(x => x.n === n); if (r) h.rituais = (h.rituais || []).concat({ nome: r.n, el: r.el.join('/'), circulo: 1, custo: 1, ficha: r.ficha, desc: regraRit(r) }); });
    if (h.origem === 'Afetado' && !h.afinidade) h.afinidade = '';
    if (sep(h)) h.expo = (h.rituais || []).reduce((s, x) => s + (x.circulo | 0), 0); // rituais iniciais também expõem
    delete h._busca; h.pv = null; h.mana = null; h.san = null;
  }

  // ---------- Subir de NEX / nível ----------
  // Sobrevivente: cinco estágios, ou entrar na Ordem (treinamento especial).
  const TREINO = { combatente: [8, 0, 0], especialista: [4, 1, 4], ocultista: [0, 2, 8] };
  function planoSobrevivente(h, t, X, c, d) {
    const { cartoes, chips, ok, falta, linha } = X, n = d.n + 1, fim = n > 5, vira = A.classe(t.vira), tr = c.trilhas.find(x => x.n === (h.trilha || t.trilha)), hb = !fim && tr && tr.habs.find(x => x.nex === n);
    const leigo = PER.filter(p => !grau(h, p.id)), quer = vira || fim;
    return { titulo: fim ? 'Entrar na Ordem' : 'Subir para o ' + n + 'º estágio', itens: [
      fim ? '<p class="regra">O 5º estágio é o último. Para continuar, faça o treinamento especial.</p>' : `<div class="cri-resumo">${linha('Ganhos', esc(c.tabela[n]))}${linha('PV', '+2')}${linha('PE', '+1')}${linha('SAN', '+2')}</div>`,
      !quer && n === 2 && !h.trilha ? `<h3>Escolha a trilha</h3>${cartoes(c.trilhas.map(x => ({ id: x.n, nome: x.n, sub: x.desc, desc: x.habs.map(y => y.nex + 'º: ' + y.t).join(' ') })), 'trilha', t.trilha || '')}` : '',
      !quer && hb ? `<div class="cri-marco"><b>${esc(hb.n)}</b><p>${esc(hb.t)}</p></div>` : '',
      !quer && n === 2 && tr && tr.n === 'Esperto' ? `<h3>Perícia treinada a mais</h3>${chips(leigo.map(p => ({ id: p.id, nome: p.nome })), 'novas', t.novas || [], 1)}` : '',
      !quer && n === 3 ? `<h3>Aumento de atributo (máx. 3)</h3>${cartoes(ATTRS.map(([a, nm]) => ({ id: a, nome: nm, sub: val(h, a) + ' → ' + Math.min(3, val(h, a) + 1) })), 'attr', t.attr || '')}` : '',
      `<h3>${fim ? 'Treinamento especial' : 'Ou entre na Ordem agora'} <small>vira agente de ${degrau(h, 5)}</small></h3>${cartoes((fim ? [] : [{ id: '', nome: 'Continuar sobrevivente' }]).concat(Object.entries(TREINO).map(([id, [pv, pe, sn]]) => ({ id, nome: A.classe(id).nome, desc: [pv && '+' + pv + ' PV', pe && '+' + pe + ' PE', sn && '+' + sn + ' SAN'].filter(Boolean).join(', ') + '. ' + { combatente: 'Fortitude ou Reflexos e Luta ou Pontaria.', especialista: '6 perícias.', ocultista: 'Ocultismo, Vontade e mais 2; 3 rituais.' }[id] }))), 'vira', t.vira || '')}`,
      t.vira === 'combatente' ? A.classe('combatente').fixas.map(g => `<h3>Escolha uma</h3>${chips(g.map(id => ({ id, nome: perDe(id).nome })), 'fixas', t.fixas || [], 0)}`).join('') : '',
      t.vira === 'especialista' ? `<h3>6 perícias</h3>${chips(leigo.map(p => ({ id: p.id, nome: p.nome })), 'per', t.per || [], 6)}` : '',
      t.vira === 'ocultista' ? `<h3>Mais 2 perícias</h3>${chips(leigo.filter(p => !/^(ocultismo|vontade)$/.test(p.id)).map(p => ({ id: p.id, nome: p.nome })), 'per', t.per || [], 2)}<h3>3 rituais de 1º círculo</h3>${cartasRit(A.RITUAIS.filter(r => r.c === 1), 'rits', t.rits || [], 3)}` : ''],
      valido: () => vira ? (t.vira === 'ocultista' && (t.rits || []).length !== 3 ? falta('Escolha 3 rituais.') : t.vira === 'combatente' && !A.classe('combatente').fixas.every(g => g.some(id => (t.fixas || []).includes(id))) ? falta('Escolha as perícias da classe.') : ok('Pronto para entrar na Ordem.'))
        : fim ? falta('Escolha a classe nova.') : n === 2 && !h.trilha && !t.trilha ? falta('Escolha a trilha.') : n === 3 && !t.attr ? falta('Escolha o atributo.') : ok('Pronto para aplicar.'),
      aplicar: () => {
        const add = (nome, desc) => { h.habilidades = (h.habilidades || []).concat({ nome, custo: (desc.match(/(\d+) PE/) || [])[1] | 0, desc }); };
        if (!vira) {
          h.nivel = n; if (t.trilha && !h.trilha) h.trilha = t.trilha; if (hb) add(hb.n + ' (' + tr.n + ')', hb.t);
          if (n === 2) (t.novas || []).forEach(id => { h.pericias[id] = 1; }); if (n === 3) h.attrs[t.attr] = Math.min(3, val(h, t.attr) + 1); if (n === 5) add('Cicatrizado', c.habs[2][1]);
          return;
        }
        // Mantém os totais que já tinha e soma o bônus do treinamento.
        const b = TREINO[vira.id]; h.pvExtra = h.peExtra = h.sanExtra = 0; const antes = derivados(h);
        if (h.trilha) add('Trilha de sobrevivente: ' + h.trilha, 'Habilidades já recebidas continuam valendo.');
        h.classe = vira.id; h.prog = 'OP'; h.nex = 5; h.trilha = ''; const dep = derivados(h);
        h.pvExtra = antes.pvMax + b[0] - dep.pvMax; h.peExtra = antes.manaMax + b[1] - dep.manaMax; h.sanExtra = antes.sanMax + b[2] - dep.sanMax;
        (t.fixas || []).concat(t.per || [], vira.id === 'ocultista' ? ['ocultismo', 'vontade'] : []).forEach(id => { h.pericias[id] = Math.max(1, grau(h, id)); });
        cls(h).habs.filter(([x]) => /Ataque Especial|Eclético|Perito/.test(x)).forEach(([x, y]) => add(x, y));
        (vira.id === 'ocultista' ? t.rits || [] : []).forEach(x => { const r = A.RITUAIS.find(y => y.n === x); if (r) h.rituais = (h.rituais || []).concat({ nome: r.n, el: r.el.join('/'), circulo: 1, custo: 1, ficha: r.ficha, desc: regraRit(r) }), ganhoRitual(h, 1); });
      } };
  }
  function nivelPlano(h, t, X) {
    const { cartoes, chips, ok, falta, linha } = X, c = cls(h) || A.classe('mundano'), d = derivados(h);
    if (c.id === 'sobrevivente') return planoSobrevivente(h, t, X, c, d);
    if (d.mund) {
      const n = d.n + 1, aum = [2, 8].includes(n), pod = (c.podNiveis || []).includes(n), vet = [5, 9].includes(n), tat = [3, 7].includes(n);
      const tre = PER.filter(p => grau(h, p.id) >= 1), leigo = PER.filter(p => !grau(h, p.id));
      return { titulo: `Subir para o nível ${n}`, max: n > 10, itens: [
        `<div class="cri-resumo">${linha('Ganhos', esc(c.tabela[n] || ''))}${linha('PV', '+' + (c.pv[1] + val(h, 'VIG')))}${linha('PE', '+' + (c.pe[1] + val(h, 'PRE')))}${linha('SAN', '+' + c.san[1])}${linha('Limite de PE', Math.max(1, Math.floor(n / 2)))}</div>`,
        pod ? `<h3>Poder mundano</h3>${cartoes(c.poderes.map(p => ({ id: p.n, nome: p.n, desc: p.t })), 'poder', t.poder || '')}` : '',
        aum ? `<h3>Aumento de atributo (máx. 4)</h3>${cartoes(ATTRS.map(([a, nm]) => ({ id: a, nome: nm, sub: val(h, a) + ' → ' + Math.min(4, val(h, a) + 1) })), 'attr', t.attr || '')}` : '',
        vet ? `<h3>Veterano: ${1 + val(h, 'INT')} perícias novas</h3>${chips(leigo.map(p => ({ id: p.id, nome: p.nome })), 'novas', t.novas || [], 1 + val(h, 'INT'))}<h3>Uma treinada vira veterana</h3>${chips(tre.map(p => ({ id: p.id, nome: p.nome })), 'vet', t.vet || [], 1)}` : '',
        tat ? '<p class="regra"><b>Proficiência Tática:</b> anote na ficha a proficiência escolhida (armas táticas corpo a corpo, de arremesso e disparo, de fogo, ou proteções leves).</p>' : '',
        `<p class="dica">${esc(c.viraAgente || '')}</p>`],
        valido: () => pod && !t.poder ? falta('Escolha o poder mundano.') : aum && !t.attr ? falta('Escolha o atributo.') : ok('Pronto para aplicar.'),
        aplicar: () => {
          h.nivel = n; const pp = pod && c.poderes.find(p => p.n === t.poder); if (pp) h.habilidades = (h.habilidades || []).concat({ nome: pp.n, custo: 0, desc: pp.t });
          if (aum) h.attrs[t.attr] = Math.min(4, val(h, t.attr) + 1);
          if (vet) { (t.novas || []).forEach(id => { h.pericias[id] = 1; }); (t.vet || []).forEach(id => { h.pericias[id] = Math.max(2, grau(h, id)); }); }
        } };
    }
    const n = proxNex(h.nex), tab = (c.tabela || {})[n] || '';
    if (!n) return { titulo: sep(h) ? 'Nível máximo' : 'NEX máximo', max: true, itens: [], valido: () => falta(sep(h) ? 'Nível 20 é o máximo.' : 'NEX 99% é o máximo.'), aplicar() {} };
    const pod = (c.podNex || []).includes(n), trilhaNova = TRILHA_NEX.includes(n), aum = AUM_NEX.includes(n), gr = GRAU_NEX.includes(n);
    const chave = /treinamento marcial|estudo da membrana|acostumar|graduação profissional/i.test(tab), mestrado = c.id === 'especialista' && n === 95 && !c.livroOP;
    const afin = n === 50 && !h.afinidade && !sep(h), ritual = c.rituais;
    const tr = (c.trilhas || []).find(x => x.n === (h.trilha || t.trilha)), habTr = tr && tr.habs.find(x => x.nex === n || (n === 50 && x.nex === 50));
    const qGrau = (c.grau || GRAU_QTD[c.id] || 2) + val(h, 'INT'), tre = PER.filter(p => grau(h, p.id) >= 1 && grau(h, p.id) < (n >= 70 ? 3 : 2));
    const circ = n >= 85 ? 4 : n >= 55 ? 3 : n >= 25 ? 2 : 1;
    const pods = (c.poderes || []).filter(p => !(sep(h) && p.n === 'Transcender')), todosPod = pods.concat(A.PODERES_GERAIS.filter(g => !(c.poderes || []).some(p => p.n === g.n)));
    const opPod = (p, sel) => `<option value="${esc(p.n)}" ${sel === p.n ? 'selected' : ''}>${esc(p.n)}${p.req ? ' — ' + esc(emNivel(h, p.req)) : ''}</option>`;
    const gruposPod = sel => Object.entries(A.FONTES).map(([k, nm]) => { const xs = pods.filter(p => p.f === k); return xs.length ? `<optgroup label="${esc(nm)}">${xs.map(p => opPod(p, sel)).join('')}</optgroup>` : ''; }).join('')
      + `<optgroup label="Poderes gerais (Sobrevivendo ao Horror)">${A.PODERES_GERAIS.filter(g => !(c.poderes || []).some(p => p.n === g.n)).map(p => opPod(p, sel)).join('')}</optgroup>`;
    const ops = gruposPod(t.poder), pEsc = t.poder && todosPod.find(p => p.n === t.poder);
    // Versatilidade: um poder ou a primeira habilidade de outra trilha.
    const versa = /versatilidade|profissionalidade/i.test(tab), vTr = String(t.versa || '').startsWith('trilha:') && c.trilhas.find(x => 'trilha:' + x.n === t.versa);
    const vEsc = !versa || !t.versa ? null : vTr ? { n: vTr.habs[0].n + ' (' + vTr.n + ')', t: vTr.habs[0].t } : todosPod.find(p => p.n === t.versa);
    const ritLista = A.RITUAIS.filter(r => r.c <= circ && passaRit(r, t.fc, t.fel)), ritAt = (k, v) => `data-act="cri-set" data-f="${k === 'c' ? 'fc' : 'fel'}" data-v="${v}"`;
    const ritOps = A.RITUAIS.filter(r => ritLista.includes(r) || r.n === t.ritual).map(r => `<option value="${esc(r.n)}" ${t.ritual === r.n ? 'selected' : ''}>${r.c}º · ${esc(r.n)} (${esc(r.el.join('/'))})</option>`).join('');
    const rEsc = t.ritual && A.RITUAIS.find(r => r.n === t.ritual);
    const chaveIds = (c.chave || '').split('|').filter(Boolean), chaveId = chaveIds.sort((a, b) => grau(h, b) - grau(h, a))[0];
    return { titulo: `Subir para ${degrau(h, n)}`, itens: [
      `<div class="cri-resumo">${linha('Ganhos da tabela', esc(sep(h) ? tab.replace(/,? ?afinidade( elemental)?/i, '') || '—' : tab))}${linha('PV', '+' + (c.pv[1] + val(h, 'VIG')))}${linha('PE', '+' + (c.pe[1] + val(h, 'PRE')))}${linha('SAN', '+' + c.san[1])}${linha('Limite de PE', n >= 99 ? 20 : n / 5)}${c.livroOP ? '' : linha('Patente sugerida', patente(n))}</div>`,
      trilhaNova && !h.trilha && (c.trilhas || []).length ? `<h3>Escolha a trilha</h3>${cartoes(c.trilhas.map(x => ({ id: x.n, nome: x.n, sub: comFonte(x.especial || (x.autor ? 'por ' + x.autor : ''), x), desc: x.desc + ' ' + (sep(h) ? 'Nível 2' : 'NEX 10%') + ': ' + x.habs[0].n + '.' })), 'trilha', t.trilha || '')}` : '',
      habTr ? `<div class="cri-marco"><b>Trilha ${esc(tr.n)} · ${esc(habTr.n)} (${degrau(h, habTr.nex)})</b><p>${esc(habTr.t)}</p><small>Entra sozinha na aba Habilidades.</small></div>` : '',
      pod ? `<h3>Poder de ${esc(c.nome.toLowerCase())}</h3><label class="campo"><span>Escolha do livro <small>${todosPod.length} poderes; confira o requisito</small></span><select id="nv-poder" data-w="poder" data-re><option value="">Nenhum por enquanto</option>${ops}</select></label>
        ${pEsc ? `<div class="cri-desc"><b>${esc(pEsc.n)}</b>${pEsc.req ? `<small>Requisito: ${esc(emNivel(h, pEsc.req))}</small>` : ''}<p>${esc(pEsc.t)}</p></div>` : ''}${t.poder === 'Transcender' ? `<label class="campo"><span>Poder paranormal</span><select id="nv-par" data-w="paranormal" data-re><option value="">Escolha…</option>${A.PODERES.map(p => `<option ${t.paranormal === p.n ? 'selected' : ''}>${esc(p.n)}</option>`).join('')}</select></label>` : ''}` : '',
      ritual ? `<h3>Ritual novo <small>até ${circ}º círculo</small></h3>${chipsRit('c', t.fc, ritAt, circ)}${chipsRit('el', t.fel, ritAt)}<label class="campo"><span>Ritual do livro <small>${ritLista.length} com este filtro</small></span><select id="nv-rit" data-w="ritual" data-re><option value="">Nenhum por enquanto</option>${ritOps}</select></label>${rEsc ? `<div class="cri-desc"><b>${esc(rEsc.n)}</b><small>${esc(rEsc.ficha)}</small>${corpoRit(rEsc)}</div>` : ''}` : '',
      aum ? `<h3>Aumento de atributo (máx. 5)</h3>${cartoes(ATTRS.map(([a, nm]) => ({ id: a, nome: nm, sub: val(h, a) + ' → ' + Math.min(5, val(h, a) + 1) })), 'attr', t.attr || '')}` : '',
      gr ? `<h3>Grau de treinamento: ${qGrau} perícias sobem <small>${(t.graus || []).length}/${qGrau}</small></h3>${chips(tre.map(p => ({ id: p.id, nome: p.nome + ' (' + GRAUS[grau(h, p.id)] + ')' })), 'graus', t.graus || [], qGrau)}` : '',
      chave && chaveId ? `<p class="regra"><b>${esc(c.nomeChave)}:</b> ${esc(perDe(chaveId).nome)} sobe de ${GRAUS[grau(h, chaveId)]} para ${GRAUS[Math.min(4, grau(h, chaveId) + 1)]} (automático).</p>` : '',
      mestrado ? `<h3>Mestrado: 2 perícias Expert viram Mestre</h3>${chips(PER.filter(p => grau(h, p.id) === 3).map(p => ({ id: p.id, nome: p.nome })), 'mestre', t.mestre || [], 2)}` : '',
      afin ? `<h3>Afinidade com um elemento (NEX 50%)</h3>${cartoes(ELEMENTOS.map(e => ({ id: e, nome: e })), 'afinidade', t.afinidade || '')}` : '',
      versa ? `<h3>Versatilidade</h3><label class="campo"><span>Um poder ou a primeira habilidade de outra trilha</span><select id="nv-versa" data-w="versa" data-re><option value="">Nenhum por enquanto</option><optgroup label="Outras trilhas">${c.trilhas.filter(x => x.n !== (h.trilha || t.trilha)).map(x => `<option value="trilha:${esc(x.n)}" ${t.versa === 'trilha:' + x.n ? 'selected' : ''}>${esc(x.n)}: ${esc(x.habs[0].n)}</option>`).join('')}</optgroup>${gruposPod(t.versa)}</select></label>${vEsc ? `<div class="cri-desc"><b>${esc(vEsc.n)}</b><p>${esc(vEsc.t)}</p></div>` : ''}` : ''],
      valido: () => trilhaNova && !h.trilha && (c.trilhas || []).length && !t.trilha ? falta('Escolha a trilha.') : aum && !t.attr ? falta('Escolha o atributo.') : afin && !t.afinidade ? falta('Escolha a afinidade.') : ok('Pronto para aplicar.'),
      aplicar: () => {
        const add = (nome, desc) => { h.habilidades = (h.habilidades || []).concat({ nome, custo: (desc.match(/(\d+) PE/) || [])[1] | 0, desc }); };
        h.nex = n; if (t.trilha && !h.trilha) h.trilha = t.trilha;
        const trA = (c.trilhas || []).find(x => x.n === h.trilha), hb = trA && trA.habs.find(x => x.nex === n);
        if (hb) add(hb.n + ' (' + trA.n + ')', hb.t);
        if (pEsc) add(pEsc.n, (pEsc.req ? 'Requisito: ' + emNivel(h, pEsc.req) + '. ' : '') + pEsc.t);
        if (vEsc) add(vEsc.n, (vEsc.req ? 'Requisito: ' + emNivel(h, vEsc.req) + '. ' : '') + vEsc.t);
        if (pEsc && pEsc.n === 'Transcender') h.sanExtra = (h.sanExtra | 0) - c.san[1];
        if (t.paranormal && t.poder === 'Transcender') { const pp = A.PODERES.find(p => p.n === t.paranormal); if (pp) add(pp.n + ' (' + pp.el + ')', pp.t + (pp.afin ? ' Afinidade: ' + pp.afin : '')); }
        if (rEsc) h.rituais = (h.rituais || []).concat({ nome: rEsc.n, el: rEsc.el.join('/'), circulo: rEsc.c, custo: A.CUSTO_CIRCULO[rEsc.c], ficha: rEsc.ficha, desc: regraRit(rEsc) }), ganhoRitual(h, rEsc.c);
        if (aum) h.attrs[t.attr] = Math.min(5, val(h, t.attr) + 1);
        if (gr) (t.graus || []).forEach(id => { h.pericias[id] = Math.min(4, grau(h, id) + 1); });
        if (chave && chaveId) h.pericias[chaveId] = Math.min(4, grau(h, chaveId) + 1);
        if (mestrado) (t.mestre || []).forEach(id => { h.pericias[id] = 4; });
        if (afin && t.afinidade) h.afinidade = t.afinidade;
      } };
  }

  // ---------- Progressão (aba) ----------
  function progressao(h, d) {
    const c = cls(h);
    if (!c) return { nivel: 0, inicio: ['Escolha a classe na ficha para ver a tabela.'], tabela: null };
    const mund = d.mund, chaves = mund ? Array.from({ length: c.maxNivel || 10 }, (_, i) => i + 1) : A.NEXES;
    const linhas = chaves.map((n, i) => ({ n: i + 1, cels: [mund ? rotNivel(c, n) : sep(h) ? 'Nível ' + (i + 1) : n + '%', esc(c.tabela[n] || '—'), mund ? '' : c.livroOP ? (n >= 99 ? 20 : n / 5) : patente(n)] }));
    return {
      nivel: mund ? d.n : nexIdx(h),
      inicio: [
        `<b>Atributos:</b> AGI, FOR, INT, PRE e VIG começam em 1, com <b>${c.ptsBase || 4} pontos</b>; um pode ir a 0 para +1 ponto; máximo 3.`,
        `<b>${esc(c.nome)}:</b> PV ${c.pv[0]}+VIG (+${c.pv[1]}${c.semAttr ? '' : '+VIG'} por ${mund ? (c.nomeNivel || 'nível').toLowerCase() : sep(h) ? 'nível' : 'NEX'}), PE ${c.pe[0]}+PRE (+${c.pe[1]}${c.semAttr ? '' : '+PRE'}), SAN ${c.san[0]} (+${c.san[1]}).`,
        `<b>Perícias:</b> ${esc(c.pericias)}, mais as 2 da origem. <b>Proficiências:</b> ${esc(c.profs)}.`,
        origem(h) ? `<b>Origem ${esc(origem(h).n)} · ${esc(origem(h).poder)}:</b> ${esc(origem(h).t)}` : '<b>Origem:</b> escolha na ficha.',
        `<b>Defesa</b> 10 + AGI + proteção. <b>Limite de PE por turno</b> ${c.semAttr ? '1' : mund ? 'nível ÷ 2' : sep(h) ? 'igual ao nível' : 'NEX ÷ 5'}. <b>DT de ritual</b> 10 + limite + PRE.`,
      ],
      tabela: { colunas: ['Passo', mund || sep(h) ? 'Nível' : 'NEX', 'Habilidades', mund ? '' : c.livroOP ? 'Limite de PE' : 'Patente'].filter(Boolean), linhas: linhas.map(l => ({ n: l.n, cels: l.cels.filter((x, k) => !mund || k < 2) })) },
      botao: c.semAttr ? (d.n >= 5 ? 'Entrar na Ordem' : 'Subir para o ' + (d.n + 1) + 'º estágio') : mund ? 'Subir para o nível ' + (d.n + 1) : proxNex(h.nex) ? 'Subir para ' + degrau(h, proxNex(h.nex)) : '',
      nota: (c.livroOP ? 'Tabela do Livro de Regras.' : c.semAttr ? 'Tabela do Sobrevivendo ao Horror.' : 'Tabela do suplemento Achromatopsia.') + ' Para subir, use o botão: ele mostra o poder, a trilha, o atributo e o grau de cada ' + (sep(h) ? 'nível' : 'NEX') + ' e aplica na ficha.',
    };
  }

  // ---------- Ameaças ----------
  function novoVilao() { return { sistema: 'acr', nome: 'Nova ameaça', categoria: 'Criatura · Médio', vd: 40, attrs: { AGI: 1, FOR: 1, INT: 0, PRE: 1, VIG: 1 }, pvMax: 30, defesa: 15, desl: '9m', resist: '', presenca: '', testes: { percepcao: '1d20+5', iniciativa: '1d20+5', fortitude: '1d20+5', reflexos: '1d20+5', vontade: '1d20+5' }, ataques: [{ nome: 'Ataque', teste: '1d20+5', dano: '1d6', crit: 20, obs: '' }], poderes: [], desc: '' }; }
  const viloes = () => A.BESTIARIO.concat(S.lista('viloes').filter(v => HB.Sistemas.doSistema(v, 'acr')));
  function listaViloes(estado, modoEscolha) {
    const busca = (estado.busca || '').toLowerCase(), filtro = estado.filtro || 'todos';
    const xs = viloes().filter(v => (!busca || v.nome.toLowerCase().includes(busca)) && (filtro === 'todos' || (A.FONTES[filtro] ? v.base && v.f === filtro : filtro === 'meus' ? !v.base && v.dono === HB.P.eu() : v.base)));
    return `<div class="filtros" role="tablist">${[['todos', 'Todas']].concat(Object.entries(A.FONTES), [['meus', 'Minhas ameaças']]).map(([k, n]) => `<button class="aba ${filtro === k ? 'ativa' : ''}" data-act="filtro" data-v="${k}">${n}</button>`).join('')}</div>
      <label class="busca"><span class="sr">Buscar ameaça</span><input id="busca-viloes" data-busca placeholder="Buscar ameaça" value="${esc(estado.busca || '')}"></label>
      <div class="lista-viloes">${xs.map(v => `<article class="cartao-vilao">${UI.foto(v.foto, v.nome)}<div class="cv-info"><h3>${esc(v.nome)}</h3><p><b>VD ${v.vd | 0}</b> · ${esc(v.categoria || 'Ameaça')}</p><p class="cv-stats">PV ${v.pvMax | 0} · Def ${v.defesa | 0}${v.base ? ' · <span class="selo">' + esc(fonteDe(v) || 'Livro') + '</span>' : ''}</p>
        <div class="cv-acoes">${modoEscolha ? `<button class="btn pequeno" data-act="ver-vilao" data-id="${esc(v.id)}">Ficha</button><button class="btn pequeno primario" data-act="add-vilao-combate" data-id="${esc(v.id)}">Adicionar</button>` : `<a class="btn pequeno primario" href="#vilao-${esc(v.id)}">Ficha</a>`}</div></div></article>`).join('') || '<p class="vazio">Nenhuma ameaça encontrada.</p>'}</div>`;
  }
  function paginaViloes(estado) {
    return `<section class="pagina"><div class="pagina-topo"><div><h1 class="titulo-hq">Ameaças</h1><p class="sub">${A.BESTIARIO.length} criaturas, pessoas e animais dos livros, e as suas</p></div><button class="btn primario" data-act="novo-vilao">Nova ameaça</button></div>
      <p class="faixa">Para usar em jogo, abra o Escudo do Mestre da campanha, crie um combate e adicione a ameaça.</p>${listaViloes(estado)}</section>`;
  }
  function fichaVilao(v, estado) {
    const so = !HB.P.podeEditarVilao(v), dis = so ? 'disabled' : '';
    const txt = (f, rot, valor, cls_) => `<label class="campo ${cls_ || ''}"><span>${rot}</span><input id="av-${f.replace(/\./g, '-')}" data-f="${f}" value="${esc(valor == null ? '' : valor)}" ${dis}></label>`;
    const num = (f, rot, valor) => `<label class="campo mini"><span>${rot}</span><input id="av-${f}" type="number" data-f="${f}" data-re value="${valor | 0}" ${dis}></label>`;
    const aba = estado.aba || 'combate';
    return `<section class="pagina ficha vilao acr ${so ? 'leitura' : ''}" ${so ? '' : `data-doc="viloes:${esc(v.id)}"`}>
      <div class="ficha-topo"><label class="foto-troca">${UI.foto(v.foto, v.nome, 'grande')}${so ? '' : '<input type="file" accept="image/*" data-foto hidden><span>Trocar foto</span>'}</label>
        <div class="ficha-ident">${txt('nome', 'Ameaça', v.nome, 'linha')}${txt('categoria', 'Categoria', v.categoria, 'linha')}</div>
        <div class="ficha-acoes">${so ? `<button class="btn pequeno primario" data-act="duplicar-vilao">${v.base ? 'Duplicar para editar' : 'Duplicar'}</button>` : '<button class="btn pequeno" data-act="duplicar-vilao">Duplicar</button><button class="btn pequeno perigo-txt" data-act="apagar-vilao">Apagar</button>'}</div></div>
      ${so ? `<p class="faixa">${v.base ? 'Ameaça do livro.' : 'Criada por ' + esc(HB.A.nome(v.dono)) + '.'} Duplique para mudar os números.</p>` : ''}
      <div class="ficha-grade"><div class="col-esq">${pentagono(v)}<div class="vilao-numeros">${num('vd', 'VD', v.vd)}${num('pvMax', 'PV', v.pvMax)}${num('defesa', 'Defesa', v.defesa)}</div>
          ${txt('desl', 'Deslocamento', v.desl)}${txt('presenca', 'Presença Perturbadora', v.presenca)}${txt('resist', 'Resistências e vulnerabilidades', v.resist)}</div>
        <div class="col-meio"><div class="bloco"><div class="bloco-topo"><h3>Atributos</h3></div><div class="tabela-rolagem"><table class="tabela-attr"><tbody>
          ${ATTRS.map(([a, n]) => `<tr><th scope="row">${n}</th><td>${so ? val(v, a) : passo('attrs.' + a, val(v, a), n, 6)}</td><td><button class="btn-dado" data-act="rolar-attr" data-attr="${a}">${dTxt(val(v, a))}</button></td></tr>`).join('')}</tbody></table></div></div>
          <div class="bloco"><div class="bloco-topo"><h3>Testes</h3></div><div class="tabela-rolagem"><table class="tabela-attr"><tbody>
          ${Object.entries(v.testes || {}).map(([k, t]) => `<tr><th scope="row">${esc((perDe(k) || { nome: k }).nome)}</th><td>${so ? esc(t) : `<input id="av-t-${esc(k)}" class="mini-txt" data-f="testes.${esc(k)}" value="${esc(t)}">`}</td><td><button class="btn-dado" data-act="rolar-attr" data-attr="${esc(k)}">rolar</button></td></tr>`).join('')}</tbody></table></div></div>
          <div class="bloco"><div class="bloco-topo"><h3>Descrição</h3></div><textarea id="av-desc" rows="5" data-f="desc" ${dis}>${esc(v.desc || '')}</textarea></div></div>
        <div class="col-dir"><div class="abas">${[['combate', 'Ataques'], ['poderes', 'Habilidades']].map(([k, n]) => `<button class="aba ${aba === k ? 'ativa' : ''}" data-act="aba" data-aba="${k}">${n}</button>`).join('')}</div>
          <div class="aba-corpo ${so ? 'so-leitura' : ''}">${aba === 'poderes'
            ? lista(v, 'poderes', 'Nova habilidade', (p, i) => `<div class="item-topo"><input id="avp-n-${i}" class="item-nome" data-f="poderes.${i}.nome" value="${esc(p.nome || '')}" ${dis}><label class="campo mini"><span>PE</span><input id="avp-c-${i}" type="number" data-f="poderes.${i}.custo" value="${p.custo | 0}" ${dis}></label></div><textarea id="avp-d-${i}" rows="2" data-f="poderes.${i}.desc" ${dis}>${esc(p.desc || '')}</textarea>`)
            : lista(v, 'ataques', 'Novo ataque', (a, i) => `<div class="item-topo"><input id="ava-n-${i}" class="item-nome" data-f="ataques.${i}.nome" value="${esc(a.nome || '')}" ${dis}><button class="btn pequeno primario" data-act="rolar-ataque" data-i="${i}">Atacar</button></div>
              <div class="ataque-campos"><label class="campo"><span>Teste</span><input id="ava-t-${i}" data-f="ataques.${i}.teste" value="${esc(a.teste || '1d20')}" ${dis}></label><label class="campo"><span>Dano</span><input id="ava-d-${i}" data-f="ataques.${i}.dano" value="${esc(a.dano || '')}" ${dis}></label><label class="campo mini"><span>Crítico</span><input id="ava-c-${i}" data-f="ataques.${i}.crit" value="${esc(a.crit || 20)}" ${dis}></label></div>
              <input id="ava-o-${i}" data-f="ataques.${i}.obs" value="${esc(a.obs || '')}" placeholder="Tipo de dano, efeito…" ${dis}>`)}</div></div></div></section>`;
  }

  // ---------- Regras e compêndio ----------
  const marca = (txt, q) => { const e = esc(txt); if (!q) return e; const k = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return e.replace(new RegExp(k, 'gi'), m => '<mark>' + m + '</mark>'); };
  const ent = (n, sub, t, q) => `<details class="comp-ent"${q ? ' open' : ''}><summary>${marca(n, q)}<small>${esc(sub)}</small></summary><p>${marca(t, q)}</p></details>`;
  // Recorte por livro (chips no topo do compêndio).
  const V = xs => (fonteComp ? xs.filter(x => (x.f || 'Acr') === fonteComp) : xs), regrasV = () => (fonteComp ? A.REGRAS.filter(r => r[3] === fonteComp) : A.REGRAS);
  const VC = () => A.CLASSES.filter(c => !fonteComp || c.f === fonteComp || V(c.poderes).length || V(c.trilhas).length);
  const SECOES = [
    ['inicio', 'Começar aqui', () => 1], ['classes', 'Classes', () => VC().length], ['origens', 'Origens', () => V(A.ORIGENS).length], ['narrativas', 'Habilidades narrativas', () => V(A.NARRATIVAS).length],
    ['pericias', 'Perícias e usos', () => V(A.USOS).length], ['armas', 'Armas', () => V(A.ARMAS).length], ['protecoes', 'Proteções e modificações', () => V(A.PROTECOES).length + V(A.MODS_ARMA).length + V(A.MODS_PROTECAO).length],
    ['equip', 'Equipamento geral', () => V(A.EQUIP).length], ['gerais', 'Poderes gerais', () => V(A.PODERES_GERAIS).length], ['poderes', 'Poderes paranormais', () => V(A.PODERES).length], ['rituais', 'Rituais', () => V(A.RITUAIS).length],
    ['maldicoes', 'Itens amaldiçoados', () => V(A.MALDICOES).length + V(A.ESPECIAIS).length], ['regras', 'Regras', () => regrasV().length], ['condicoes', 'Condições', () => V(A.CONDICOES).length], ['ameacas', 'Ameaças', () => V(A.BESTIARIO).length],
  ];
  function todasEntradas() {
    const xs = [];
    VC().forEach(c => { c.habs.forEach(([n, t]) => xs.push([n, c.nome + ' · classe', t])); V(c.poderes).forEach(p => xs.push([p.n, c.nome + ' · poder' + (p.req ? ' · ' + p.req : '') + ' · ' + fonteDe(p), p.t])); V(c.trilhas).forEach(tr => tr.habs.forEach(x => xs.push([x.n, c.nome + ' · ' + tr.n + ' · ' + rotNivel(c, x.nex) + ' · ' + fonteDe(tr), x.t]))); });
    V(A.ORIGENS).forEach(o => xs.push([o.n, comFonte('Origem · ' + o.pericias, o), o.poder + ': ' + o.t])); V(A.NARRATIVAS).forEach(x => xs.push([x.n, 'Narrativa', x.t]));
    V(A.USOS).forEach(u => xs.push([u.n, comFonte(u.p + (u.req ? ' · ' + u.req : ''), u), u.t])); V(A.ARMAS).forEach(a => xs.push([a.n, comFonte(a.g, a), a.d + ' ' + textoArma(a)]));
    V(A.MODS_ARMA).concat(V(A.MODS_PROTECAO), V(A.MODS_EXPLOSIVO)).forEach(m => xs.push([m.n, comFonte('Modificação · ' + m.para, m), m.t])); V(A.PROTECOES).forEach(p => xs.push([p.n, comFonte('Proteção ' + p.tipo, p), 'Defesa +' + p.def + '. ' + p.t]));
    V(A.EQUIP).forEach(e => xs.push([e.n, comFonte(e.tipo + ' · cat. ' + e.cat, e), e.t])); V(A.PODERES).forEach(p => xs.push([p.n, comFonte('Poder · ' + p.el, p), p.t + (p.afin ? ' Afinidade: ' + p.afin : '')]));
    V(A.RITUAIS).forEach(r => xs.push([r.n, 'Ritual · ' + r.el.join('/') + ' ' + r.c + 'º · ' + fonteDe(r), r.d + ' ' + r.t + (r.dis ? ' Discente: ' + r.dis : '') + (r.ver ? ' Verdadeiro: ' + r.ver : '')]));
    V(A.MALDICOES).forEach(m => xs.push([m.n, 'Maldição · ' + m.para + ' · ' + m.el + ' · ' + fonteDe(m), m.t])); V(A.ESPECIAIS).forEach(e => xs.push([e.n, comFonte('Item amaldiçoado · ' + e.el, e), e.t]));
    regrasV().forEach(([s, n, t, k]) => xs.push([n, 'Regra · ' + s + ' · ' + A.FONTES[k], t])); V(A.CONDICOES).forEach(c => xs.push([c.n, comFonte('Condição', c), c.t]));
    V(A.PODERES_GERAIS).forEach(p => xs.push([p.n, comFonte('Poder geral' + (p.req ? ' · ' + p.req : ''), p), p.t]));
    V(A.BESTIARIO).forEach(v => xs.push([v.nome, comFonte('Ameaça · ' + v.categoria + ' · VD ' + v.vd, v), `PV ${v.pvMax}, Defesa ${v.defesa}. ${v.resist || ''} ` + v.poderes.map(x => x.nome + ': ' + x.desc).join(' ')]));
    return xs;
  }
  function secaoHTML(f) {
    const blocoClasse = (c, l, tit) => `${tit ? `<h3 class="secao">${tit}</h3><p class="dica">Perícias: ${esc(l.pericias)}. Proficiências: ${esc(l.profs)}.</p>` : ''}${tabela([c.porNivel ? c.nomeNivel || 'Nível' : 'NEX', 'Habilidades'], Object.entries(l.tabela).map(([n, t]) => [n + (c.porNivel ? '' : '%'), t]))}
      <div class="comp-grupo">${l.habs.map(([n, t]) => ent(n, c.nome, t)).join('')}${l === c ? (c.transfig || []).map(([n, t]) => ent(n, 'Transfiguração', t)).join('') : ''}</div>`;
    const tabela = (cab, linhas) => `<div class="tabela-rolagem"><table class="tabela-regra"><thead><tr>${cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${linhas.map(l => `<tr>${l.map((x, k) => `<td>${k ? esc(x) : '<b>' + esc(x) + '</b>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const grupos = (xs, chave, item) => { const g = {}; xs.forEach(x => { (g[chave(x)] = g[chave(x)] || []).push(x); }); return Object.entries(g).map(([k, ys]) => `<h3 class="secao">${esc(k)} <small>${ys.length}</small></h3><div class="comp-grupo">${ys.map(item).join('')}</div>`).join(''); };
    if (f === 'classes') return VC().map(c => `<details class="comp-classe"><summary><b>${esc(c.nome)}</b><small>PV ${c.pv[0]}+VIG · PE ${c.pe[0]}+PRE · SAN ${c.san[0]}${c.autor ? ' · por ' + esc(c.autor) : ''} · ${esc(c.livro ? A.FONTES.OP : fonteDe(c))}</small></summary>
      <p><b>Perícias:</b> ${esc(c.pericias)}. <b>Proficiências:</b> ${esc(c.profs)}. <b>Por ${c.porNivel ? (c.nomeNivel || 'nível').toLowerCase() : 'NEX'}:</b> +${c.pv[1]}${c.semAttr ? '' : '+VIG'} PV, +${c.pe[1]}${c.semAttr ? '' : '+PRE'} PE, +${c.san[1]} SAN.</p>
      ${c.livro && fonteComp !== 'Acr' ? blocoClasse(c, c.livro, 'Progressão do Livro de Regras') : ''}${!c.livro || fonteComp !== 'OP' && fonteComp !== 'SaH' ? blocoClasse(c, c, c.livro ? 'Progressão do Achromatopsia' : '') : ''}
      <h3 class="secao">Poderes <small>${V(c.poderes).length}</small></h3><div class="comp-grupo">${V(c.poderes).map(p => ent(p.n, comFonte(p.req ? 'Requisito: ' + p.req : 'Sem requisito', p), p.t)).join('')}</div>
      ${V(c.trilhas).length ? `<h3 class="secao">Trilhas <small>${V(c.trilhas).length}</small></h3>${V(c.trilhas).map(tr => `<details class="comp-ent"><summary>${esc(tr.n)}<small>${esc(comFonte(tr.especial || tr.desc, tr))}${tr.autor ? ' · por ' + esc(tr.autor) : ''}</small></summary>${tr.habs.map(x => `<p><b>${rotNivel(c, x.nex)} · ${esc(x.n)}.</b> ${esc(x.t)}</p>`).join('')}</details>`).join('')}` : ''}
      ${c.viraAgente ? `<p class="regra">${esc(c.viraAgente)}</p>` : ''}</details>`).join('');
    if (f === 'origens') return `<div class="comp-grupo">${V(A.ORIGENS).map(o => ent(o.n, comFonte(o.pericias + (o.autor ? ' · por ' + o.autor : ''), o), o.desc + ' ' + o.poder + ': ' + o.t)).join('')}</div>`;
    if (f === 'gerais') return `<p class="dica">Qualquer classe pode escolher um destes no lugar de um poder da classe.</p><div class="comp-grupo">${V(A.PODERES_GERAIS).map(p => ent(p.n, comFonte(p.req ? 'Requisito: ' + p.req : 'Sem requisito', p), p.t)).join('')}</div>`;
    if (f === 'narrativas') return `<p class="dica">Extras que entram na ficha se a história justificar; algumas são só desvantagem. O mestre pode pedir ou proibir.</p><div class="comp-grupo">${V(A.NARRATIVAS).map(x => ent(x.n, x.autor ? 'por ' + x.autor : 'Narrativa', x.t)).join('')}</div>`;
    if (f === 'pericias') return `<p class="regra">${esc(A.REGRAS_PERICIA)}</p>${tabela(['Perícia', 'Atributo', 'Observação'], PER.map(p => [p.nome, p.attr, [p.so ? 'só treinada' : '', p.carga ? 'carga' : ''].filter(Boolean).join(', ') || '—']))}${grupos(V(A.USOS), u => u.p, u => ent(u.n, comFonte(u.req || 'Qualquer grau', u), u.t))}`;
    if (f === 'armas') return `${grupos(V(A.ARMAS), a => a.g, a => `<details class="comp-ent"><summary>${esc(a.n)}<small>${esc(`cat. ${a.cat} · ${a.dano} · ${a.crit} · ${a.alc} · ${a.tipo} · ${a.esp} esp. · ${fonteDe(a)}`)}</small></summary>${corpoArma(a)}</details>`)}<h3 class="secao">Habilidades das armas e munições</h3><div class="comp-grupo">${(!fonteComp || fonteComp === 'Acr' ? A.HAB_ARMAS : []).map(([n, t]) => ent(n, 'Regra', t)).join('')}</div>`;
    if (f === 'protecoes') return `<p class="regra">${esc(A.REGRAS_PROTECAO)}</p>${tabela(['Proteção', 'Tipo', 'Defesa', 'Cat.', 'Espaços', 'Livro', 'Descrição'], V(A.PROTECOES).map(p => [p.n, p.tipo, '+' + p.def, p.cat, p.esp, fonteDe(p), p.t]))}
      <h3 class="secao">Modificações de proteção</h3><div class="comp-grupo">${V(A.MODS_PROTECAO).map(m => ent(m.n, comFonte('Proteção', m), m.t)).join('')}</div>${grupos(V(A.MODS_ARMA), m => 'Modificações · ' + m.para, m => ent(m.n, comFonte(m.para, m), m.t))}`;
    if (f === 'equip') return `${grupos(V(A.EQUIP), e => e.tipo, e => ent(e.n, 'cat. ' + e.cat + ' · ' + e.esp + ' esp.' + (e.autor ? ' · por ' + e.autor : '') + ' · ' + fonteDe(e), e.t))}<h3 class="secao">Modificações de explosivos</h3><div class="comp-grupo">${V(A.MODS_EXPLOSIVO).map(m => ent(m.n, 'Explosivo', m.t)).join('')}</div>`;
    if (f === 'poderes') return `<p class="regra">${esc(A.REGRA_PODER_MEDO)}</p>${grupos(V(A.PODERES), p => p.el, p => ent(p.n, (p.req || 'Sem requisito') + (p.autor ? ' · por ' + p.autor : '') + ' · ' + fonteDe(p), p.t + (p.afin ? ' Afinidade: ' + p.afin : '')))}`;
    if (f === 'rituais') { const rs = V(A.RITUAIS).filter(r => passaRit(r, ritComp.c, ritComp.el)), at = (k, v) => `data-act="acr-rit" data-k="${k}" data-v="${v}"`;
      return `${A.REGRAS_RITUAIS.map(([n, t]) => `<p class="regra"><b>${esc(n)}.</b> ${esc(t)}</p>`).join('')}${chipsRit('c', ritComp.c, at)}${chipsRit('el', ritComp.el, at)}${rs.length ? '' : '<p class="vazio">Nenhum ritual com esse filtro.</p>'}${[1, 2, 3, 4].filter(c => rs.some(r => r.c === c)).map(c => `<h2 class="secao">${c}º círculo <small>${rs.filter(r => r.c === c).length}</small></h2><div class="comp-grupo">${rs.filter(r => r.c === c).map(r => `<details class="comp-ent"><summary>${esc(r.n)}<small>${esc(r.el.join('/'))} · ${esc(r.ficha)}${r.autor ? ' · por ' + esc(r.autor) : ''} · ${esc(fonteDe(r))}</small></summary>${corpoRit(r)}</details>`).join('')}</div>`).join('')}`; }
    if (f === 'maldicoes') return `<p class="regra">${esc(A.REGRA_MALDICAO)}</p>${grupos(V(A.MALDICOES), m => 'Maldições de ' + m.para + ' · ' + m.el, m => ent(m.n, comFonte(m.autor ? 'por ' + m.autor : m.el, m), m.t))}${grupos(V(A.ESPECIAIS), e => 'Itens especiais · ' + e.el, e => ent(e.n, [e.cat ? 'cat. ' + e.cat : '', e.unico ? 'único' : '', e.autor ? 'por ' + e.autor : '', fonteDe(e)].filter(Boolean).join(' · ') || e.el, e.t))}`;
    if (f === 'regras') return grupos(regrasV(), r => r[0], r => ent(r[1], r[0] + ' · ' + A.FONTES[r[3]], r[2]));
    if (f === 'condicoes') return `<div class="comp-grupo">${V(A.CONDICOES).map(c => ent(c.n, comFonte('Condição', c), c.t)).join('')}</div>`;
    if (f === 'ameacas') return `${V(A.BESTIARIO).map(v => `<details class="comp-ent"><summary>${esc(v.nome)}<small>${esc(v.categoria)} · VD ${v.vd} · PV ${v.pvMax} · Def ${v.defesa} · ${esc(fonteDe(v))}</small></summary><p>${esc(v.desc)}</p>${v.resist ? `<p><b>Resistências:</b> ${esc(v.resist)}.</p>` : ''}${v.presenca ? `<p><b>Presença Perturbadora:</b> ${esc(v.presenca)}.</p>` : ''}<p><b>Atributos:</b> ${ATTRS.map(([a]) => a + ' ' + v.attrs[a]).join(', ')}. <b>Testes:</b> ${Object.entries(v.testes).map(([k, t]) => esc((perDe(k) || { nome: k }).nome) + ' ' + esc(t)).join(', ')}. <b>Deslocamento:</b> ${esc(v.desl)}.</p>${v.ataques.map(a => `<p><b>${esc(a.nome)}:</b> ${esc(a.teste)}, dano ${esc(a.dano)} ${esc(a.obs)} (crítico ${a.crit})</p>`).join('')}${v.poderes.map(p => `<p><b>${esc(p.nome)}.</b> ${esc(p.desc)}</p>`).join('')}<a class="btn pequeno" href="#vilao-${esc(v.id)}">Abrir ficha</a></details>`).join('')}
      <h3 class="secao">Origens de criatura</h3><div class="comp-grupo">${A.ORIGENS_CRIATURA.map(([n, t]) => ent(n, 'Jogável', t)).join('')}</div>`;
    return `<div class="acr-inicio"><p><b>Como fazer a ficha em 1 minuto:</b> Personagens → Novo agente. A criação guiada pede classe, origem, atributos e perícias e já preenche PV, PE, SAN, Defesa e o poder da origem. Depois, na ficha, os botões “do livro” colocam armas, itens, poderes e rituais com um toque.</p>
      <p><b>Teste:</b> role tantos d20 quanto o atributo, fique com o maior e some o bônus da perícia (Treinado +5, Veterano +10, Expert +15; o Achromatopsia tem ainda Mestre +20). Com atributo 0, role 2d20 e fique com o menor.</p>
      <p><b>Três livros num só:</b> cada item mostra de onde veio. Use os botões no topo para ver só o Livro de Regras, só o Sobrevivendo ao Horror ou só o Achromatopsia (suplemento de fãs).</p>
      <p><b>Subir de NEX:</b> aba Progressão → botão “Subir”. Ele mostra o poder, a trilha, o aumento de atributo e o grau daquele NEX.</p>
      <p class="dica">${esc(A.CREDITOS)}</p><p class="dica">${esc(A.TERMOS)}</p></div>`;
  }
  function paginaCompendio(estado) {
    const f = SECOES.some(s => s[0] === estado.filtro) ? estado.filtro : 'inicio', busca = (estado.busca || '').trim().toLowerCase();
    const secs = SECOES.filter(([k, , q]) => k === 'inicio' || q());
    const nav = `<nav class="comp-nav" aria-label="Seções"><h3>Ordem Paranormal <small>${secs.length} seções</small></h3>${secs.map(([k, n, q]) => `<button class="comp-cap ${!busca && f === k ? 'ativa' : ''}" data-act="filtro" data-v="${k}"><span>${esc(n)}</span><small>${k === 'inicio' ? '' : q()}</small></button>`).join('')}</nav>`;
    let corpo;
    if (busca) { const xs = todasEntradas().filter(([n, s, t]) => (n + ' ' + s + ' ' + t).toLowerCase().includes(busca));
      corpo = `<p class="comp-res">${xs.length} resultados para “${esc(estado.busca.trim())}”</p><div class="comp-grupo">${xs.slice(0, 120).map(([n, s, t]) => ent(n, s, t, busca)).join('') || '<p class="vazio">Nada encontrado.</p>'}</div>`; }
    else corpo = `<header class="comp-cab"><h2>${esc(SECOES.find(s => s[0] === f)[1])}</h2></header>${secaoHTML(f)}`;
    return `<section class="pagina compendio acr-comp"><div class="pagina-topo"><div><h1 class="titulo-hq">Compêndio</h1><p class="sub">Livro de Regras, Sobrevivendo ao Horror e Achromatopsia juntos: ${A.CLASSES.length} classes, ${A.ORIGENS.length} origens, ${A.RITUAIS.length} rituais, ${A.BESTIARIO.length} ameaças e muito mais.</p></div></div>
      <label class="busca comp-busca"><span class="sr">Buscar no livro</span><input id="busca-comp" type="search" data-busca placeholder="Buscar: Golpe Pesado, granada, Sangue, Mestre…" value="${esc(estado.busca || '')}"></label>
      <div class="filtros acr-fontes" role="group" aria-label="Escolher livro">${[['', 'Todos os livros']].concat(Object.entries(A.FONTES)).map(([k, n]) => `<button class="chip ${fonteComp === k ? 'on' : ''}" aria-pressed="${fonteComp === k}" data-act="acr-fonte" data-v="${k}">${esc(n)}</button>`).join('')}</div>
      <div class="comp-layout">${nav}<div class="comp-corpo">${corpo}</div></div>
      <p class="dica">Resumo de fãs, não oficial. Ordem Paranormal RPG é da Jambô Editora; o Projeto Achromatopsia é de Dorcamo e colaboradores. Para as regras completas, use os livros oficiais.</p></section>`;
  }
  function regras() {
    return `<section class="pagina regras"><div class="pagina-topo"><div><h1 class="titulo-hq">Regras</h1><p class="sub">Ordem Paranormal RPG: o essencial para a mesa</p></div><a class="btn primario" href="#compendio">Abrir o compêndio</a></div>
      <div class="regras-grade">
      <article class="bloco"><h2>Testes</h2><p>Role <b>d20 iguais ao atributo</b> e fique com o maior; some o bônus da perícia: Treinado <b>+5</b>, Veterano <b>+10</b>, Expert <b>+15</b>, Mestre <b>+20</b>. Atributo 0: 2d20, fica o menor.</p></article>
      <article class="bloco"><h2>Atributos</h2><p>AGI, FOR, INT, PRE e VIG começam em 1, com 4 pontos. Um pode cair para 0 (+1 ponto). Máximo 3 na criação; aumentos em NEX 20, 50, 80 e 95% (até 5).</p></article>
      <article class="bloco"><h2>Números da ficha</h2><p><b>Defesa</b> 10 + AGI + proteção. <b>Limite de PE</b> por turno = NEX ÷ 5 (Mundano: nível ÷ 2). <b>DT de ritual</b> 10 + limite + PRE. Ritual custa 1/3/6/10 PE por círculo.</p></article>
      <article class="bloco largo"><h2>Classes</h2>${tabelaClasses()}</article>
      ${A.REGRAS.filter(r => r[3] === 'OP' && /Combate|Vida|Investigação|Interlúdio|Ordem|paranormal/.test(r[0])).map(([s, n, t]) => `<article class="bloco"><h2>${esc(n)}</h2><p>${esc(t)}</p></article>`).join('')}
      <article class="bloco largo"><h2>Créditos e termos</h2><p>${esc(A.CREDITOS)}</p><p>${esc(A.TERMOS)}</p></article>
      </div></section>`;
  }
  const tabelaClasses = () => `<div class="tabela-rolagem"><table class="tabela-regra"><thead><tr><th>Classe</th><th>PV</th><th>PE</th><th>SAN</th><th>Perícias</th></tr></thead><tbody>${A.CLASSES.map(c => `<tr><td><b>${esc(c.nome)}</b></td><td>${c.pv[0]}+VIG / +${c.pv[1]}${c.semAttr ? '' : '+VIG'}</td><td>${c.pe[0]}+PRE / +${c.pe[1]}${c.semAttr ? '' : '+PRE'}</td><td>${c.san[0]} / +${c.san[1]}</td><td>${esc(c.pericias)}</td></tr>`).join('')}</tbody></table></div>`;

  HB.Sistemas.registrar({
    id: 'acr', nome: 'Ordem Paranormal', sub: 'Regras + Horror + Achromatopsia',
    descricao: 'Livro de Regras, Sobrevivendo ao Horror e Achromatopsia num livro só: sete classes, 110 origens, mais de 200 rituais, armas, itens amaldiçoados, regras de medo e perseguição e 100 ameaças.',
    livro: null,
    rotulos: { personagens: 'Agentes', personagem: 'agente', novo: 'Novo agente', ameacas: 'Ameaças', ameaca: 'ameaça', novaAmeaca: 'Nova ameaça', recurso: 'PE' },
    iniciativa: 'rolada', temReputacao: false, condicoes: CONDICOES, temCompendio: true,
    ganchoAttr: { AGI: 'AGI', INT: 'INT' },
    dadosRapidos: [{ rotulo: 'd20', expr: '1d20' }, { rotulo: '2d20', expr: '2d20' }, { rotulo: '3d20', expr: '3d20' }, { rotulo: 'd4', expr: '1d4' }, { rotulo: 'd6', expr: '1d6' }, { rotulo: 'd8', expr: '1d8' }, { rotulo: 'd10', expr: '1d10' }, { rotulo: 'd12', expr: '1d12' }],
    novoPersonagem, nomeClasse, derivados: h => { const d = derivados(h); return { pvMax: d.pvMax, manaMax: d.manaMax, defesa: d.defesa }; },
    ficha, bestiario: A.BESTIARIO, novoVilao, fichaVilao, listaViloes, paginaViloes, combatente, teste, ataque, regras, progressao,
    passosCriacao, finalizar, nivelPlano, paginaCompendio,
    rolarIniciativa(o) { return teste(o, ehVilao(o) ? 'iniciativa' : 'p:iniciativa').total; },
    novoItem(col, campo) {
      if (campo === 'ataques') return col === 'viloes' ? { nome: 'Ataque', teste: '1d20+5', dano: '1d6', crit: 20, obs: '' } : { nome: 'Novo ataque', pericia: 'luta', attr: 'FOR', tipo: 'corpo', dano: '1d6', crit: 'x2', bonus: 0, danoBonus: 0 };
      if (campo === 'habilidades' || campo === 'poderes') return { nome: '', custo: 0, desc: '' };
      if (campo === 'rituais') return { nome: '', el: '', circulo: 1, custo: 1, desc: '' };
      if (campo === 'inventario') return { nome: '', qtd: 1, esp: 1, cat: 0, desc: '' };
      return null;
    },
    aoMudarCampo(o, campo) {
      if (campo === 'nivel') o.nivel = Math.max(1, Math.min((A.classe(o.classe) || {}).maxNivel || 10, o.nivel | 0));
      if (campo === 'nex') o.nex = A.NEXES.includes(o.nex | 0) ? o.nex | 0 : 5;
      if (campo === 'origem' && o.prog == null) o.prog = 'Acr';
      if (campo === 'expo') o.expo = expo(o);
      // Ficha que já tinha NEX: a exposição começa no valor atual, para nada se perder.
      if (campo === 'modoNex' && sep(o) && o.expo == null && !o._cri) o.expo = (o.nex | 0) > 5 ? o.nex | 0 : 0;
      if (campo === 'pp') o.pp = Math.max(0, o.pp | 0);
      if (campo === 'prog' && o._cri) o._cri = { fixas: [], livres: [] };
      if (campo === 'classe') { if (A.classe(o.classe) && A.classe(o.classe).maxNivel) o.nivel = Math.min(A.classe(o.classe).maxNivel, o.nivel | 0 || 1); o.trilha = ''; if (o._cri) o._cri = { fixas: [], livres: [] }; }
      if (/^pericias\./.test(campo)) { const k = campo.split('.')[1]; o.pericias[k] = Math.max(0, Math.min(4, o.pericias[k] | 0)); }
    },
  });
  Object.assign(HB.ACR, { derivados, val, grau, bonusPer, rolarD20, rolarDano, ATTRS, GRAUS, itensDe });
})(window.HB);
