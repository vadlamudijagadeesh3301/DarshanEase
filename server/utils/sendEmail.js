const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendBookingEmail = async ({
  email,
  devoteeName,
  temple,
  slot,
  persons,
  totalAmount,
  bookingId,
}) => {
  try {
    console.log("EMAIL_USER:", JSON.stringify(process.env.EMAIL_USER));
    console.log("EMAIL_PASS:", JSON.stringify(process.env.EMAIL_PASS));
    await transporter.verify();
    console.log("SMTP READY");

    const info = await transporter.sendMail({
      from: `"DarshanEase" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: " DarshanEase Booking Confirmation",
      html: `
        <h2>DarshanEase Booking Confirmation</h2>

        <p>Hello <b>${devoteeName}</b>,</p>

        <p>Your booking has been confirmed successfully.</p>

        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <th>Booking ID</th>
            <td>${bookingId}</td>
          </tr>
          <tr>
            <th>Temple</th>
            <td>${temple}</td>
          </tr>
          <tr>
            <th>Date</th>
            <td>${slot.date}</td>
          </tr>
          <tr>
            <th>Time</th>
            <td>${slot.startTime} - ${slot.endTime}</td>
          </tr>
          <tr>
            <th>Persons</th>
            <td>${persons}</td>
          </tr>
          <tr>
            <th>Total Amount</th>
            <td>₹${totalAmount}</td>
          </tr>
        </table>

        <br>

        <p>Please carry a valid Government ID while visiting the temple.</p>

        <h3> Thank you for choosing DarshanEase.</h3>
      `,
    });

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log(info.response);
  } catch (err) {
    console.error("EMAIL ERROR");
    console.error(err);
  }
};

module.exports = sendBookingEmail;