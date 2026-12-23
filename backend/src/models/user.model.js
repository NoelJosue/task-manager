import sequelize from 'sequelize';
import db from '../database/connection.js';

const UserModel = db.define('users', {
    id: {
        type: sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
    },
    username: {
        type: sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    name: {
        type: sequelize.STRING,
        allowNull: false,
    },
    surname: {
        type: sequelize.STRING
    },
    password: {
        type: sequelize.STRING,
        allowNull: false,
    },
});

export default UserModel;
