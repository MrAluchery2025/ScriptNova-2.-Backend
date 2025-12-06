import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const db = new PrismaClient();

async function main() {
  const admin = await db.user.findUnique({ where: { username: 'admin' } });
  if (!admin) {
    const pw = process.env.SEED_ADMIN_PW || 'admin123';
    const hashed = await bcrypt.hash(pw, 10);
    await db.user.create({ data: { username: 'admin', password: hashed } });
    console.log('Seeded admin');
  } else {
    console.log('Admin already present');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
