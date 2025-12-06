import { Request, Response } from 'express';
import db from '../db';
import { addEmailJob } from '../queue/emailQueue';
import { sendContactMail } from '../utils/mailer';

export const contact = async (req: Request, res: Response) => {
  const { name, email, subject, message, async = true } = req.body as {
    name: string;
    email: string;
    subject?: string;
    message: string;
    async?: boolean;
  };

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message are required' });
  }

  // Save message for audit and retries
  const saved = await db.message.create({ data: { name, email, subject, body: message } });

  if (async) {
    await addEmailJob({ name, email, subject, body: message, messageId: saved.id });
    return res.status(202).json({ status: 'accepted', id: saved.id });
  }

  try {
    await sendContactMail({ fromName: name, fromEmail: email, subject, message });
    await db.message.update({ where: { id: saved.id }, data: { sent: true } });
    return res.json({ status: 'sent' });
  } catch (err: any) {
    await db.message.update({ where: { id: saved.id }, data: { error: err.message } });
    return res.status(500).json({ error: 'Failed to send message' });
  }
};
