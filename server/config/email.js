const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config();

// Create a transporter object
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify connection configuration
if (process.env.SMTP_USER) {
  transporter.verify(function (error, success) {
    if (error) {
      console.error("Nodemailer configuration error:", error);
    } else {
      console.log("Server is ready to take our messages");
    }
  });
} else {
  console.warn(
    "SMTP_USER is not configured. Emails will be logged to console instead of sending.",
  );
}

module.exports = transporter;
