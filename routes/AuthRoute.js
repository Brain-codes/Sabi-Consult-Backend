import express from 'express';
const router = express.Router();

import {
    Login,
    register,
    resetPassword
} from '../controllers/AuthController.js';

router.route('/login').post(Login);
router.route('/register').post(register);
router.route('/reset').post(resetPassword)

export default router;
