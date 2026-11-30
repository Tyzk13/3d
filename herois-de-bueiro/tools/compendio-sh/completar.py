# Completa js/sh-compendio.js com o que o extrator antigo pulava:
#  - habilidades dos Caminhos e treinos/focos (títulos com ★, "—" e "CONJURAÇÃO ...");
#  - habilidade chave e Marcos de Progresso de cada Caminho (com a graduação);
#  - o livro inteiro, por capítulo e seção, para leitura e busca.
# Uso: python3 -I completar.py PASTA_TXT ../../js/sh-compendio.js PASTA_RAW
#   PASTA_TXT: for i in $(seq 1 156); do pdftotext -f $i -l $i LIVRO.pdf txt/p$i.txt; done
#   PASTA_RAW: o mesmo com -raw (ordem certa das duas colunas, usada no leitor do livro)
import re, json, sys, os
D, ARQ = sys.argv[1], sys.argv[2]
def pag(i): return open(os.path.join(D, f'p{i}.txt'), encoding='utf-8').read()
src = open(ARQ, encoding='utf-8').read()
i0 = src.index('{', src.index('SH_COMP')); dados = json.loads(src[i0:src.rindex('}') + 1])

MAI = "A-ZÁÉÍÓÚÂÊÔÃÕÇÜ"
CAB = re.compile(rf"^[#0-9]*\s*[{MAI}][{MAI}0-9 '’\-–—,()/:&.ºª°★!?]{{2,}}$")
ROTULOS = re.compile(r'^(ZANKENSOKI|ZANPAKUTO|KIDO|APTIDÕES|SUCESSO|FALHA|ACERTO|ERRO|ALCANCE|ÁREA|DURAÇÃO|ALVO|CONJURAÇÃO|REQUISITOS?|BENEFÍCIOS|ETAPA|FOCOS?|SITUACIONAL|MANOBRA|COMUM)$')
def limpa(t):
    t = re.sub(r'(\w)- (\w)', r'\1\2', t); t = re.sub(r'Pré\s*Requisito', 'Pré-Requisito', t)
    return re.sub(r'\s+', ' ', t).strip()
MIN = {'Da', 'De', 'Do', 'Dos', 'Das', 'E', 'Em', 'A', 'O', 'Para', 'No', 'Na', 'Com', 'Por', 'Ao', 'À'}
def titulo(n):
    n = n.replace('★', '').strip()
    if n.startswith('#'): return n
    ps = n.title().split(' ')
    SIG = {'Rpg': 'RPG', 'Pv': 'PV', 'Pr': 'PR', 'Pe': 'PE', 'Cd': 'CD', 'Tr': 'TR', 'D20': 'D20', 'Xpc': 'XPC', 'Pc': 'PC', '(Xpc).': '(XPC).'}
    return ' '.join(SIG.get(p, p if i == 0 or p not in MIN else p.lower()) for i, p in enumerate(ps))

def secoes(paginas, abre):
    """Entradas 'TÍTULO + texto'; 'abre' é a regex dos títulos que abrem subseção."""
    out, sec, atual = [], '', None
    for i in paginas:
        for l in (x.strip() for x in pag(i).split('\n')):
            if not l or re.fullmatch(r'\d{1,3}', l): continue
            if CAB.match(l) and len(l) <= 60 and abre.match(l): sec = titulo(l); atual = None; continue
            if CAB.match(l) and len(l) <= 60 and not ROTULOS.match(l) and not re.fullmatch(r'[0-9° ]+CICLO', l):
                atual = {'c': '', 's': sec, 'n': titulo(re.sub(r'\s*[—–-]\s*\d+\s*FOCOS?$', '', l)), 't': [], 'p': i}; out.append(atual); continue
            if atual is not None: atual['t'].append(l)
    for e in out: e['t'] = limpa(' '.join(e['t']))
    return [e for e in out if len(e['t']) >= 40]

