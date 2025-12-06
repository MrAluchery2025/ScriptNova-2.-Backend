import Queue from 'bull';

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

export const emailQueue = new Queue('email', redisUrl);

export const addEmailJob = async (payload: any) => {
  return emailQueue.add(payload, { attempts: 3, backoff: { type: 'exponential', delay: 1000 } });
};
