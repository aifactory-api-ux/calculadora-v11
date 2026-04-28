import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('useCalculator hook', () => {
  let fetchMock: vi.fn();

  beforeEach(() => {
    fetchMock = vi.fn();
    global.fetch = fetchMock;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should be defined as a function', () => {
    const { useCalculator } = require('../src/hooks/useCalculator');
    expect(typeof useCalculator).toBe('function');
  });
});