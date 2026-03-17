const transporter = require('../config/email');

const sendEmail = async (to, subject, html) => {
  if (!process.env.SMTP_USER) {
    console.log(`[Email Mock] To: ${to} | Subject: ${subject}`);
    console.log(`[Email Mock] Body: \n${html}\n`);
    return { success: true, mocked: true };
  }

  try {
    const info = await transporter.sendMail({
      from: `"Clinic Scheduler" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log('Message sent: %s', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
};

const sendAppointmentConfirmation = async (email, name, date, time) => {
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #2b6cb0;">Appointment Confirmation</h2>
      <p>Dear ${name},</p>
      <p>Your appointment has been successfully booked.</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Time:</strong> ${time}</p>
      <hr style="border: none; border-top: 1px solid #ccc; margin: 20px 0;" />
      <p style="font-size: 12px; color: #777;">This is an automated email from the Clinic Booking System.</p>
    </div>
  `;
  return sendEmail(email, 'Your Appointment is Confirmed', html);
};

const sendAppointmentCompleted = async (email, name) => {
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #2b6cb0;">Appointment Completed</h2>
      <p>Dear ${name},</p>
      <p>We hope your visit went well. Your appointment has been marked as completed.</p>
      <p>Thank you for trusting our clinic.</p>
    </div>
  `;
  return sendEmail(email, 'Thank you for your visit', html);
};

module.exports = {
  sendEmail,
  sendAppointmentConfirmation,
  sendAppointmentCompleted,
};