# 1) Habilidades dos Caminhos (p. 34–44)
hab = secoes(range(34, 45), re.compile(r'^(HABILIDADES D[OE]|TÉCNICAS ESPECIAIS|FUNCIONAMENTO DE SHUNKO$|EFEITOS PARA)'))
for e in hab: e['c'] = 'Zankensoki'

# 2) Chave (★) e Marcos de Progresso (p. 30–33)
CAMS = [(30, 'Zanjutsu'), (31, 'Hakuda'), (32, 'Hoho'), (33, 'Kido')]
marcos = []
for p0, cam in CAMS:
    txt = '\n'.join(pag(i) for i in (p0,) if True)
    if cam == 'Zanjutsu': txt = pag(30)
    linhas = [l.strip() for l in txt.split('\n') if l.strip() and not re.fullmatch(r'\d{1,3}', l.strip())]
    corpo = limpa(' '.join(linhas))
    m = re.search(r'([A-ZÁÉÍÓÚÂÊÔÃÕÇ ]+)★\s*(.*?)(?=Ao se tornar|$)', corpo)
    chave = titulo(m.group(1)); resto_chave = m.group(2).strip()
    # Habilidade embutida na chave (ex.: Turbilhão de Golpes dentro de Corpo Treinado)
    sub = re.search(rf"\s([{MAI}][{MAI} ]{{5,}})\s([A-Z][a-zà-ú].*)$", resto_chave)
    if sub and len(sub.group(1).split()) <= 4:
        marcos.append({'c': 'Zankensoki', 's': 'Caminho do ' + cam, 'n': chave, 't': resto_chave[:sub.start()].strip(), 'p': p0, 'g': 1, 'cam': cam.lower(), 'chave': 1})
        marcos.append({'c': 'Zankensoki', 's': 'Caminho do ' + cam, 'n': titulo(sub.group(1)), 't': sub.group(2).strip(), 'p': p0, 'g': 1, 'cam': cam.lower()})
    else:
        marcos.append({'c': 'Zankensoki', 's': 'Caminho do ' + cam, 'n': chave, 't': resto_chave, 'p': p0, 'g': 1, 'cam': cam.lower(), 'chave': 1})
    G = {'Iniciado': 3, 'Intermediário': 5, 'Avançado': 7, 'Mestre': 10}
    for mm in re.finditer(r'Ao se tornar (Iniciado|Intermediário|Avançado|Mestre) no ' + cam + r',\s*(.*?)(?=Ao se tornar (?:Iniciado|Intermediário|Avançado|Mestre) no ' + cam + r'|$)', corpo):
        grad, txt2 = mm.group(1), mm.group(2).strip()
        h = re.match(r"você recebe a habilidade ([^:]+):\s*(.+)$", txt2)
        if h:
            nome = h.group(1).strip(); t2 = h.group(2).strip()
            if t2.upper().startswith(nome.upper()): t2 = t2[len(nome):].strip()
            bainha = re.search(r'\s*•\s*Im / Crítico 20 / Aparar, Leve / 1 Mão / Bainha — 1d6.*$', t2)
            if bainha:  # a tabela da bainha (Empunhadura Dupla) cai no fim da página
                t2 = t2[:bainha.start()].strip()
                marcos[[i for i, x in enumerate(marcos) if x.get('chave') and x['cam'] == cam.lower()][0]]['t'] += ' Bainha como arma: 1d6 de impacto, crítico 20, traços Aparar e Leve, 1 mão.'
            marcos.append({'c': 'Zankensoki', 's': 'Caminho do ' + cam, 'n': titulo(nome), 't': t2, 'p': p0, 'g': G[grad], 'cam': cam.lower()})
        else: marcos.append({'c': 'Zankensoki', 's': 'Caminho do ' + cam, 'n': 'Marco de ' + grad + ' (' + cam + ')', 't': txt2[0].upper() + txt2[1:], 'p': p0, 'g': G[grad], 'cam': cam.lower()})

# 3) Treinos, interlúdios e focos especiais (p. 140–145)
tre = secoes(range(140, 146), re.compile(r'^(INTERLÚDIOS|FOCOS ESPECIAIS|TREINAMENTOS)$'))
for e in tre: e['c'] = 'Treinamentos'

