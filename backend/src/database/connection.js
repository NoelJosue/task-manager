import Sequelize from 'sequelize';

class DB {
    constructor() {
        const db = {
            user: process.env.DB_USER,
            host: process.env.DB_HOST,
            post: process.env.DB_PORT,
            database: process.env.DB_NAME,
            password: process.env.DB_PASSWORD
        }
        this.sequelize = new Sequelize(db.database, db.user, db.password, {
            host: db.host,
            dialect: 'mysql'
        });
    }
}

export default new DB().sequelize;
