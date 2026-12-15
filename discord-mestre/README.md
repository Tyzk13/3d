# Celbit — mestre de Ordem Paranormal para Discord

Bot que mestra uma mesa de Ordem Paranormal no Discord, em português do Brasil e **com voz**:
ele narra por texto no canal da mesa e fala no canal de voz. A IA por trás é o Claude (Anthropic).

- Mesa de **mundanos** por padrão (pessoas comuns contra o paranormal); também dá para jogar com agentes.
- Segue as regras e a **história do livro/aventura que vocês colocarem na pasta `livro/`**.
- Os dados são rolados pelo código, não pela IA, e qualquer um pode conferir a rolagem.
- Teste no estilo do sistema: um d20 por ponto de atributo, fica o maior (atributo 0: 2d20, fica o menor).
- Fichas com PV, PE, SAN, inventário e condições, atualizadas pelo mestre durante o jogo.
- Guarda a campanha em disco: dá para pausar e continuar outro dia.

## 1. Criar o bot no Discord
1. Entre em https://discord.com/developers/applications → **New Application** e dê o nome **Celbit**.
2. Em **Bot**: clique em **Reset Token** e copie o token. Ative **Message Content Intent**.
3. Em **General Information**, copie o **Application ID**.
4. Em **OAuth2 → URL Generator**, marque `bot` e `applications.commands`. Nas permissões, marque
   Ver canais, Enviar mensagens, Ler histórico, Conectar e Falar. Abra o link gerado e adicione o bot ao servidor.

## 2. Chave da IA
Crie uma chave em https://console.anthropic.com (API Keys). O uso da API é pago por consumo.
Com livros grandes carregados, cada resposta lê o livro do cache, que custa bem menos.

## 3. Instalar e rodar
Precisa do Node.js 20 ou mais novo.

```bash
cd discord-mestre
```

```bash
npm install
```

```bash
cp .env.example .env
```

Preencha o `.env` (token, Application ID, ID do servidor e a chave da Anthropic). Depois:

```bash
npm run registrar
```

```bash
npm start
```

O computador (ou servidor) precisa ficar ligado enquanto vocês jogam.

## 4. O livro e a aventura
Coloquem na pasta `livro/` os PDFs ou textos que vocês têm: o livro de regras e a aventura que querem jogar.
O mestre lê tudo isso quando a campanha começa e segue o livro (regras e enredo). Sem livro, ele usa o
resumo de regras de `regras/` e inventa um mistério original. Os arquivos de `livro/` não vão para o git.

## 5. Jogando
| Comando | O que faz |
|---|---|
| `/mesa iniciar tema: tom: modo:` | Abre a campanha no canal (modo padrão: mundanos) |
| `/ficha criar` | Cria seu personagem (classe "Mundano" para pessoa comum; PV/PE/SAN opcionais para usar os valores do livro) |
| `/ficha ver`, `/ficha todas` | Mostra fichas |
| `/voz entrar` | O mestre entra no seu canal de voz e passa a narrar falando |
| `/voz calar`, `/voz sair` | Interrompe a fala / sai da voz |
| `/teste atributo: bonus: dt:` | Você mesmo rola um teste; o mestre fica sabendo |
| `/rolar dados:` | Rola qualquer coisa (ex.: `2d6+3`) |
| `/mesa pausar`, `/mesa retomar` | Pausa e volta com resumo |
| `/mesa material` | Mostra quais livros o mestre está usando |

No canal da mesa é só escrever o que o personagem faz ou fala. O mestre espera alguns segundos
juntando as mensagens do grupo e responde tudo de uma vez. Mensagens começando com `//` ele ignora
(conversa entre vocês). Para falar com o mestre fora da história, comece com `(fora do jogo)`.

## Voz
A voz padrão é a `pt-BR-AntonioNeural` (grave, boa para terror), um pouco mais lenta e grave.
Dá para trocar no `.env`:

```
VOZ_MESTRE=pt-BR-AntonioNeural   # ou pt-BR-FranciscaNeural, pt-BR-ThalitaMultilingualNeural
VOZ_VELOCIDADE=-5%
VOZ_TOM=-8Hz
```

A linha de regras (🎲) aparece no texto e não é lida em voz alta. Hoje o mestre **fala**, mas ainda
não **ouve**: os jogadores escrevem as ações no chat.

## Outras opções do `.env`
- `CLAUDE_MODEL` (padrão `claude-opus-5-5`) e `CLAUDE_EFFORT` (`low`, `medium`, `high`): use `high` para um mestre mais cuidadoso, ou `low` se quiser respostas mais rápidas e baratas.
- `ESPERA_SEGUNDOS`: quanto tempo o mestre espera juntando mensagens (padrão 6).
