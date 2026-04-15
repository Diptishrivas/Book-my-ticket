import  nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.example.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

 const sendEmail = async (to, subject, text) => {
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject,
        text,

    })
 }

 const sendVerificationEmail = async (email, token) => {
       await transporter.sendMail({
        from: `${process.env.SMTP_FROM_EMAIL}`,
        to: email,
        subject: "Email Verification",
        html: `<p>Click <a href="${process.env.FRONTEND_URL}/verify-email?token=${token}">here</a> to verify your email.</p>`
       })
 }

 export default { sendEmail, sendVerificationEmail};