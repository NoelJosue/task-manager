import sequelize from 'sequelize';
import db from '../database/connection.js';

const ProjectModel = db.define('projects', {
    id: {
        type: sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
    },
    title: {
        type: sequelize.STRING,
        allowNull: false,
    },
    description: {
        type: sequelize.STRING,
        allowNull: false,
    },
    ownerId: {
        type: sequelize.INTEGER,
        allowNull: false,
    },
});

export default ProjectModel;
