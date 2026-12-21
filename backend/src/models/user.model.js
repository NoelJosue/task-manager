import sequelize from 'sequelize';
import db from '../database/connection.js';
import ProjectModel from './project.model.js';

const UserModel = db.define('users', {
    id: {
        type: sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
    },
    name: {
        type: sequelize.STRING,
        allowNull: false,
    },
    email: {
        type: sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: sequelize.STRING,
        allowNull: false,
    },
});

UserModel.hasMany(ProjectModel, {
    foreignKey: 'ownerId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
});

ProjectModel.belongsTo(UserModel, {
    foreignKey: 'ownerId',
});

export default UserModel;
