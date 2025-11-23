const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

const TOKEN = '8183299435:AAG3oOBBiH_wyOcBbij1765HY43yOTu1QBY';
const bot = new TelegramBot(TOKEN, { polling: true });

// Получение курсов валют
async function getRates() {
    try {
        const response = await axios.get('https://api.exchangerate-api.com/v4/latest/AMD');
        const rates = response.data.rates;
        
        return {
            usd: (1 / rates.USD).toFixed(2),
            rub: (1 / rates.RUB).toFixed(2)
        };
    } catch (error) {
        // Резервные значения при ошибке
        return {
            usd: '390.50',
            rub: '4.20'
        };
    }
}

// Обработчик команды /start
bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;
    
    const rates = await getRates();
    
    const message = `
💱 Курсы валют:

🇺🇸 1 USD = ${rates.usd} AMD
🇷🇺 1 RUB = ${rates.rub} AMD
    `.trim();
    
    bot.sendMessage(chatId, message);
});