const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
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
    const mailOptions = {
      from: `"DarshanEase" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🛕 DarshanEase Booking Confirmation",

      html: `
      <div style="font-family:Arial;padding:20px">

        <h2 style="color:#0d6efd;">
          DarshanEase Booking Confirmation
        </h2>

        <p>Dear <strong>${devoteeName}</strong>,</p>

        <p>Your darshan ticket has been booked successfully.</p>

        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <th align="left">Booking ID</th>
            <td>${bookingId}</td>
          </tr>

          <tr>
            <th align="left">Temple</th>
            <td>${temple}</td>
          </tr>

          <tr>
            <th align="left">Darshan Date</th>
            <td>${slot.date}</td>
          </tr>

          <tr>
            <th align="left">Darshan Time</th>
            <td>${slot.startTime} - ${slot.endTime}</td>
          </tr>

          <tr>
            <th align="left">Persons</th>
            <td>${persons}</td>
          </tr>

          <tr>
            <th align="left">Amount Paid</th>
            <td>₹${totalAmount}</td>
          </tr>
        </table>

        <br>

        <p>Please carry a valid Government ID while visiting the temple.</p>

        <h3>Thank you for choosing DarshanEase 🙏</h3>

      </div>
      `,
    };
   console.log("EMAIL_PASS Length:", process.env.EMAIL_PASS.length);
    const info = await transporter.sendMail(mailOptions);

console.log("Message ID:", info.messageId);
console.log("Response:", info.response);
console.log("Booking email sent successfully.");
  } catch (error) {
    console.log(error);
  }
};

module.exports = sendBookingEmail;