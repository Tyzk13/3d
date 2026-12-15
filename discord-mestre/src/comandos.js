// Definição dos comandos de barra (/mesa, /ficha, /rolar, /teste, /voz).
import { SlashCommandBuilder } from "discord.js";

const atributo = (o, nome, desc) =>
  o.setName(nome).setDescription(desc).setMinValue(0).setMaxValue(5).setRequired(true);

export const COMANDOS = [
  new SlashCommandBuilder()
    .setName("mesa")
    .setDescription("Controla a mesa de RPG deste canal")
    .addSubcommand((s) =>
      s
        .setName("iniciar")
        .setDescription("Começa uma nova campanha neste canal")
        .addStringOption((o) => o.setName("tema").setDescription("Aventura do livro ou ideia (ex.: a aventura do livro)"))
        .addStringOption((o) => o.setName("tom").setDescription("Ex.: terror pesado, mais investigação, mais ação"))
        .addStringOption((o) =>
          o
            .setName("modo")
            .setDescription("Quem são os personagens (padrão: mundanos)")
            .addChoices(
              { name: "Mundanos (pessoas comuns)", value: "mundano" },
              { name: "Agentes da Ordem", value: "agentes" },
            ),
        ),
    )
    .addSubcommand((s) => s.setName("pausar").setDescription("O mestre para de responder às mensagens"))
    .addSubcommand((s) => s.setName("retomar").setDescription("O mestre volta a responder e resume onde pararam"))
    .addSubcommand((s) => s.setName("apagar").setDescription("Apaga a campanha deste canal (sem volta)"))
    .addSubcommand((s) => s.setName("material").setDescription("Mostra quais livros/regras o mestre está usando")),
  new SlashCommandBuilder()
    .setName("ficha")
    .setDescription("Fichas de personagem")
    .addSubcommand((s) =>
      s
        .setName("criar")
        .setDescription("Cria (ou refaz) a ficha do seu personagem")
        .addStringOption((o) => o.setName("nome").setDescription("Nome do personagem").setRequired(true))
        .addStringOption((o) =>
          o
            .setName("classe")
            .setDescription("Classe")
            .setRequired(true)
            .addChoices(
              { name: "Mundano (pessoa comum)", value: "Mundano" },
              { name: "Combatente", value: "Combatente" },
              { name: "Especialista", value: "Especialista" },
              { name: "Ocultista", value: "Ocultista" },
            ),
        )
        .addIntegerOption((o) => atributo(o, "agi", "Agilidade"))
        .addIntegerOption((o) => atributo(o, "for", "Força"))
        .addIntegerOption((o) => atributo(o, "int", "Intelecto"))
        .addIntegerOption((o) => atributo(o, "pre", "Presença"))
        .addIntegerOption((o) => atributo(o, "vig", "Vigor"))
        .addStringOption((o) => o.setName("origem").setDescription("Origem (ex.: Acadêmico, Policial)"))
        .addStringOption((o) =>
          o.setName("pericias").setDescription("Perícias treinadas separadas por vírgula"),
        )
        .addStringOption((o) => o.setName("profissao").setDescription("Quem o personagem é na vida (ex.: estudante, taxista)"))
        .addIntegerOption((o) => o.setName("pv").setDescription("PV máximo (se quiser usar o valor do livro)").setMinValue(1))
        .addIntegerOption((o) => o.setName("pe").setDescription("PE máximo (se quiser usar o valor do livro)").setMinValue(0))
        .addIntegerOption((o) => o.setName("san").setDescription("SAN máxima (se quiser usar o valor do livro)").setMinValue(1)),
    )
    .addSubcommand((s) =>
      s
        .setName("ver")
        .setDescription("Mostra uma ficha")
        .addUserOption((o) => o.setName("jogador").setDescription("De quem (padrão: você)")),
    )
    .addSubcommand((s) => s.setName("todas").setDescription("Mostra as fichas de todo o grupo")),
  new SlashCommandBuilder()
    .setName("rolar")
    .setDescription("Rola dados (ex.: 2d6+3)")
    .addStringOption((o) => o.setName("dados").setDescription("Expressão, ex.: 1d20+5").setRequired(true)),
  new SlashCommandBuilder()
    .setName("teste")
    .setDescription("Teste de Ordem Paranormal: d20 por ponto de atributo, pega o maior")
    .addIntegerOption((o) => o.setName("atributo").setDescription("Valor do atributo").setMinValue(0).setMaxValue(10).setRequired(true))
    .addIntegerOption((o) => o.setName("bonus").setDescription("Bônus (treinado +5, veterano +10...)"))
    .addIntegerOption((o) => o.setName("dt").setDescription("Dificuldade"))
    .addStringOption((o) => o.setName("pericia").setDescription("Nome da perícia, para o mestre saber")),
  new SlashCommandBuilder()
    .setName("voz")
    .setDescription("Voz do mestre")
    .addSubcommand((s) => s.setName("entrar").setDescription("O mestre entra no seu canal de voz e narra falando"))
    .addSubcommand((s) => s.setName("sair").setDescription("O mestre sai do canal de voz"))
    .addSubcommand((s) => s.setName("calar").setDescription("Interrompe a fala atual")),
].map((c) => c.toJSON());
