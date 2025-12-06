"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const db = new client_1.PrismaClient();
async function main() {
    const admin = await db.user.findUnique({ where: { username: 'admin' } });
    if (!admin) {
        const pw = process.env.SEED_ADMIN_PW || 'admin123';
        const hashed = await bcrypt_1.default.hash(pw, 10);
        await db.user.create({ data: { username: 'admin', password: hashed } });
        console.log('Seeded admin');
    }
    else {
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
