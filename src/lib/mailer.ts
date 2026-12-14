import nodemailer from "nodemailer";

export type SendMailOptions = {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
};

function getTransporter() {
  const host = process.env.SMTP_HOST || "mail.karyag.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error("SMTP_USER veya SMTP_PASS ortam değişkeni tanımlı değil.");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 için SSL/TLS zorunlu
    auth: {
      user,
      pass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
}

export async function sendMail({
  to,
  subject,
  html,
  text,
  replyTo,
}: SendMailOptions) {
  const transporter = getTransporter();
  const from =
    process.env.SMTP_FROM ||
    `KARYAĞ Gıda <${process.env.SMTP_USER || "info@karyag.com"}>`;

  return transporter.sendMail({
    from,
    to,
    subject,
    html,
    text,
    replyTo,
  });
}