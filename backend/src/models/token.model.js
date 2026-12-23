import sequelize from "sequelize";
import db from '../database/connection.js';

const TokenModel = db.define('tokens', {
    id: {
        type: sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
    },
    token: {
        type: sequelize.STRING,
        allowNull: false,
    },
});

export default TokenModel;
