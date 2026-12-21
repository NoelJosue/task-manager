/**
 * @file    auth.routes.js
 * @brief   Define the HTTP authentication routes.
 * @details This module configures an Express router to expose registration 
 *          and login endpoints. Requests are delegated to the corresponding
 *          methods in AuthController.
 */
import express from 'express';

import AuthController from '../controllers/auth.controller.js';

const router = express.Router();

/**
 * @brief   Register a new user.
 * @details It exposes the HTTP POST /register route and delegates 
 *          processing to AuthController.sign_up.
 * @see     AuthController.sign_up
 */
router.post('/register', AuthController.sign_up);

/**
 * @brief   Initiate a user session.
 * @details It exposes the HTTP POST /login route and delegates 
 *          processing to AuthController.sign_in.
 * @see     AuthController.sign_in
 */
router.post('/login', AuthController.sign_in);

export default router;
