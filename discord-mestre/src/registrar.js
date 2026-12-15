// Registra os comandos de barra no Discord. Rode uma vez (e de novo se mudar os comandos):
//   npm run registrar
import "dotenv/config";
import { REST, Routes } from "discord.js";
import { COMANDOS } from "./comandos.js";

const { DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) {
  console.error("Preencha DISCORD_TOKEN e DISCORD_CLIENT_ID no arquivo .env");
  process.exit(1);
}

const rest = new REST().setToken(DISCORD_TOKEN);
const rota = DISCORD_GUILD_ID
  ? Routes.applicationGuildCommands(DISCORD_CLIENT_ID, DISCORD_GUILD_ID)
  : Routes.applicationCommands(DISCORD_CLIENT_ID);

await rest.put(rota, { body: COMANDOS });
console.log(
  `${COMANDOS.length} comandos registrados ${DISCORD_GUILD_ID ? "no servidor" : "globalmente (pode levar até 1 hora para aparecer)"}.`,
);
