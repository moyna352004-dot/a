import test from 'node:test';
import assert from 'node:assert/strict';
import { progressPercent } from './progress.mjs';

test('calculates ordinary progress', () => assert.equal(progressPercent(1, 4), 25));
test('returns zero for an empty workload', () => assert.equal(progressPercent(0, 0), 0));
test('caps over-completion at 100 percent', () => assert.equal(progressPercent(5, 4), 100));
test('rejects negative counts', () => assert.throws(() => progressPercent(-1, 4), RangeError));
test('rejects non-finite counts', () => assert.throws(() => progressPercent(Number.NaN, 4), RangeError));