ent = [e for e in dados['entradas'] if e['c'] not in ('Zankensoki', 'Treinamentos')]
dados['entradas'] = marcos + hab + ent + tre

# 4) O livro inteiro, por capítulo
CAPS = [(5, 'Introdução'), (8, 'Criação de Personagem'), (17, 'Origens'), (27, 'Zankensoki'), (46, 'Equipamentos'), (55, 'Aptidões'),
        (63, 'Zanpakuto'), (85, 'Kido'), (95, 'Testes e Perícias'), (113, 'Combate'), (136, 'Jogando'), (147, 'Guia de Inimigos'), (156, None)]
R = sys.argv[3] if len(sys.argv) > 3 else D
def pag_raw(i):
    # Ordem de leitura do -raw; palavras em caixa alta que o -raw gruda são trocadas pela linha do texto comum.
    comum = {re.sub(r'\s+', '', l.strip()): l.strip() for l in pag(i).split('\n') if l.strip()}
    plano = re.sub(r'\s+', ' ', pag(i)); sem, idx = [], []
    for j, ch in enumerate(plano):
        if not ch.isspace(): sem.append(ch); idx.append(j)
    sem = ''.join(sem)
    def respaça(k):  # acha o trecho no texto comum ignorando espaços e devolve com os espaços de lá
        c = re.sub(r'\s+', '', k); a = sem.find(c)
        return plano[idx[a]:idx[a + len(c) - 1] + 1] if c and a >= 0 else k
    out = []
    for l in open(os.path.join(R, f'p{i}.txt'), encoding='utf-8').read().split('\n'):
        k = l.strip(); chave = re.sub(r'\s+', '', k)
        if chave in comum: out.append(comum[chave]); continue  # mesma linha, com os espaços certos
        if re.search(r'[a-zà-ú,.]{4}[A-Za-zà-ú,.()]{14,}', k) or (k.upper() == k and re.search(r'[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{11,}', k)): k = l = respaça(k)
        if len(k) > 18 and ' ' not in k and k.upper() == k:
            achou = next((v for kk, v in comum.items() if kk.startswith(k[:18])), None)
            if achou: l = achou
            else: l = re.sub(r'(?<=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])(?=É|À)', ' ', k)
        out.append(l)
    return '\n'.join(out)
livro = []
for (ini, cap), (fim, _) in zip(CAPS, CAPS[1:]):
    secs, atual = [], {'n': cap, 'p': ini, 'pars': []}
    secs.append(atual)
    for i in range(ini, fim):
        par = []
        def fecha():
            if par: atual['pars'].append(limpa(' '.join(par))); par.clear()
        for l in (x.strip() for x in pag_raw(i).split('\n')):
            if not l: fecha(); continue
            if re.fullmatch(r'\d{1,3}', l): continue
            if CAB.match(l) and 6 <= len(l) <= 60 and len(re.findall(rf'[{MAI}]', l)) >= 5 and not ROTULOS.match(l):
                fecha(); atual = {'n': titulo(l), 'p': i, 'pars': []}; secs.append(atual); continue
            if l.startswith('•'): fecha()
            par.append(l)
            if re.search(r'[.!?:]$', l) and len(l) < 34: fecha()  # o -raw não tem linha em branco: fim de parágrafo = linha curta com ponto
        fecha()
    # junta seções sem texto (títulos em duas linhas, tabelas) à seguinte
    junt = []
    for s in secs:
        if junt and not junt[-1]['pars']:
            if junt[-1]['n'] == cap: junt[-1]['n'] = s['n']  # cabeçalho de página repetido
            elif len(junt[-1]['n']) < 40: junt[-1]['n'] += ' ' + s['n']
            junt[-1]['pars'] = s['pars']; continue
        junt.append(s)
    # Arruma nomes: cabeçalho de página repetido (o nome do capítulo) e frase de abertura em caixa alta.
    fin = []
    for k, s in enumerate(x for x in junt if x['pars']):
        n = s['n'].strip()
        if n.startswith('#'):
            m = re.match(r'(#\d+)\s+(.*?)\s*(\d)°\s*CICLO$', n)
            n = f"{m.group(1)} {m.group(2).title()} · {m.group(3)}º ciclo" if m else n
        if n == cap and fin: fin[-1]['pars'] += s['pars']; continue
        if k == 0:  # a primeira seção começa com a frase de abertura do capítulo em caixa alta
            resto = n[len(cap):].strip() if n.startswith(cap) else n
            if resto and resto != cap: s['pars'][0] = resto.upper() + ' ' + s['pars'][0]
            n = 'Abertura'
        fin.append({'n': n, 'p': s['p'], 'pars': list(s['pars'])})
    livro.append({'cap': cap, 'p': ini, 's': [{'n': s['n'], 'p': s['p'], 't': '\n'.join(s['pars'])} for s in fin]})
