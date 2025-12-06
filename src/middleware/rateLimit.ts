import rateLimit from 'express-rate-limit';

export const contactRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 6, // max 6 requests per minute per IP
  message: { error: 'Too many requests, please try again later.' }
});
