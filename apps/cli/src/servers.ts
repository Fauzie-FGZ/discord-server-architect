import { writeFile } from "node:fs/promises";
import { Client, GatewayIntentBits, PermissionFlagsBits } from "discord.js";
import type { ServerInfo } from "@dsa/shared";

const token = process.env.DISCORD_BOT_TOKEN;
if (!token) throw new Error("Isi DISCORD_BOT_TOKEN di file .env");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.once("ready", async () => {
  try {
    const servers: ServerInfo[] = await Promise.all(client.guilds.cache.map(async (g) => {
      const me = await g.members.fetchMe();
      return {
        id: g.id, name: g.name, memberCount: g.memberCount,
        canManage: me.permissions.has([PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageRoles]),
      };
    }));
    await writeFile("../../servers.json", JSON.stringify(servers, null, 2));
    console.table(servers);
    console.log("Tersimpan di servers.json");
  } finally {
    await client.destroy();
  }
});
await client.login(token);
