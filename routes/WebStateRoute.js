import express from 'express';
const router = express.Router();

import {
    getSingleState,
    getAllStates,
    createState
} from '../controllers/WebStateController.js';



router.route('/').get(getAllStates).post(createState)
router.route('/:id').get(getSingleState)


export default router;
