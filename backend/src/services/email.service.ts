import nodemailer from "nodemailer";

export const sendWelcomeEmail = async (
  email: string,
  name: string
) => {
  // Generate temporary Ethereal credentials
  const testAccount = await nodemailer.createTestAccount();

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  // Send email
  const info = await transporter.sendMail({
    from: '"School Management" <test@example.com>',
    to: email,
    subject: "Welcome to School Management",
    html: `
      <h2>Welcome ${name}!</h2>
      <p>Your account has been successfully created.</p>
    `,
  });

  // Generate preview URL
  console.log("Preview Email:", nodemailer.getTestMessageUrl(info));

  return info;
};