import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Result from '../src/components/Result';

describe('Result Component', () => {
  it('shows placeholder when no result or error', () => {
    render(<Result result={null} error={null} />);
    expect(screen.getByText('Enter values and press =')).toBeDefined();
  });

  it('shows result when result is provided', () => {
    render(<Result result={42} error={null} />);
    expect(screen.getByText('Result: 42')).toBeDefined();
  });

  it('shows error when error is provided', () => {
    render(<Result result={null} error="Invalid operation" />);
    expect(screen.getByText('Invalid operation')).toBeDefined();
  });

  it('prefers error over result when both present', () => {
    render(<Result result={42} error="Some error" />);
    expect(screen.getByText('Some error')).toBeDefined();
  });
});