import Courses from "../models/Courses.js";
import StatusCodes from "http-status-codes";
import { contactEmail, sendEmail } from "../utils/sendMail.js";

function getCoursesArray(array) {
  let resultArray = [];
  for (let i = 0; i < array.length; i++) {
    resultArray.push({
      courseName: array[i].courseName,
      courseStartDate: array[i].courseStartDate,
      courseEndDate: array[i].courseEndDate,
      aboutCourse: array[i].aboutCourse,
      courseView: array[i].courseView,
      coursePrice: array[i].coursePrice,
      otherDetails: array[i].otherDetails,
      id: array[i]._id,
    });
  }
  return resultArray;
}

// Function to create course
const applyCourse = async (req, res) => {
  await sendEmail(req.body, "New Course Application");
  return res
    .status(StatusCodes.OK)
    .json({ success: true, message: "Application Submitted!" });
};

// Function for contact form
const contactForm = async (req, res) => {
  await contactEmail(req.body, "Contact Form Submission");
  return res
    .status(StatusCodes.OK)
    .json({ success: true, message: "Message Sent!" });
};

// Function to create course
const createCourse = async (req, res) => {
  const course = await Courses.create(req.body);
  return res.status(StatusCodes.CREATED).json({
    success: true,
    message: "Created Sucessfully",
    data: getCoursesArray([course])[0],
  });
};

//Function to get all Courses
const getAllCourses = async (req, res) => {
  const courses = await Courses.find();
  res
    .status(StatusCodes.OK)
    .json({ success: true, data: getCoursesArray(courses) });
};
//Function to get one Courses
const getSingleCourse = async (req, res) => {
  const course = await Courses.findOne({ _id: req.params.id });
  res
    .status(StatusCodes.OK)
    .json({ success: true, data: getCoursesArray([course])[0] });
};

const updateCourse = async (req, res) => {
  const updatedCourse = req.body;
  const course = await Courses.findByIdAndUpdate(
    { _id: req.params.id },
    { $set: updatedCourse },
    {
      new: true,
    }
  );

  return res
    .status(StatusCodes.OK)
    .json({ success: true, data: getCoursesArray([course])[0] });
};

const deleteCourse = async (req, res) => {
  const course = await Courses.findOneAndDelete({ _id: req.params.id });
  if (!course) {
    return res
      .status(200)
      .json({ success: false, message: "Course Does Not Exist" });
  }
  return res
    .status(StatusCodes.ACCEPTED)
    .json({ success: true, message: "course deleted sucessfully" });
};

export {
  createCourse,
  getAllCourses,
  getSingleCourse,
  deleteCourse,
  updateCourse,
  applyCourse,
  contactForm,
};
