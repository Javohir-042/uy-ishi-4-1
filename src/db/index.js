import { Sequelize } from "sequelize";

import config from "../config/index.js";
const { PG_DB, PG_PASS, PG_USER } = config.db
const sequelize = new Sequelize(

    PG_DB, PG_USER, PG_PASS,
    {
        host: String(process.env.PG_HOST),
        dialect: 'postgres',
        port: Number(process.env.PG_PORT),
        logging: false
    }
)

export default sequelize;