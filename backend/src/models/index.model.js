import db from '../database/connection.js';
import UserModel from './user.model.js';
import TokenModel from './token.model.js';
import ProjectModel from './project.model.js';

UserModel.hasMany(ProjectModel, {
    foreignKey: 'ownerId',
});

ProjectModel.belongsTo(UserModel, {
    foreignKey: 'ownerId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
});

UserModel.hasOne(TokenModel, {
    foreignKey: 'token_id',
});

TokenModel.belongsTo(UserModel, {
    foreignKey: 'token_id',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
});

async function database() {
    await db.authenticate();
    await db.sync();
    console.log('Connected to database');
}

export default database;
