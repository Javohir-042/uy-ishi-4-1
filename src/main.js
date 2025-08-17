import { Telegraf, Markup } from "telegraf";
import config from "./config/index.js";
import UserModel from './models/index.models.js';
import sequelize from "./db/index.js";
// console.log(config.bot.token);
await sequelize.authenticate();
await sequelize.sync({ alter: true })

const create = async (user_name, chatId, nomer) => {
    const exists = await UserModel.findOne({ where: { nomer } })
    if (!exists) {
        const newUser = await UserModel.create({ user_name, chatId, nomer })
        console.log(newUser);
    }

}

const bot = new Telegraf(config.bot.token)
bot.start((ctx) => {

    ctx.reply('Telefon raqamingizni yuboring',
        Markup.keyboard([
            [Markup.button.contactRequest('Nomerimni yuborish')]
        ]).resize().oneTime()
    )
})

bot.on('contact', async (ctx) => {
    console.log(ctx.contact);

    await create(ctx.from.username, ctx.from.id, ctx.message.contact.phone_number)
    ctx.reply('Telefon nomer olindi 😂🫡',
        Markup.keyboard([
            ['menyu', 'chiqish']
        ]).resize().oneTime()
    )
});


bot.hears('menyu', (ctx) => {
    ctx.reply('Mahsulotlar royhati',
        Markup.inlineKeyboard([
            [Markup.button.callback("Qanot => 7000", "qanot1")],
            [Markup.button.callback("Qanot 8ta => 56000", "qanot8")],
            [Markup.button.callback("Qanot 18ta => 126000", "qanot18")],
            [Markup.button.callback("Coca Cola => 10000", "cola")],
            [Markup.button.callback("Sous => 4000", "sous")]
        ])
    )
});


bot.action(['qanot1', 'qanot8', "qanot18", 'cola', 'sous'], (ctx) => {
    ctx.answerCbQuery('Ishladi')
    return ctx.reply('Ishladi')

})

bot.launch();

console.log('ishladi');
