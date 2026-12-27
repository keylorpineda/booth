import { connect, createServer, type AddressInfo, type Server, type Socket } from 'node:net';

import { type NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';

import { TEST_DATABASE_URL } from './setup/env';
import { createTestApp } from './utils/create-test-app';

const JOB_SECRET = 'job-secret-that-is-long-enough-1234567890';
/** Longer than Prisma's default wait to open a transaction (2 s). */
const WAKE_UP_MS = 3000;

/** Forwards connections to the test database after a delay, like a suspended one waking up. */
async function startSleepyDatabase(sockets: Set<Socket>): Promise<{ server: Server; url: string }> {
  const target = new URL(TEST_DATABASE_URL);
  const track = (socket: Socket) => {
    sockets.add(socket);
    socket.on('error', () => socket.destroy());
    socket.on('close', () => sockets.delete(socket));
  };

  const server = createServer((client) => {
    track(client);
    setTimeout(() => {
      if (client.destroyed) return;
      const upstream = connect(Number(target.port || 5432), target.hostname);
      track(upstream);
      client.pipe(upstream).pipe(client);
    }, WAKE_UP_MS);
  });
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });

  const url = new URL(TEST_DATABASE_URL);
  url.hostname = '127.0.0.1';
  url.port = String((server.address() as AddressInfo).port);
  return { server, url: url.toString() };
}

describe('a suspended database waking up', () => {
  const sockets = new Set<Socket>();
  let server: Server;
  let app: NestExpressApplication;

  beforeAll(async () => {
    const database = await startSleepyDatabase(sockets);
    server = database.server;
    app = await createTestApp({ env: { JOB_SECRET, DATABASE_URL: database.url } });
  });

  afterAll(async () => {
    await app.close();
    for (const socket of sockets) socket.destroy();
    server.close();
  });

  it('waits for it instead of failing the expire-orders job', async () => {
    await request(app.getHttpServer())
      .post('/api/internal/jobs/expire-orders')
      .set('X-Job-Secret', JOB_SECRET)
      .expect(200);
  });
});
