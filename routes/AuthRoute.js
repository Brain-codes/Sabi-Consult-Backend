import express from 'express';
const router = express.Router();

import {
    Login,
    register,
    resetPassword,
    changePassword,
    getUserData,
    getUserTransactions
} from '../controllers/AuthController.js';

router.route('/login').post(Login);
router.route('/register').post(register);
router.route('/reset').post(resetPassword).put(changePassword)
router.route('/getuserdata').post(getUserData)
router.route('/gettransactions').post(getUserTransactions)

export default router;
