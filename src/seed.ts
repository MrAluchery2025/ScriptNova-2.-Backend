import db from './db';
import { hashPassword } from './utils/hash';

async function main() {
  const adminExists = await db.user.findUnique({ where: { username: 'admin' } });
  if (!adminExists) {
    const pw = process.env.SEED_ADMIN_PW || 'admin123';
    const hashed = await hashPassword(pw);
    await db.user.create({ data: { username: 'admin', password: hashed } });
    console.log('Seeded admin user');
  } else {
    console.log('Admin already exists');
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
