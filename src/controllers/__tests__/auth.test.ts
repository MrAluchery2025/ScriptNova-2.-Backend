import request from 'supertest';
import app from '../../app';

describe('Auth', () => {
  it('can register and login', async () => {
    const username = `u${Date.now()}`;
    const pw = 'secret123';

    const r = await request(app).post('/auth/register').send({ username, password: pw });
    expect(r.status).toBe(201);
    expect(r.body.token).toBeDefined();

    const l = await request(app).post('/auth/login').send({ username, password: pw });
    expect(l.status).toBe(200);
    expect(l.body.token).toBeDefined();
  });
});
