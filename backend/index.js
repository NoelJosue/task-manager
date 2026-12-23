import express from 'express';
import cors from 'cors';

import user_route from './src/routes/user.route.js';
import database from './src/models/index.model.js';

const PORT = process.env.BACK_PORT || 5000;
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());

app.use('/auth', user_route);

try {
    await database();
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
} catch (error) {
    console.log('An error has been ocurred');
    console.error(error);
}
