import express from 'express';

import users_routes from './src/routes/users.routes.js';
import db from './src/database/connection.js';

const PORT = process.env.BACK_PORT || 5000;
const app = express();

app.use(express.json());

app.use('/auth', users_routes);

async function database() {
    try {
        await db.sync();
        console.log('Connected to database');
    } catch (error) {
        console.log('An error has been ocurred');
        console.log(error);
    }
}

app.listen(PORT, () => {
    database();
    console.log(`Server is running on http://localhost:${PORT}`);
});
