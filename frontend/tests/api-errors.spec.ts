import { expect, test } from '@playwright/test';
import { apiError } from '../services/api.service';

test('API errors distinguish timeouts, connectivity and server failures', () => {
  expect(apiError({ isAxiosError: true, code: 'ECONNABORTED' })).toContain('timed out');
  expect(apiError({ isAxiosError: true, code: 'ERR_NETWORK' })).toContain('Cannot reach');
  const requestId = '60def61b-3a8e-4781-8a9e-082356f69863';
  expect(apiError({ isAxiosError: true, response: { status: 500, data: { requestId, message: 'private SQL' } } }))
    .toContain(`Reference: ${requestId}`);
  expect(apiError({ isAxiosError: true, response: { status: 500, data: { requestId: 'secret-token', message: 'private SQL' } } }))
    .not.toMatch(/secret-token|private SQL/);
  expect(apiError({ isAxiosError: true, response: { status: 429 } })).toContain('Too many requests');
});
