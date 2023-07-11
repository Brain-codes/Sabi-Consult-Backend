import Courses from '../models/Courses.js';
import StatusCodes from 'http-status-codes';


// Function to create course
const createCourse = async (req, res) => {
    const course = await Courses.create(req.body)
    return res.status(StatusCodes.CREATED).json({ success: true, message: 'Created Sucessfully', data: course })
};

//Function to get all Courses
const getAllCourses = async (req, res) => {
    const courses = await Courses.find();
    res.status(StatusCodes.OK).json({ success: true, data: courses });
};


const updateCourse = async (req, res) => {
    const { courseId, updatedCourse } = req.body

    const course = await Courses.findOneAndUpdate(
        { _id: courseId, updatedCourse },
        { new: true })

    return res.status(StatusCodes.OK).json({ success: true, data: course });
};

const deleteCourse = async (req, res) => {
    const course = await Course.findOneAndDelete({ _id: req.body.id })
    if (!course) {
        return res.status(200).json({ success: false, message: "Course Does Not Exist" })
    }
    return res.status(StatusCodes.ACCEPTED).json({ success: true, message: 'course deleted sucessfully' })

}


export {
    createCourse,
    getAllCourses,
    deleteCourse,
    updateCourse
};