dados['livro'] = livro

cab = src[:src.index('window.HB.SH_COMP')]
open(ARQ, 'w', encoding='utf-8').write(cab + 'window.HB.SH_COMP = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n')
from collections import Counter
print('entradas', len(dados['entradas']), Counter(e['c'] for e in dados['entradas']))
print('livro', [(c['cap'], len(c['s'])) for c in livro], 'chars', sum(len(s['t']) for c in livro for s in c['s']))
for e in marcos: print('  marco', e['cam'], e['g'], e['n'], '|', e['t'][:90])

# 5) Kidos organizados (classificação, ciclo, ações, componentes, resolução, dano/cura, graus de resultado).
# Ações: o PDF desenha ícones (a lâmina da Zangetsu); contados com pymupdf nas p. 87–93 (ver README).
ACOES = {'Shou': '2', 'Byakurai': '2', 'Tsuzuri Raiden': '2', 'Fushibi': '1', 'Shakkahou': '1 a 3', 'Oukasen': '2', 'Soukatsui': '2',
         'Haien': '3', 'Tenran': '2', 'Raikouhou': '3', 'Souren Soukatsui': '2', 'Zangerin': '2', 'Sai': '2', 'Hainawa': '2', 'Seki': 'Reação',
         'Geki': '2', 'Sekienton': '2', 'Kyokkou': '1 a 3', 'Shitotsu Sansen': '2', 'Tsuriboshi': 'Reação', 'Enkousen': 'Reação',
         'Kakushitsuijaku': '3', 'Rikujoukourou': '2', 'Hyapporankan': '2', 'Cicatrização': '1 a 3', 'Restauração': '1 a 3',
         'Purificar': '2', 'Remendar': '2', 'Sigilo de Salvamento': '2', 'Zona Virente': '2'}
