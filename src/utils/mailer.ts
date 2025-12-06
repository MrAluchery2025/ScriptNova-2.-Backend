import nodemailer from 'nodemailer';
import { google } from 'googleapis';

const OAuth2 = google.auth.OAuth2;

// Support multiple env var names for flexibility
const G_CLIENT_ID = process.env.GMAIL_OAUTH_CLIENT_ID || process.env.GOOGLE_CLIENT_ID;
const G_CLIENT_SECRET = process.env.GMAIL_OAUTH_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET;
const G_REFRESH_TOKEN = process.env.GMAIL_OAUTH_REFRESH_TOKEN || process.env.GOOGLE_REFRESH_TOKEN;
const SENDER_EMAIL = process.env.MAIL_FROM || process.env.GMAIL_ADDRESS || process.env.SMTP_USER;

async function createTransport() {
  // Prefer OAuth2 if configured
  if (G_CLIENT_ID && G_CLIENT_SECRET && G_REFRESH_TOKEN && SENDER_EMAIL) {
    const oauth2Client = new OAuth2(G_CLIENT_ID, G_CLIENT_SECRET);
    oauth2Client.setCredentials({ refresh_token: G_REFRESH_TOKEN });
    const { token } = await oauth2Client.getAccessToken();

    const transport = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: SENDER_EMAIL,
        clientId: G_CLIENT_ID,
        clientSecret: G_CLIENT_SECRET,
        refreshToken: G_REFRESH_TOKEN,
        accessToken: token as string,
      },
    });

    return transport;
  }

  // Simple Gmail App Password support
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_PASS;

  if (gmailUser && gmailPass) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });
  }

  // Fallback to SMTP credentials
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn('Mail transport not configured (dev mode). Using JSON transport (email will appear in console logs).');
    return nodemailer.createTransport({
      jsonTransport: true
    });
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendContactMail({
  fromName,
  fromEmail,
  subject,
  message,
}: {
  fromName: string;
  fromEmail: string;
  subject?: string;
  message: string;
}) {
  const to = process.env.CONTACT_TO_EMAIL || SENDER_EMAIL || 'dev@example.com';
  if (!to) throw new Error('CONTACT_TO_EMAIL or MAIL_FROM must be set');

  const transport = await createTransport();

  const mailSubject = subject || `Website contact from ${fromName}`;
  const text = `From: ${fromName} <${fromEmail}>\n\n${message}`;

  const info = await transport.sendMail({
    from: `${fromName} <${fromEmail}>`,
    to,
    subject: mailSubject,
    text,
    html: `<p>${message.replace(/\n/g, '<br/>')}</p><hr/><p>From: ${fromName} &lt;${fromEmail}&gt;</p>`,
  });

  return info;
}
