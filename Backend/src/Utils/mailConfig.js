import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Ensure env vars are loaded even if this file is imported before app.js
dotenv.config();

const { EMAIL_USER, EMAIL_PASS } = process.env;

const hasCreds = Boolean(EMAIL_USER && EMAIL_PASS);

export const transporter = hasCreds
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })
  : nodemailer.createTransport({ jsonTransport: true }); // fallback to avoid runtime crash

// Verify transport only when real creds exist; otherwise warn once.
if (hasCreds) {
  transporter.verify((error) => {
    if (error) {
      console.error('Nodemailer error:', error);
    } else {
      console.log('Nodemailer is ready to send emails');
    }
  });
} else {
  console.warn('EMAIL_USER/EMAIL_PASS not set. Emails will be logged to console (jsonTransport).');
}