CUSTO = {1: 2, 2: 5, 3: 8, 4: 10, 5: 12}
GRAUS = r'(Acerto Crítico|Acerto Comum|Erro|Sucesso Crítico|Sucesso Comum|Falha Crítica|Falha)\s'
cap_k = next(c for c in livro if c['cap'] == 'Kido')
kidos, tipo = [], 'Hado'
for s in cap_k['s']:
    if s['n'] in ('Bakudo',): tipo = 'Bakudo'; continue
    m = re.match(r'#(\d+)\s+(.+?)\s+·\s+(\d)º ciclo$', s['n']) or re.match(r'()(.+?)\s+(\d)°\s+Ciclo$', s['n'])
    if not m: continue
    num, nome, ciclo = m.group(1), m.group(2).strip(), int(m.group(3))
    if not num: tipo = 'Kaido'
    pars = s['t'].split('\n'); cab = pars[0]
    comp = re.match(r'Conjuração\s+(?:a\s+)?(Reação,?\s*)?([a-zà-ú ,]+?)\s+(?=Alcance|Alvo|Área|Duração|Você)', cab)
    compt = comp.group(2) if comp else ''
    campo = lambda rot: (re.search(rot + r'\s+(.+?)\s+(?=Alcance|Alvo|Área|Duração|Você|Ao |Durante)', cab) or [None, ''])[1]
    dur = re.search(r'Duração\s+(Imediata|\d+\s+(?:Rodadas?|Minutos?|Horas?)|Sustentad\w+(?:\s*\([^)]*\))?)', cab)
    desc = re.split(r'Duração\s+(?:Imediata|\d+\s+(?:Rodadas?|Minutos?|Horas?)|Sustentad\w+(?:\s*\([^)]*\))?)\s+', cab, maxsplit=1)
    corpo = '\n'.join([desc[1] if len(desc) > 1 else cab] + pars[1:])
    graus = []
    G2 = r'(?:Acerto Crítico|Acerto Comum|Erro|Sucesso Crítico|Sucesso Comum|Falha Crítica|Falha)\s'
    for g in re.finditer(GRAUS + r'(.+?)(?=\s' + G2 + r'|\n|$)', corpo):
        graus.append({'r': g.group(1), 't': g.group(2).strip()})
    texto_sem_graus = re.split(r'\s' + GRAUS, ' ' + corpo, maxsplit=1)[0].strip()
    resol = 'ataque' if re.search(r'jogada de ataque espiritual', corpo) else None
    trm = re.search(r'(?:TR|Teste de Resistência) de (Fortitude|Reflexos|Vontade)', corpo)
    if not resol and trm: resol = 'tr'
    dano = re.search(r'((?:\d+d\d+(?:\s*\+\s*\d+)?/?)+) de dano (?:de )?([a-zà-ú]+)', corpo)
    cura = re.findall(r'recupera (\d+d\d+(?:\s*\+\s*\d+)?) pontos de vida', corpo)
    elev = re.search(r'Efeito de Elevação:?\s*(.+?)(?:\n|$)', corpo)
    var = ACOES.get(nome, '') == '1 a 3'
    porAcao = []
    if var and not (dano and '/' in dano.group(1)):  # efeito por 1, 2 ou 3 ações: as três últimas frases
        fr = [x.strip() for x in re.split(r'(?<=\.)\s+(?=[A-Z])', '\n'.join(p for p in pars[1:] if not p.startswith('Efeito'))) if x.strip()]
        if len(fr) >= 3: porAcao = fr[-3:]
        for f in porAcao: texto_sem_graus = texto_sem_graus.replace(f, '').strip()
    kidos.append({'id': (tipo[0] + num) if num else 'K' + re.sub(r'\W', '', nome)[:6].lower(), 'num': int(num) if num else None, 'n': nome, 'tipo': tipo, 'ciclo': ciclo,
        'custo': CUSTO[ciclo], 'acoes': ACOES.get(nome, ''), 'comp': ''.join(x for x, w in (('M', 'material'), ('S', 'somático'), ('V', 'verbal')) if w in compt),
        'alcance': campo('Alcance'), 'alvo': campo('Alvo'), 'area': campo('Área'), 'dur': dur.group(1) if dur else '',
        'resol': resol, 'tr': trm.group(1) if trm else '', 'dano': dano.group(1).replace(' ', '').split('/') if dano else [], 'tipoDano': dano.group(2) if dano else '',
        'cura': [c.replace(' ', '') for c in cura], 'porAcao': porAcao, 'graus': graus, 'elev': elev.group(1).strip() if elev else '',
        'texto': texto_sem_graus, 'p': s['p']})
dados['kidos'] = kidos
cab = src[:src.index('window.HB.SH_COMP')]
open(ARQ, 'w', encoding='utf-8').write(cab + 'window.HB.SH_COMP = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('kidos', len(kidos))
for k in kidos: print(f"  {k['tipo']:6} {k['num'] or '':>3} {k['n']:18} c{k['ciclo']} {k['acoes']:6} {k['comp']:3} alc={k['alcance'][:14]:14} alvo={(k['alvo'] or k['area'])[:20]:20} dur={k['dur']:10} {k['resol'] or '-':6} {k['tr']:9} dano={k['dano']} {k['tipoDano']} cura={k['cura']} graus={len(k['graus'])} pa={len(k['porAcao'])} elev={bool(k['elev'])}")
