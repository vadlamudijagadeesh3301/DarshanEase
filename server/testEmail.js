require("dotenv").config();
const nodemailer = require("nodemailer");

async function test() {
  console.log("USER:", JSON.stringify(process.env.EMAIL_USER));
  console.log("PASS:", JSON.stringify(process.env.EMAIL_PASS));

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.verify();
    console.log("SMTP VERIFIED");

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Test Email",
      text: "Testing Gmail SMTP",
    });

    console.log(info.response);
  } catch (err) {
    console.error(err);
  }
}

test();