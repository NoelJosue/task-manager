import db from '../database/connection.js';
import UserModel from '../models/user.model.js';

class UserController {
    constructor() {
        
    }
    
    async sign_up(request, response) {
        const { name, email, password } = request.body;
        
        if (!name || !email || !password) {
            return response.status(400).send({ status: 'Fields Are Required' });
        }
        
        try {
            const user = await UserModel.create({ name, email, password });
            if (user) {
                return response.status(200).send({ status: 'User Created Successfully' });
            }
        } catch (error) {
            return response.status(500).send({ status: 'Internal Server Error' });
        }
        
    }
    
    sign_in(request, response) {
        
    }
}

export default new UserController();
