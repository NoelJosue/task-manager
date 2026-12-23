import jsonResponse from '../config/jsonResponse.js';
import UserModel from '../models/user.model.js';

import bcrypt from 'bcrypt';

class UserController {
    constructor() {
        
    }
    
    async sign_up(request, response) {
        const { username, name, surname, password } = request.body;
        
        if (!username || !name || !surname || !password) {
            return response.status(400).json(jsonResponse(400, {
                error: 'Fields Are Required',
            }));
        }
        
        const password_hash = await bcrypt.hash(password, 12);
        
        try {
            const user = await UserModel.findAll({ where: { username } });
            if (!user.length) {
                const new_user = await UserModel.create({
                    username: username, 
                    name: name, 
                    surname: surname, 
                    password: password_hash, 
                });
                if (new_user) {
                    return response.status(200).json(jsonResponse(200, {
                        message: 'User Created Successfully',
                    }));
                }
            } else {
                return response.status(409).json(jsonResponse(409, {
                    error: 'User Already Exists'
                }));
            }
        } catch (error) {
            console.log(error);
            return response.status(500).json(jsonResponse(500, {
                error: 'Internal Server Error',
            }));
        }
    }
    
    async sign_in(request, response) {
        
    }
}

export default new UserController();
