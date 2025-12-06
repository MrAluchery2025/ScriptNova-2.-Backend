import { Request, Response } from 'express';
import { signToken } from '../utils/jwt';
import db from '../db';
import { hashPassword, comparePassword } from '../utils/hash';

export const register = async (req: Request, res: Response) => {
  const { username, password } = req.body as { username?: string; password?: string };
  if (!username || !password)
    return res.status(400).json({ error: 'username and password required' });

  const existing = await db.user.findUnique({ where: { username } });
  if (existing) return res.status(409).json({ error: 'username taken' });

  const hashed = await hashPassword(password);
  const user = await db.user.create({ data: { username, password: hashed } });

  const token = signToken({ sub: user.username });
  return res.status(201).json({ token });
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body as { username?: string; password?: string };
  if (!username || !password)
    return res.status(400).json({ error: 'username and password required' });

  const user = await db.user.findUnique({ where: { username } });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await comparePassword(password, user.password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = signToken({ sub: user.username });
  return res.json({ token });
};
