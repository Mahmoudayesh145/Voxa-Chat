const nodemailer = require('nodemailer');
const { getWelcomeEmailTemplate } = require('./email_Template.js');

const createTransport = () => {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, 
    auth: {
      user: process.env.SMTP_USER, 
      pass: process.env.SMTP_PASS, 
    },
  });
};

const sendWelcomeEmail = async (email, name, welcomeurl) => {
    const transporter = createTransport();
    const mailOptions = {
      from: `"Voxa-Chat" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Welcome to Voxa-Chat, ${name}!`,
      html: getWelcomeEmailTemplate(name, welcomeurl),
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log(`Welcome email successfully sent to ${email}.`);
    } catch (error) {
      console.error(`Failed to send welcome email to ${email}:`, error);
    }
};

module.exports = { sendWelcomeEmail };