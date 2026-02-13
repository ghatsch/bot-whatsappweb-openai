const { Client: WhatsAppClient } = require("whatsapp-web.js");
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: "",
});

const client = new WhatsAppClient({
  puppeteer: {
    headless: false,
  },
});

client.on("message", async (msg) => {
  const chatOpenAi = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: msg.body }],
  });

  msg.reply(chatOpenAi.choices[0].message.content);
});

client.initialize();
