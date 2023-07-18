import Auth from '../models/Auth.js';
import bcrypt from 'bcryptjs'
import createTokenUser from '../utils/createTokenUser.js';
import { StatusCodes } from 'http-status-codes'
// Import the Nodemailer library
import nodemailer from 'nodemailer';
import { createJWT } from '../utils/jwt.js';


// Create a transporter using your email service's SMTP settings
let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.USER || "sewogoodness111@gmail.com",
        pass: process.env.PASS || "xbqtzbwnbmftuurv",
    },
});


// Define the email message
let message = {
    from: 'Sabi_Consult',
    to: '',
    subject: '',
    text: ``
};



// function to generate random passwords
function generatePassword() {
    const length = 6;
    const characters = '0123456789';

    let password = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    return password;
}



// Controller that handles register functionality
const register = async (req, res) => {
    const { email } = req.body

    const emailAlreadyExists = await Auth.findOne({ email })
    if (emailAlreadyExists) {
        return res.status(StatusCodes.OK).json({ success: false, message: "Email already exists" })
    }
    const user = await Auth.create(req.body)
    const tokenUser = createTokenUser(user)
    const token = createJWT({ payload: tokenUser })
    return res.status(StatusCodes.CREATED).json({ success: true, message: 'Register Sucessfully', data: { ...tokenUser, token } })
}


// controller that handles login function
const Login = async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(StatusCodes.OK).json({ success: false, message: "please provide both email and password" })
    }

    const user = await Auth.findOne({ email })

    if (!user) {
        return res.status(StatusCodes.OK).json({ success: false, message: "Invalid email" })
    }
    const isPasswordCorrect = await user.comparePassword(password)
    if (!isPasswordCorrect) {
        return res.status(StatusCodes.OK).json({ success: false, message: "Invalid password" })
    }
    const tokenUser = createTokenUser(user)
    const token = createJWT({ payload: tokenUser })
    return res.status(StatusCodes.OK).json({ success: true, message: "Login Succesfull", data: { ...tokenUser, token } })
}


// controller that handles password reset
const resetPassword = async (req, res) => {
    const { email } = req.body
    const generatedPass = generatePassword();

    const emailAlreadyExists = await Auth.findOne({ email })
    if (!emailAlreadyExists) {
        return res.status(StatusCodes.OK).json({ success: false, message: "Account dose not exist!" })
    }

    const salt = await bcrypt.genSalt(10)
    const newPassword = await bcrypt.hash(generatedPass, salt)

    await Auth.findOneAndUpdate(
        { email },
        { $set: { 'password': newPassword } },
        { new: true })

    message.to = email
    message.subject = 'Notification of password reset!'
    message.text = `A password reset request has been made on your account, your new password is ${generatedPass}.`


    // Send the email message
    transporter.sendMail(message, (error, info) => {
        if (error) {
            return res.status(StatusCodes.OK).json({ success: false, message: error.message })
        }
        return res.status(StatusCodes.OK).json({ success: true, message: "Check mail for reset request!" })
    });

}



export {
    Login,
    register,
    resetPassword
};
