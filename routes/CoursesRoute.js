import express from 'express';
const router = express.Router();

import {
    createCourse,
    getAllCourses,
    deleteCourse,
    updateCourse
} from '../controllers/CoursesController.js';

router.route('/').post(createCourse).get(getAllCourses).put(updateCourse).delete(deleteCourse);

export default router;
