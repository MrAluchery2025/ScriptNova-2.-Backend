"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
jest.mock('../src/queue/emailQueue', () => ({
    addEmailJob: jest.fn().mockResolvedValue({})
}));
describe('POST /contact', () => {
    it('accepts a valid contact submission and returns 202', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/contact').send({
            name: 'Alice',
            email: 'alice@example.com',
            subject: 'Hello',
            message: 'This is a test',
            async: true
        });
        expect(res.status).toBe(202);
        expect(res.body.status).toBe('accepted');
        expect(res.body.id).toBeDefined();
    });
});
