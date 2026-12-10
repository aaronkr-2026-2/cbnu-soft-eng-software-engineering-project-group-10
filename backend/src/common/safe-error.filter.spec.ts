import { Logger, type ArgumentsHost } from '@nestjs/common';
import { SafeErrorFilter } from './safe-error.filter.js';

describe('safe error diagnostics', () => {
  afterEach(() => vi.restoreAllMocks());
  it.each(['42P01', 'password=secret', '__proto__'])('redacts raw errors and correlates responses for %s', (code) => {
    const log = vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
    const res = { headersSent: false, status: vi.fn(), json: vi.fn() };
    res.status.mockReturnValue(res);
    const host = { switchToHttp: () => ({ getResponse: () => res }) } as unknown as ArgumentsHost;
    new SafeErrorFilter().catch({ code, message: 'password=secret', detail: 'private email', stack: 'private SQL' }, host);
    expect(res.status).toHaveBeenCalledWith(500);
    const body = res.json.mock.calls[0][0] as { requestId: string };
    expect(body.requestId).toMatch(/^[0-9a-f-]{36}$/);
    expect(log).toHaveBeenCalledWith(expect.stringContaining(body.requestId));
    expect(log).toHaveBeenCalledWith(expect.stringContaining(code === '42P01' ? 'database_table_missing' : 'unexpected_error'));
    const output = JSON.stringify([log.mock.calls, res.json.mock.calls]);
    expect(output).not.toMatch(/secret|private email|private SQL/);
  });
});
