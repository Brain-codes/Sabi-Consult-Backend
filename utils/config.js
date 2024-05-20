import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const emailService = process.env.EMAIL_SERVICE;
export const noreplyTransport = nodemailer.createTransport(
  emailService
    ? {
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      }
    : {
        port: process.env.EMAIL_PORT,
        host: process.env.EMAIL_HOST,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      }
);
