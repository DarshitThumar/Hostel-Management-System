const nodemailer = require("nodemailer");

let transporter;

async function initMailer() {
  if (!transporter) {
    // Read from environment variables, or fallback to Ethereal if not provided
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT || 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.warn("⚠️ SMTP credentials missing in .env! Using Ethereal (mock) email instead.");
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      console.log("Ethereal Email transporter initialized");
    } else {
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: parseInt(smtpPort) === 465, // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
      console.log("Real SMTP transporter initialized");
    }
  }
  return transporter;
}

async function sendEmail({ to, subject, text }) {
  try {
    const tp = await initMailer();
    const isEthereal = tp.options.host === "smtp.ethereal.email";
    
    const info = await tp.sendMail({
      from: `"Hostel Management System" <${process.env.SMTP_USER || "admin@hostelhms.com"}>`,
      to,
      subject,
      text,
    });
    
    console.log("Message sent: %s", info.messageId);
    
    if (isEthereal) {
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } else {
      console.log(`Email successfully sent to ${to}`);
    }
    
    return info;
  } catch (err) {
    console.error("Error sending email:", err);
  }
}

module.exports = { sendEmail };
