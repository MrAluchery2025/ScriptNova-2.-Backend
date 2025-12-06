import { Router } from 'express';
import { contact } from '../controllers/contactController';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import { contactRateLimiter } from '../middleware/rateLimit';

const router = Router();

const schema = z.object({
	name: z.string().min(1).max(100),
	email: z.string().email(),
	subject: z.string().max(200).optional(),
	message: z.string().min(1).max(5000),
	async: z.boolean().optional()
});

router.post('/', contactRateLimiter, validateBody(schema), contact);

export default router;
