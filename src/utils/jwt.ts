import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'change_me';
const EXPIRES_IN = '2h';

export const signToken = (payload: object) => {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET);
};
