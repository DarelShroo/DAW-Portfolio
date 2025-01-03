import { expect, test, describe } from 'vitest';
import { sum, addArray } from '../../src/helpers/sum.ts';


describe('Add function', () => {
    test('adds 1+2 to equal 3', () => {
        expect(sum(1, 2)).toBe(3);
      });
})

describe('addAarray function', () => {
    test('should return 0 if the array is empty', () => {
        const arr = [];
        const result = addArray(arr);
        expect(result).toBe(0);
      });
      
      test('should return the proper value of the addArray function', () => {
        const arr = [1, 2, 3, 4, 5];
        const result = addArray(arr);
        expect(result).toBe(15);
      });
})