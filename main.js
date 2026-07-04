import TelegramBot from "node-telegram-bot-api";
const token = "8640781877:AAEOU4QzscZ6pbYs2iine2cOA2T1LaOdhnQ";
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {    
    bot.sendMessage(
        msg.chat.id,
        `Assalomu alaykum, ${msg.from.first_name}! 👋`
    );
});

bot.on("message", (msg) => {
    if (msg.text === "Salom") {
        bot.sendMessage(msg.chat.id, "Salom! Qalaysiz?");
    }
});

console.log("Bot ishga tushdi!");