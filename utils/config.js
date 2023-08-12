import nodemailer from 'nodemailer'

export const noreplyTransport = nodemailer.createTransport({
    port: 587,
    host: 'smtp-relay.brevo.com',
    secure: false,
    auth: {
        user: 'nemale6857@hebeer.com',
        pass: 'xsmtpsib-17ab387fe2b9afdc1a7b71e76463959bedbe056e153bad22eb2025713afaed38-q25VzNSkjwrUJcG9',
    },
})

// export const noreplyTransport = nodemailer.createTransport({
//     port: process.env.EMAIL_PORT,
//     host: process.env.EMAIL_HOST,
//     secure: false,
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//     },
// })

// export const noreplyTransport = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//         user: "sewogoodness111@gmail.com",
//         pass: "xbqtzbwnbmftuurv"
//     },
// })


