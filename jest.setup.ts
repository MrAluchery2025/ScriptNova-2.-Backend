jest.mock('./src/db', () => ({
    user: {
        findUnique: jest.fn(),
        create: jest.fn(),
    },
    message: {
        create: jest.fn().mockResolvedValue({ id: 1 }),
        update: jest.fn().mockResolvedValue({ id: 1 }),
    },
}));

jest.mock('./src/queue/emailQueue', () => ({
    addEmailJob: jest.fn().mockResolvedValue({}),
}));
