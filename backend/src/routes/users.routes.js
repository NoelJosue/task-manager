/**
 * @file    users.routes.js
 * @brief   Define the HTTP authentication routes.
 * @details This module configures an Express router to expose registration 
 *          and login endpoints. Requests are delegated to the corresponding
 *          methods in UserController.
 */
import express from 'express';

import UserController from '../controllers/user.controller.js';

const router = express.Router();

/**
 * @brief   Register a new user.
 * @details It exposes the HTTP POST /register route and delegates 
 *          processing to UserController.sign_up.
 * @see     UserController.sign_up
 */
router.post('/register', UserController.sign_up);

/**
 * @brief   Initiate a user session.
 * @details It exposes the HTTP POST /login route and delegates 
 *          processing to UserController.sign_in.
 * @see     UserController.sign_in
 */
router.post('/login', UserController.sign_in);

export default router;
