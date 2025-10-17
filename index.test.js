import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('fungtion sum() should return the correct sum of two numbers', (t) => {
    // 1. Uji penjumlahan dua bilangan positif
    assert.strictEqual(sum(1, 2), 3, 'Test Case 1 Failed: Should return 3 for 1 + 2');

    // 2. Uji penjumlahan dengan nol
    assert.strictEqual(sum(5, 0), 5, 'Test Case 2 Failed: Should return 5 for 5 + 0');

    // 3. Uji penjumlahan dengan bilangan negatif
    assert.strictEqual(sum(-1, 5), 4, 'Test Case 3 Failed: Should return 4 for -1 + 5');

    // 4. Uji penjumlahan dua bilangan negatif
    assert.strictEqual(sum(-10, -5), -15, 'Test Case 4 Failed: Should return -15 for -10 + -5');
});