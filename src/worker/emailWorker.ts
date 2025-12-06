import { emailQueue } from '../queue/emailQueue';
import { sendContactMail } from '../utils/mailer';
import db from '../db';

emailQueue.process(async (job: any) => {
  const { name, email, subject, body, messageId } = job.data;
  try {
    await sendContactMail({ fromName: name, fromEmail: email, subject, message: body });
    if (messageId) {
      await db.message.update({ where: { id: messageId }, data: { sent: true } });
    }
    return Promise.resolve();
  } catch (err: any) {
    if (messageId) {
      await db.message.update({ where: { id: messageId }, data: { error: err.message } });
    }
    return Promise.reject(err);
  }
});

console.log('Email worker started');
