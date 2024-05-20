import { noreplyTransport } from "./config.js";
import dotenv from "dotenv";
dotenv.config();

const html = (name, email, number, courseData) => {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;200;300;400;500;600;700;800;900&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
      crossorigin="anonymous"
      referrerpolicy="no-referrer"
    />
    <title>Document</title>
  </head>
  <body style="font-family: 'Outfit', sans-serif">
    <style>
      * {
        padding: 0;
        margin: 0;
        box-sizing: border-box;
      }
    </style>
    <div style="background-color: white">
      <div
        style="
          background-color: #092b2e;
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: start;
        "
      >
        <img
          src="https://sabiconsulting.netlify.app/assets/about_logo-2d1bd883.png"
          alt=""
          width="60"
        />
      </div>
      <div style="padding: 20px">
        <h5 style="font-size: 24px; color: #161616">New Course Application!</h5>
        <br />
        <br />

        <h6 style="font-size: 14px; color: #848484; font-weight: 400">
          Hi SABI
        </h6>
        <br />
        <br />

        <div style="font-size: 14px; color: #1a2028; font-weight: 400">
          <p style="margin-bottom: 5px">
            <strong>${name}</strong> just signed up for a new course
            named
            <strong> ${courseData.courseName}. </strong>
          </p>
          <p>
            If you are finding it difficult to know which course this is, click
            <a href="https://www.sabiconsulting.org/courses/${courseData?.courseid}">here</a>
            to view course details
          </p>
          <br />
          <br />
          <p>
            Other details of the new applicant of the course details as follows:
          </p>
          <br />
          <br />
          <p style="margin-bottom: 5px">
            Full Name:
            <span style="color: #848484; margin-left: 10px"
              >${name}
            </span>
          </p>
          <p style="margin-bottom: 5px">
            Number:
            <span style="color: #848484; margin-left: 10px"
              >${number}
            </span>
          </p>
          <p style="margin-bottom: 5px">
            Email Address:
            <span style="color: #848484; margin-left: 10px">
              <a href="mailto:${email}" style="color: #848484"
                >${email}</a
              >
            </span>
          </p>
          <p style="margin-bottom: 5px">
            Course Name:
            <span style="color: #848484; margin-left: 10px"
              >${courseData.courseName}
            </span>
          </p>
          <p style="margin-bottom: 5px">
            Course Type:
            <span style="color: #848484; margin-left: 10px">${courseData.courseType}</span>
          </p>
        </div>
        <br />
        <div style="font-size: 14px; color: #1a2028; font-weight: 400">
          <p>
            If you have any questions or need assistance, please don't hesitate
            to reach out to the developement team.
          </p>
          <br />
          <br />
          <p>Greetings</p>
          <p style="font-weight: 700">The Developement Team</p>
        </div>
      </div>
    </div>
    <div
      style="
        background-color: #092b2e;
        padding: 20px 20px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: start;
        font-family: 'Outfit', sans-serif;
      "
    >
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 10px;
        "
      >
        <i class="fa-brands fa-square-facebook" style="color: #848484"></i>
        <i
          class="fa-brands fa-twitter"
          style="color: #848484; margin: 0px 10px"
        ></i>
        <i class="fa-brands fa-instagram" style="color: #848484"></i>
      </div>
      <p
        style="
          font-weight: 400;
          font-size: 12px;
          color: #848484;
          margin-bottom: 0px;
        "
      >
        2023 Sabi Consult. All Rights Reserved
      </p>
    </div>
  </body>
</html>
`;
};
const contactHtml = (name, email, message) => {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;200;300;400;500;600;700;800;900&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
      crossorigin="anonymous"
      referrerpolicy="no-referrer"
    />
    <title>Document</title>
  </head>
  <body style="font-family: 'Outfit', sans-serif">
    <style>
      * {
        padding: 0;
        margin: 0;
        box-sizing: border-box;
      }
    </style>
    <div style="background-color: white">
      <div
        style="
          background-color: #092b2e;
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: start;
        "
      >
        <img
          src="https://sabiconsulting.netlify.app/assets/about_logo-2d1bd883.png"
          alt=""
          width="60"
        />
      </div>
      <div style="padding: 20px">
        <h5 style="font-size: 24px; color: #161616">New Contact Submission!</h5>
        <br />
        <br />

        <h6 style="font-size: 14px; color: #848484; font-weight: 400">
          Hi SABI
        </h6>
        <br />
        <br />

        <div style="font-size: 14px; color: #1a2028; font-weight: 400">
          <p style="margin-bottom: 5px">
            <strong>You recevied a new form submission!
         
          </p>
       
          <br />
          <br />
          <p>
            Other details of the submission are as follows:
          </p>
          <br />
          <br />
          <p style="margin-bottom: 5px">
            Full Name:
            <span style="color: #848484; margin-left: 10px"
              >${name}
            </span>
          </p>
        
          <p style="margin-bottom: 5px">
            Email Address:
            <span style="color: #848484; margin-left: 10px">
              <a href="mailto:${email}" style="color: #848484"
                >${email}</a
              >
            </span>
          </p>
          <p style="margin-bottom: 5px">
            Message:
            <span style="color: #848484; margin-left: 10px"
              >${message}
            </span>
          </p>
        
        </div>
        <br />
        <div style="font-size: 14px; color: #1a2028; font-weight: 400">
          <p>
            If you have any questions or need assistance, please don't hesitate
            to reach out to the developement team.
          </p>
          <br />
          <br />
          <p>Greetings</p>
          <p style="font-weight: 700">The Developement Team</p>
        </div>
      </div>
    </div>
    <div
      style="
        background-color: #092b2e;
        padding: 20px 20px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: start;
        font-family: 'Outfit', sans-serif;
      "
    >
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 10px;
        "
      >
        <i class="fa-brands fa-square-facebook" style="color: #848484"></i>
        <i
          class="fa-brands fa-twitter"
          style="color: #848484; margin: 0px 10px"
        ></i>
        <i class="fa-brands fa-instagram" style="color: #848484"></i>
      </div>
      <p
        style="
          font-weight: 400;
          font-size: 12px;
          color: #848484;
          margin-bottom: 0px;
        "
      >
        2023 Sabi Consult. All Rights Reserved
      </p>
    </div>
  </body>
</html>
`;
};

export const sendEmail = async (req, subject) => {
  const { fullName, email, number, courseData } = req;
  let mailOptions = {
    from: "Sabi Consult no-reply@sabiconsult.com",
    to: process.env.EMAIL_RECEIVER,
    subject: subject,
    html: html(fullName, email, number, courseData),
  };

  try {
    await noreplyTransport.sendMail(mailOptions);
  } catch (err) {
    return;
  }
};

export const contactEmail = async (req, subject) => {
  const { fullName, email, message } = req;
  let mailOptions = {
    from: "Contact Submission no-reply@sabiconsult.com",
    // to: "sewogoodness111@gmail.com",
    to: process.env.EMAIL_RECEIVER,
    subject: subject,
    html: contactHtml(fullName, email, message),
  };

  try {
    await noreplyTransport.sendMail(mailOptions);
  } catch (err) {
    console.log(err);
    return err;
  }
};
