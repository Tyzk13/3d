# Conta os ícones de ação ao lado de "Conjuração" em cada kido (p. 87–93) e casa com o nome do kido logo acima.
import fitz, sys, json, re
d = fitz.open(sys.argv[1]); out = {}
for pi in range(86, 93):
    p = d[pi]; spans = []
    for b in p.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            for s in l['spans']: spans.append((s['text'].strip(), s['bbox']))
    icones = {}
    for img in p.get_images(full=True):
        if img[2] > 300: continue
        for r in p.get_image_rects(img[0]): icones.setdefault(img[0], []).append(r)
    for i, (t, bb) in enumerate(spans):
        if not t.startswith('Conjuração'): continue
        x0, y0 = bb[0], bb[1]
        ics = [(xref, r) for xref, rs in icones.items() for r in rs if abs(r.y0 - y0) < 6 and x0 < r.x0 < x0 + 200]
        # nome: o último título (#.. ou CAIXA ALTA) acima, na mesma coluna
        nome = next((tt for tt, b2 in reversed(spans[:i]) if abs(b2[0] - x0) < 40 and b2[1] < y0 and (tt.startswith('#') or (tt.isupper() and len(tt) > 4))), '?')
        tipos = sorted(set(x for x, _ in ics))
        out[nome + ' @' + str(pi + 1)] = {'n': len(ics), 'xrefs': tipos, 'texto': t}
json.dump(out, sys.stdout, ensure_ascii=False, indent=0)
