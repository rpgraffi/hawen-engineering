import test from 'node:test';
import assert from 'node:assert/strict';
import { years } from '../src/years.ts';

test('years of experience go up every February', () => {
  assert.equal(years(new Date(2026, 11, 27)), 16);
  assert.equal(years(new Date(2027, 0, 31)), 16);
  assert.equal(years(new Date(2027, 1, 1)), 17);
  assert.equal(years(new Date(2028, 0, 31)), 17);
  assert.equal(years(new Date(2028, 1, 1)), 18);
});
