import mongoose from 'mongoose';


const CoursesSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true,
    },
    courseStartDate: {
        type: String,
        required: true,
    },
    courseEndDate: {
        type: String,
        required: true,
    },
    aboutCourse: {
        type: String,
        required: true,
    },
    courseView: {
        type: String,
        required: true,
    },
    coursePrice: {
        type: String,
        required: true,
    },
    otherDetails: {
        type: String,
        required: true,
    }
});


export default mongoose.model('Courses', CoursesSchema);
