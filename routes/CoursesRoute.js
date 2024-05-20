import express from 'express';
const router = express.Router();

import {
    createCourse,
    getAllCourses,
    getSingleCourse,
    deleteCourse,
    updateCourse,
    applyCourse,
    contactForm
} from '../controllers/CoursesController.js';
import { authenticateUser } from '../middleware/authentication.js';

router.route('/').post(authenticateUser, createCourse).get(getAllCourses)
router.route('/apply').post(applyCourse)
router.route('/contact').post(contactForm)
router.route('/:id').get(getSingleCourse).delete(authenticateUser, deleteCourse).put(authenticateUser, updateCourse)

export default router;
