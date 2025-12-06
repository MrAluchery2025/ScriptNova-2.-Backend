# ScriptNova Backend (Scaffold)

This is a minimal Node + TypeScript + Express scaffold for ScriptNova.

Features included:
- TypeScript + ts-node-dev for development
- Express app with `/health` and `/auth/login` endpoints
- JWT auth helper and middleware
- Jest + ts-jest + supertest for tests
- Dockerfile and docker-compose.yml

Quick start

1. Copy `.env.example` to `.env` and set `JWT_SECRET` and `DATABASE_URL`.
2. Install dependencies:

```bash
npm install
```

3. Run in development:

```bash
npm run dev
```

4. Run tests:

```bash
npm test
```

