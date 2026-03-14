import { Client, GatewayIntentBits } from 'discord.js';
import fs from 'fs';

console.log("Starting bot");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const counterFile = "counter.txt";

function getNextNumber() {
  let num = 0;

  if (fs.existsSync(counterFile)) {
    num = parseInt(fs.readFileSync(counterFile));
  }

  num += 1;
  fs.writeFileSync(counterFile, num.toString());

  return String(num).padStart(3, '0');
}

client.once('clientReady', () => {
  console.log(`Bot online: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {

  if (message.author.bot) return;

  if (message.content === "!reconpanel") {

    await message.channel.send({
      content:
`RECONNAISSANCE SUBMISSION PORTAL

Press the button below to create a reconnaissance report document.

After completing the document, paste the document link in this channel.`,
      components: [
        {
          type: 1,
          components: [
            {
              type: 2,
              label: "CLICK HERE",
              style: 5,
              url: "https://docs.google.com/document/d/1oFRTVWL5b1wGA-dY_n2su1Pu0h_DAhAGNFtZFwPXfFc/copy"
            }
          ]
        }
      ]
    });

  }

  if (message.content.startsWith("https://docs.google.com/document")) {

    const forum = message.guild.channels.cache.get("1481724875562291230");

    const number = getNextNumber();

    await forum.threads.create({
      name: `RECONNAISSANCE FILE #${number}`,
      message: {
        content:
`Reconnaissance Report Submitted

Agent: ${message.author}

Document:
${message.content}`
      }
    });

  }

});

client.login(process.env.MTQ4MTM2OTQwODUwMzk0MzE2OA.GV5fr7.Kw-wjdZ5oQuQdJJ-NiOEtO5iEpGZFUS2r5mucg);