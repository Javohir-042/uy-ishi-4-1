import { config } from "dotenv";
config();

export default {
    bot: {
        token: String(process.env.TOKEN)
    },

    db: {
        PG_DB: String(process.env.PG_DB),
        PG_PASS: String(process.env.PG_PASS),
        PG_USER: String(process.env.PG_USER),
    }
}