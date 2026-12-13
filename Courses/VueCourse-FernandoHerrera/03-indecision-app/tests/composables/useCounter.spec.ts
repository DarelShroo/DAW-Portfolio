import { test, describe, expect } from 'vitest';
import { userCounter } from '@/composables/useCounter';

describe('useCounter', () => {
  test('initializes counter with provided initial value', () => {
    const initialValue = 10;

    const { counter, square } = userCounter(initialValue);

    expect(counter.value).toBe(initialValue);
    expect(square.value).toBe(initialValue * initialValue);
  });

  test('increments counter correctly', () => {
    const { counter, square } = userCounter();
    counter.value++;

    expect(counter.value).toBe(6);
    expect(square.value).toBe(36);
  });
});
