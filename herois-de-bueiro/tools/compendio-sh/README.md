# Compêndio do Shinigamis & Hollows

`js/sh-compendio.js` é gerado do PDF do Livro dos Ceifadores (não edite à mão).

1. Texto por página: `for i in $(seq 1 156); do pdftotext -f $i -l $i LIVRO.pdf txt/p$i.txt; done`
2. Páginas 63–84 com colunas: `for i in $(seq 63 84); do pdftotext -layout -f $i -l $i LIVRO.pdf lay/p$i.txt; done`
3. `python3 -I extrair.py txt compendio.json lay` e depois o trecho que monta `sh-compendio.js`
   (lista de armas e seções) que está no histórico do commit que criou este arquivo.

## Completar (habilidades chave, Marcos e o livro inteiro)

Depois do passo 3, rode o complemento:

```
for i in $(seq 1 156); do pdftotext -raw -f $i -l $i LIVRO.pdf raw/p$i.txt; done
python3 -I completar.py txt ../../js/sh-compendio.js raw
```

Ele refaz as habilidades dos Caminhos e os treinos (títulos com ★, "—" e "CONJURAÇÃO …"),
monta a habilidade chave e os Marcos de Progresso de cada Caminho (campos `cam`, `g`, `chave`)
e grava `livro`: os 12 capítulos, seção por seção, para o leitor do Compêndio.
Rode sempre sobre o arquivo gerado pelo passo 3 (ele substitui as categorias Zankensoki e Treinamentos).
