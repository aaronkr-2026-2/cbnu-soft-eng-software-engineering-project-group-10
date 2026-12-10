import { ServiceUnavailableException } from '@nestjs/common';
import { HealthController } from './health.controller.js';
import { DatabaseService } from './database/database.service.js';

describe('readiness', () => {
  const query = vi.fn();
  const controller = new HealthController({ pool: { query } } as unknown as DatabaseService);
  it('is not ready when PostgreSQL connects but application tables are missing', async () => {
    query.mockResolvedValue({ rows: [{ ready: false }] });
    await expect(controller.ready()).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(controller.live()).toEqual({ status: 'ok' });
  });
  it('is ready when all required tables exist', async () => {
    query.mockResolvedValue({ rows: [{ ready: true }] });
    await expect(controller.ready()).resolves.toEqual({ status: 'ok' });
  });
  it('does not expose connection errors to callers', async () => {
    query.mockRejectedValue(new Error('secret database URL'));
    await expect(controller.ready()).rejects.toThrow('Database not ready');
  });
});
