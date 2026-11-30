// Kido do Shinigamis & Hollows: classificação (Hado, Bakudo, Kaido; ciclos), aba da ficha e conjuração
// com tudo que o livro propõe (elevar, ações variáveis, habilidades de Conjuração, vertente favorita,
// Conjuração Aprimorada/Absoluta, Recurso de Emergência, Conhecimento Versátil).
(function (HB) {
  const UI = HB.UI, esc = UI.esc;
  const CAT = () => (HB.SH_COMP && HB.SH_COMP.kidos) || [];
  const CUSTO = { 1: 2, 2: 5, 3: 8, 4: 10, 5: 12 };
  const BT_CICLO = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
  const VERTENTES = {
    Hado: { cor: 'hado', resumo: 'destruição: ataques diretos', fav: 'Hado causa dano adicional igual ao Bônus de Treinamento.' },
    Bakudo: { cor: 'bakudo', resumo: 'restrição: suporte, contenção e defesa', fav: 'CD dos Bakudo +1 + metade do Bônus de Treinamento.' },
    Kaido: { cor: 'kaido', resumo: 'cura e restauração', fav: 'Kaido recupera vida adicional igual ao Bônus de Treinamento.' },
  };
  const cicloMax = bt => [5, 4, 3, 2, 1].find(c => bt >= BT_CICLO[c]) || 0;
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const nomeCompleto = k => (k.num != null ? `${k.tipo} #${k.num} ${k.n}` : `${k.tipo}: ${k.n}`);
  const sn = n => (n >= 0 ? '+' : '−') + Math.abs(n);
  const porId = id => CAT().find(k => k.id === id);
  // Kidos antigos guardavam só o nome ("Hado nº 4: Byakurai"): acha no catálogo pelo nome mais longo que bate.
  function refDe(x) {
    if (!x) return null;
    if (x.ref) return porId(x.ref);
    const n = norm(x.nome); if (!n) return null;
    return CAT().slice().sort((a, b) => b.n.length - a.n.length).find(k => n.includes(norm(k.n)) && (k.num == null || new RegExp('(#|nº|n°|\\b)\\s*' + k.num + '\\b').test(n))) || null;
  }
  const acoesTxt = a => (a === 'Reação' ? 'Reação' : a === '1 a 3' ? '1 a 3 ações' : a === '1' ? '1 ação' : (a || '?') + ' ações');
  const metaTxt = k => [k.alcance && 'Alcance ' + k.alcance, k.alvo && 'Alvo ' + k.alvo, k.area && 'Área ' + k.area, k.dur && 'Duração ' + k.dur].filter(Boolean).join(' · ');
  const badges = (k, extra = '') => `<span class="kb kb-${VERTENTES[k.tipo].cor}">${k.tipo}${k.num != null ? ' #' + k.num : ''}</span><span class="kb">${k.ciclo}º ciclo · ${k.custo} PR</span><span class="kb">${acoesTxt(k.acoes)}</span>${k.comp ? `<span class="kb" title="Componentes: ${esc(k.comp.split('').map(c => ({ M: 'material', S: 'somático', V: 'verbal' })[c]).join(', '))}">${k.comp.split('').join(' ')}</span>` : ''}${extra}`;

  function stats(h) {
    const X = HB.SH, d = X.derivados(h), bt = d.bt, at = d.kidoAttr, v = X.val(h, at);
    const tem = n => HB.SHC.temHab(h, n);
    const vert = tem('Iniciado em Kido') && VERTENTES[h.kidoVertente] ? h.kidoVertente : '';
    const aprim = tem('Conjuração Aprimorada') ? (tem('Conjuração Absoluta') ? 2 * v : v) : 0;
    return { d, bt, at, v, ataque: v + bt, cd: d.cdKido, cmax: cicloMax(bt), vert, aprim, tem,
      cdBakudo: vert === 'Bakudo' ? 1 + Math.floor(bt / 2) : 0, danoHado: vert === 'Hado' ? bt : 0, curaKaido: vert === 'Kaido' ? bt : 0,
      acel: tem('Conjuração Acelerada') ? Math.floor(bt / 2) : 0, recurso: tem('Recurso de Emergência') ? (tem('Reversa Ampla') ? 2 * bt : bt) : 0 };
  }
  // Quantos kidos o livro dá por fontes conhecidas (para conferir a lista).
  function esperado(h) {
    const conta = n => (h.habilidades || []).filter(x => norm(x.nome) === norm(n)).length, out = [];
    if (conta('Iniciado em Kido')) out.push(['Iniciado em Kido', 3]);
    if (h.partida === 'espiritualista') out.push(['Espiritualista', 2]);
    if (h.partida === 'convergente') out.push(['Convergente', 1]);
    const a = conta('Aprendizado de Kido'); if (a) out.push(['Aprendizado de Kido' + (a > 1 ? ' ×' + a : ''), 2 * a]);
    const q = conta('Adquirir Conhecimento'); if (q) out.push(['Adquirir Conhecimento' + (q > 1 ? ' ×' + q : ''), 2 * q]);
    return out;
  }
  // Como o kido resolve, com os números deste personagem.
  function resolTxt(k, s, opts = {}) {
    const idx = Math.min((opts.acoes || 1) - 1, 2);
    const danoBase = k.dano.length ? (k.dano.length > 1 ? k.dano[idx] : k.dano[0]) : '';
    const bonusDano = (k.tipo === 'Hado' ? s.danoHado : 0) + s.aprim;
    const curaBase = k.cura.length ? (k.cura.length > 1 ? k.cura[idx] : k.cura[0]) : '';
    const bonusCura = s.curaKaido + s.aprim;
    const cd = s.cd + (k.tipo === 'Bakudo' ? s.cdBakudo : 0);
    const partes = [];
    if (k.resol === 'ataque') partes.push(`Ataque espiritual <b>1d20 ${sn(s.ataque)}</b> contra a Defesa`);
    if (k.resol === 'tr') partes.push(`TR de <b>${esc(k.tr)}</b> contra <b>CD ${cd}</b>`);
    const qual = xs => (opts.acoes ? xs[Math.min(idx, xs.length - 1)] : xs.join(' / '));
    if (danoBase) partes.push(`<b>${esc(qual(k.dano))}${bonusDano ? ' ' + sn(bonusDano) : ''}</b> ${esc(k.tipoDano)}`);
    if (curaBase) partes.push(`cura <b>${esc(qual(k.cura))}${bonusCura ? ' ' + sn(bonusCura) : ''}</b>`);
    return partes.join(' · ');
  }
  const detalhes = k => `<details class="kido-det"><summary>Efeito e resultados</summary><p>${esc(k.texto).replace(/\n/g, '</p><p>')}</p>
    ${k.porAcao.length ? `<ul class="kido-graus">${k.porAcao.map((t, i) => `<li><b>${i + 1} ${i ? 'ações' : 'ação'}</b> ${esc(t)}</li>`).join('')}</ul>` : ''}
    ${k.graus.length ? `<ul class="kido-graus">${k.graus.map(g => `<li><b>${esc(g.r)}</b> ${esc(g.t)}</li>`).join('')}</ul>` : ''}
    ${k.elev ? `<p><b>Efeito de Elevação:</b> ${esc(k.elev)}</p>` : ''}<small>Livro dos Ceifadores, p. ${k.p}</small></details>`;

  // ---------- Aba Kidos da ficha ----------
  function aba(h, estado) {
    const s = stats(h), X = HB.SH, f = estado.kidoFiltro || 'todos';
    const xs = (h.kidos || []).map((x, i) => ({ x, i, k: refDe(x) }));
    const conhecidos = xs.filter(o => !o.x.versatil), versateis = xs.filter(o => o.x.versatil);
    const esp = esperado(h), total = esp.reduce((n, e) => n + e[1], 0);
    const filtra = o => f === 'todos' || (o.k ? o.k.tipo === f : f === 'proprios');
    const cartao = ({ x, i, k }) => {
      if (!k) return `<div class="item kido kido-proprio"><div class="item-topo"><input id="k-n-${i}" class="item-nome" data-f="kidos.${i}.nome" value="${esc(x.nome || '')}" placeholder="Nome do kido">
          <label class="campo mini"><span>Reiryoku</span><input id="k-c-${i}" type="number" data-f="kidos.${i}.custo" value="${x.custo | 0}"></label><button class="btn pequeno" data-act="sh-usar-kido" data-i="${i}">Usar</button></div>
        <textarea id="k-d-${i}" rows="2" data-f="kidos.${i}.desc" placeholder="Ações, alcance, efeito, dano, TR…">${esc(x.desc || '')}</textarea>
        <button class="icone apagar-item" data-act="remover-item" data-campo="kidos" data-i="${i}" aria-label="Remover">✕</button></div>`;
      const trava = k.ciclo > s.cmax;
      return `<div class="item kido kido-${VERTENTES[k.tipo].cor} ${trava ? 'travado' : ''}">
        <div class="kido-topo"><b class="kido-nome">${esc(k.n)}</b><div class="kido-badges">${badges(k, trava ? `<span class="kb kb-trava">precisa de treino +${BT_CICLO[k.ciclo]}</span>` : '')}</div></div>
        <p class="kido-meta">${esc(metaTxt(k))}</p>
        ${resolTxt(k, s) ? `<p class="kido-resol">${resolTxt(k, s)}</p>` : ''}
        ${detalhes(k)}
        <div class="kido-acoes"><button class="btn primario pequeno" data-act="kido-conjurar" data-i="${i}" ${trava ? 'disabled' : ''}>Conjurar</button>
          ${s.tem('Conhecimento Versátil') || x.versatil ? `<button class="btn pequeno" data-act="kido-versatil" data-i="${i}">${x.versatil ? 'Passar para conhecidos' : 'Mover para Versátil'}</button>` : ''}
          <button class="icone apagar-item" data-act="remover-item" data-campo="kidos" data-i="${i}" aria-label="Remover ${esc(k.n)}">✕</button></div></div>`;
    };
    const contagem = v => xs.filter(o => o.k && o.k.tipo === v && !o.x.versatil).length;
    return `<div class="kido-painel">
        <div class="kido-stats">
          <label class="kido-stat"><small>Atributo</small><select id="kido-attr" data-f="kidoAttr" data-re aria-label="Atributo de conjuração">${['INT', 'SAB', 'ESP'].map(a => `<option ${a === s.at ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
          <div class="kido-stat"><small>Ataque espiritual</small><b>1d20 ${sn(s.ataque)}</b></div>
          <div class="kido-stat"><small>CD de conjuração</small><b>${s.cd}${s.cdBakudo ? ` <i>Bakudo ${s.cd + s.cdBakudo}</i>` : ''}</b></div>
          <div class="kido-stat"><small>Ciclo máximo</small><b>${s.cmax ? s.cmax + 'º' : '—'}</b></div>
        </div>
        <div class="kido-ciclos" aria-label="Ciclos">${[1, 2, 3, 4, 5].map(c => `<span class="${c <= s.cmax ? 'on' : ''}" title="Treino +${BT_CICLO[c]}"><b>${c}º</b>${CUSTO[c]} PR</span>`).join('')}</div>
        ${s.tem('Iniciado em Kido') ? `<label class="campo"><span>Vertente favorita (Iniciado em Kido)</span><select id="kido-vert" data-f="kidoVertente" data-re><option value="">Escolha…</option>${Object.entries(VERTENTES).map(([v, o]) => `<option value="${v}" ${v === h.kidoVertente ? 'selected' : ''}>${v}: ${esc(o.fav)}</option>`).join('')}</select></label>` : ''}
        ${[s.aprim ? `Conjuração ${s.tem('Conjuração Absoluta') ? 'Absoluta' : 'Aprimorada'}: ${sn(s.aprim)} no dano e na cura` : '', s.tem('Familiaridade Defensiva') ? 'Familiaridade Defensiva: +2 em TR e Defesa contra kidos que você conhece' : '', s.tem('Ação Imediata') ? 'Ação Imediata: conjure um kido de 1 ação na Iniciativa' : '', s.tem('Apoiar Conjuração') ? 'Apoiar Conjuração: Reação para dar uma Conjuração ao kido de um aliado a 4,5 m' : ''].filter(Boolean).map(t => `<p class="regra kido-passiva">${esc(t)}</p>`).join('')}
        ${s.recurso || s.acel ? `<div class="kido-recursos">
          ${s.recurso ? `<button class="btn pequeno" data-act="kido-recurso" ${h.kidoRecursoUsado ? 'disabled' : ''}>Recurso de Emergência: +${s.recurso} PR${h.kidoRecursoUsado ? ' (usado)' : ''}</button>` : ''}
          ${s.acel ? `<span class="kb">Conjuração Acelerada: ${Math.max(0, s.acel - (h.kidoAcelUsados | 0))}/${s.acel} por descanso</span>` : ''}
          <button class="btn pequeno" data-act="kido-descanso">Descanso longo</button></div>` : ''}
        <p class="dica">Conhecidos: <b>${conhecidos.length}</b>${total ? ` · pelo livro: ${total} (${esc(esp.map(e => e[0] + ' ' + e[1]).join(', '))})` : ''}. Hado ${contagem('Hado')} · Bakudo ${contagem('Bakudo')} · Kaido ${contagem('Kaido')}.</p>
      </div>
      <div class="filtros kido-filtros" role="tablist">${[['todos', 'Todos'], ['Hado', 'Hado'], ['Bakudo', 'Bakudo'], ['Kaido', 'Kaido'], ['proprios', 'Próprios']].map(([v, n]) => `<button class="aba ${f === v ? 'ativa' : ''}" data-act="kido-filtro" data-v="${v}">${n}</button>`).join('')}</div>
      <div class="itens">${conhecidos.filter(filtra).map(cartao).join('') || '<p class="vazio">Nenhum kido aqui. Use “Adicionar kido do livro”.</p>'}</div>
      ${versateis.length || s.tem('Conhecimento Versátil') ? `<h3 class="secao">Conhecimento Versátil <small>${versateis.length}/4</small></h3><p class="dica">Kidos que você não conhece, mas pode trocar por conhecidos num descanso longo.</p><div class="itens">${versateis.map(cartao).join('') || '<p class="vazio">Mova até 4 kidos para cá.</p>'}</div>` : ''}
      <div class="barra-acoes">${HB.SHC.botao('kidos', 'Adicionar kido do livro')}<button class="btn pequeno" data-act="sh-adicionar" data-campo="kidos">Kido próprio</button></div>
      <p class="dica">Ciclo define o custo (2/5/8/10/12 PR) e o treino necessário (+2 a +6). Elevar: conjurar num ciclo acima pagando o custo dele. Componentes: M material (mão livre), S somático (gesto), V verbal (falar).</p>`;
  }

  // ---------- Janela de conjuração ----------
  function janela(h, i, pronto) {
    const x = (h.kidos || [])[i], k = refDe(x); if (!k) return;
    const s = stats(h), X = HB.SH, st = { ciclo: k.ciclo, acoes: k.acoes === '1 a 3' ? 1 : +k.acoes || 0, mods: {} };
    const MODS = [
      ['Conjuração Precisa', '+1 ação: +2 na jogada de ataque', () => k.resol === 'ataque', 1],
      ['Conjuração Intensa', '+1 ação: CD +2', () => k.resol === 'tr', 1],
      ['Conjuração Distante', '+1 ação: alcance +9 m', () => !!k.alcance && !/Próprio|Toque/.test(k.alcance), 1],
      ['Conjuração Cuidadosa', `+1 ação: ${s.bt} aliados não são afetados`, () => !!k.area || /Esférica|Cônica/.test(k.alvo), 1],
      ['Encantação Dupla', '+1 ação: Enganação contra a Intuição do alvo; falha −2 na TR/Defesa (crítica −4)', () => k.resol === 'ataque' || k.resol === 'tr', 1],
      ['Disparo Dividido', 'um alvo a mais: uma jogada contra as duas Defesas, metade do dano', () => k.resol === 'ataque' && /Uma Criatura/i.test(k.alvo), 0],
      ['Conjuração Acelerada', '−1 ação', () => k.acoes !== 'Reação' && s.acel - (h.kidoAcelUsados | 0) > 0, -1],
    ].filter(m => s.tem(m[0]) && m[2]());
    const corpo = () => {
      const custo = CUSTO[st.ciclo], acoes = k.acoes === 'Reação' ? 'Reação' : Math.max(1, st.acoes + MODS.filter(m => st.mods[m[0]]).reduce((n, m) => n + m[3], 0));
      return `<div class="kido-jan"><div class="kido-badges">${badges(k)}</div><p class="kido-meta">${esc(metaTxt(k))}</p>
        ${s.cmax > k.ciclo ? `<label class="campo"><span>Elevar</span><select id="kj-ciclo">${[1, 2, 3, 4, 5].filter(c => c >= k.ciclo && c <= s.cmax).map(c => `<option value="${c}" ${c === st.ciclo ? 'selected' : ''}>${c}º ciclo · ${CUSTO[c]} PR${c === k.ciclo ? ' (normal)' : ''}</option>`).join('')}</select></label>${st.ciclo > k.ciclo ? `<p class="dica">${esc(k.elev || 'Efeito de elevação: veja o livro (o v0.7b só traz alguns). O custo sobe para o do ciclo escolhido.')}</p>` : ''}` : ''}
        ${k.acoes === '1 a 3' ? `<label class="campo"><span>Ações</span><select id="kj-acoes">${[1, 2, 3].map(n => `<option value="${n}" ${n === st.acoes ? 'selected' : ''}>${n} ${n > 1 ? 'ações' : 'ação'}${k.porAcao[n - 1] ? ': ' + esc(k.porAcao[n - 1].slice(0, 70)) : k.dano.length > 1 ? ': ' + k.dano[n - 1] : k.cura.length > 1 ? ': cura ' + k.cura[n - 1] : ''}</option>`).join('')}</select></label>` : ''}
        ${MODS.length ? `<fieldset class="kido-mods"><legend>Habilidades de conjuração</legend>${MODS.map(m => `<label class="interruptor"><input type="checkbox" data-mod="${esc(m[0])}" ${st.mods[m[0]] ? 'checked' : ''}><span><b>${esc(m[0])}</b> ${esc(m[1])}</span></label>`).join('')}</fieldset>` : ''}
        <p class="kido-resol">${resolTxt(k, s, st)}</p>
        <div class="kido-total"><span>Custo <b>${custo} PR</b></span><span>${acoes === 'Reação' ? '<b>Reação</b>' : `<b>${acoes}</b> ${acoes > 1 ? 'ações' : 'ação'}`}</span><span>Reiryoku <b>${HB.F.manaAtual(h, s.d)}</b></span></div></div>`;
    };
    const j = UI.janela('Conjurar ' + nomeCompleto(k), `<div id="kj-corpo">${corpo()}</div>`, [{ rotulo: 'Cancelar', acao: fe => fe() }, { rotulo: 'Conjurar', classe: 'primario', acao: fe => { const r = conjurar(h, k, st, MODS, s); if (r) { fe(); pronto(r); } } }]);
    const re = () => { j.querySelector('#kj-corpo').innerHTML = corpo(); };
    j.addEventListener('change', ev => {
      const t = ev.target;
      if (t.id === 'kj-ciclo') st.ciclo = +t.value; else if (t.id === 'kj-acoes') st.acoes = +t.value; else if (t.dataset.mod) st.mods[t.dataset.mod] = t.checked; else return;
      re();
    });
  }
  function conjurar(h, k, st, MODS, s) {
    const X = HB.SH, F = HB.F, custo = CUSTO[st.ciclo], m = F.manaAtual(h, s.d);
    if (custo > m) { UI.aviso(`Reiryoku insuficiente: custa ${custo} e restam ${m}.`, 'info'); return null; }
    h.mana = m - custo;
    const on = n => !!st.mods[n];
    if (on('Conjuração Acelerada')) h.kidoAcelUsados = (h.kidoAcelUsados | 0) + 1;
    const idx = Math.min(Math.max(st.acoes, 1) - 1, 2), quem = h.nome || '';
    const titulo = k.n + (st.ciclo > k.ciclo ? ` (elevado ao ${st.ciclo}º ciclo)` : '');
    const extras = [`−${custo} PR`, ...MODS.filter(md => on(md[0])).map(md => md[0])];
    const out = [];
    const danoBase = k.dano.length ? (k.dano.length > 1 ? k.dano[idx] : k.dano[0]) : '';
    const bonusDano = danoBase ? (k.tipo === 'Hado' ? s.danoHado : 0) + s.aprim : 0;
    if (k.resol === 'ataque') {
      const r = X.jogadaAtaque(quem, titulo, s.ataque + (on('Conjuração Precisa') ? 2 : 0), danoBase || '0', bonusDano, { nota: extras.concat(k.tipoDano || []).join(' · ') });
      if (!danoBase) delete r.dano;
      else if (on('Disparo Dividido')) { r.dano.total = Math.floor(r.dano.total / 2); r.dano.formula += ' ÷2 (Disparo Dividido)'; }
      r.nota = [r.nota, k.graus.map(g => g.r + ': ' + g.t).join(' | ')].filter(Boolean).join(' · ');
      out.push(r);
    } else {
      const cd = s.cd + (k.tipo === 'Bakudo' ? s.cdBakudo : 0) + (on('Conjuração Intensa') ? 2 : 0);
      const curaBase = k.cura.length ? (k.cura.length > 1 ? k.cura[idx] : k.cura[0]) : '';
      const expr = danoBase || curaBase, bonus = danoBase ? bonusDano : curaBase ? s.curaKaido + s.aprim : 0;
      const rol = expr ? X.rolarExpr(expr) : { dados: [], total: 0 };
      const graus = k.porAcao.length ? k.porAcao[idx] : k.graus.map(g => g.r + ': ' + g.t).join(' | ');
      out.push({ tipo: 'teste', quem, titulo: titulo + (k.resol === 'tr' ? ` · TR de ${k.tr} CD ${cd}` : ''), formula: expr ? expr + (bonus ? ' ' + sn(bonus) : '') + (danoBase ? ' ' + k.tipoDano : ' de cura') : (k.resol === 'tr' ? 'CD ' + cd : acoesTxt(k.acoes)),
        dados: rol.dados, bonus: expr ? bonus : 0, total: expr ? Math.max(0, rol.total + bonus) : (k.resol === 'tr' ? cd : custo),
        nota: extras.concat(graus || []).join(' · ') });
    }
    if (on('Encantação Dupla')) { const b = X.bonusPericia(h, 'enganacao', s.bt); out.push(X.testeD20(quem, 'Encantação Dupla (Enganação contra Intuição)', b.total, 'falha do alvo: −2 na TR/Defesa; falha crítica: −4')); }
    return out;
  }
  // Catálogo para a busca "Adicionar kido do livro" e para o Compêndio.
  const comoEntrada = k => ({ c: 'Kidos', s: `${k.tipo} · ${k.ciclo}º ciclo · ${k.custo} PR · ${acoesTxt(k.acoes)}`, n: (k.num != null ? '#' + k.num + ' ' : '') + k.n, t: [metaTxt(k), k.texto, k.porAcao.join(' '), k.graus.map(g => g.r + ': ' + g.t).join(' ')].filter(Boolean).join(' '), kido: k, p: k.p });
  const novoConhecido = k => ({ ref: k.id, nome: nomeCompleto(k), custo: k.custo, desc: [metaTxt(k), k.texto].join('\n') });
  // Compêndio: kidos por vertente e ciclo.
  function listaCompendio() {
    return Object.keys(VERTENTES).map(v => `<h3 class="secao kido-vt kido-${VERTENTES[v].cor}">${v} <small>${esc(VERTENTES[v].resumo)}</small></h3>
      ${[1, 2, 3, 4, 5].map(c => { const ks = CAT().filter(k => k.tipo === v && k.ciclo === c); return ks.length ? `<h4 class="kido-ciclo-tit">${c}º ciclo · ${CUSTO[c]} PR · treino +${BT_CICLO[c]}</h4><div class="comp-grupo">${ks.map(k => `<details class="comp-ent kido-${VERTENTES[k.tipo].cor}"><summary>${esc(k.n)}<span class="kido-badges">${badges(k)}</span></summary><p class="kido-meta">${esc(metaTxt(k))}</p>${detalhes(k).replace('<details class="kido-det"><summary>Efeito e resultados</summary>', '').replace(/<\/details>$/, '')}</details>`).join('')}</div>` : ''; }).join('')}`).join('');
  }
  const tabelaRegras = () => `<table class="tabela-regra"><thead><tr><th>Ciclo</th><th>Custo</th><th>Treino</th><th>Hado</th><th>Bakudo</th><th>Kaido</th></tr></thead><tbody>${[1, 2, 3, 4, 5].map(c => `<tr><td>${c}º</td><td>${CUSTO[c]} PR</td><td>+${BT_CICLO[c]}</td>${['Hado', 'Bakudo', 'Kaido'].map(v => `<td>${CAT().filter(k => k.tipo === v && k.ciclo === c).map(k => esc(k.num != null ? '#' + k.num + ' ' + k.n : k.n)).join(', ') || '—'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  HB.SHK = { CAT, CUSTO, BT_CICLO, VERTENTES, cicloMax, refDe, stats, aba, janela, comoEntrada, novoConhecido, nomeCompleto, listaCompendio, tabelaRegras, badges, metaTxt };
})(window.HB);
