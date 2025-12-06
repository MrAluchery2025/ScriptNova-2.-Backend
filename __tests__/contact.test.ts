import request from 'supertest';
import app from '../src/app';

describe('POST /contact', () => {
  it('accepts a valid contact submission and returns 202', async () => {
    const res = await request(app).post('/contact').send({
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
