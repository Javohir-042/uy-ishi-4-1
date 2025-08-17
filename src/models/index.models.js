import sequelize  from "../db/index.js";
import { DataTypes } from "sequelize";

const Nomer = sequelize.define('userlar', {
    user_name: { type: DataTypes.STRING, allowNull: false },
    chatId:     { type: DataTypes.STRING },
    nomer:      { type: DataTypes.STRING }
})  

export default Nomer;