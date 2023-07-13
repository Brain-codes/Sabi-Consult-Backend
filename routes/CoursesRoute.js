import express from 'express';
const router = express.Router();

import {
    createCourse,
    getAllCourses,
    deleteCourse,
    updateCourse
} from '../controllers/CoursesController.js';

router.route('/').post(createCourse).get(getAllCourses)
router.route('/:id').delete(deleteCourse).put(updateCourse)

export default router;
