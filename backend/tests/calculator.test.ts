import { describe, it, expect } from '@jest/globals';
import { add, subtract } from '../src/utils/calculator';

describe('calculator utils', () => {
  describe('add', () => {
    it('adds two positive integers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('adds two negative integers', () => {
      expect(add(-5, -3)).toBe(-8);
    });

    it('adds positive and negative', () => {
      expect(add(10, -3)).toBe(7);
    });

    it('adds decimals', () => {
      expect(add(1.5, 2.5)).toBe(4);
    });

    it('adds with different decimal places', () => {
      expect(add(1.1, 2.22)).toBe(3.32);
    });

    it('handles zero', () => {
      expect(add(5, 0)).toBe(5);
      expect(add(0, 0)).toBe(0);
    });
  });

  describe('subtract', () => {
    it('subtracts two positive integers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it('subtracts resulting in negative', () => {
      expect(subtract(3, 8)).toBe(-5);
    });

    it('subtracts decimals', () => {
      expect(subtract(5.5, 2.3)).toBe(3.2);
    });

    it('handles zero', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 0)).toBe(0);
    });
  });
});