import test from 'node:test';
import assert from 'node:assert/strict';
import { date, page, pagination } from '../backend/dist/common/validation.js';

test('report dates accept leap days and reject calendar rollovers', () => {
  assert.equal(date('2024-02-29'), '2024-02-29');
  assert.throws(() => date('2023-02-29'), /Invalid occurred_on/);
  assert.throws(() => date('1899-12-31'), /Invalid occurred_on/);
});

test('the cursor preserves the last visible ID and microseconds on a timestamp tie', () => {
  const time = '2026-10-28T10:00:00.123456Z';
  const rows = [2, 1].map((n) => ({
    id: '10000000-0000-4000-8000-00000000000' + n,
    cursor_time: time,
  }));
  const result = page(rows, 1);
  assert.deepEqual(result.items, [{ id: rows[0].id }]);
  assert.deepEqual(pagination({ cursor: result.next_cursor }).cursor, {
    time,
    id: rows[0].id,
  });
  assert.equal(page(rows, 2).next_cursor, null);
});

test('invalid cursors and excessive page sizes fail before querying', () => {
  assert.throws(() => pagination({ cursor: 'e30' }), /Invalid cursor/);
  assert.throws(() => pagination({ limit: '51' }), /Invalid limit/);
});
