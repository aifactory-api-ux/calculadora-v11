import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Calculator from '../src/components/Calculator';

describe('Calculator Component', () => {
  const defaultProps = {
    operand1: 0,
    operand2: 0,
    operation: 'add' as const,
    setOperand1: vi.fn(),
    setOperand2: vi.fn(),
    setOperation: vi.fn(),
    onCalculate: vi.fn(),
    loading: false
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders calculator UI', () => {
    render(<Calculator {...defaultProps} />);
    expect(screen.getByText('Operand 1:')).toBeDefined();
    expect(screen.getByText('Operand 2:')).toBeDefined();
  });

  it('calls setOperand1 when first input changes', () => {
    render(<Calculator {...defaultProps} />);
    const input = screen.getAllByRole('textbox')[0];
    fireEvent.change(input, { target: { value: '5' } });
    expect(defaultProps.setOperand1).toHaveBeenCalledWith(5);
  });

  it('calls setOperand2 when second input changes', () => {
    render(<Calculator {...defaultProps} />);
    const input = screen.getAllByRole('textbox')[1];
    fireEvent.change(input, { target: { value: '3' } });
    expect(defaultProps.setOperand2).toHaveBeenCalledWith(3);
  });

  it('calls setOperation when add button clicked', () => {
    render(<Calculator {...defaultProps} />);
    const addButton = screen.getByText('+');
    fireEvent.click(addButton);
    expect(defaultProps.setOperation).toHaveBeenCalledWith('add');
  });

  it('calls setOperation when subtract button clicked', () => {
    render(<Calculator {...defaultProps} />);
    const subtractButton = screen.getByText('-');
    fireEvent.click(subtractButton);
    expect(defaultProps.setOperation).toHaveBeenCalledWith('subtract');
  });

  it('calls onCalculate when equals button clicked', () => {
    render(<Calculator {...defaultProps} />);
    const equalsButton = screen.getByText('=');
    fireEvent.click(equalsButton);
    expect(defaultProps.onCalculate).toHaveBeenCalled();
  });

  it('displays current operation symbol', () => {
    render(<Calculator {...defaultProps} operation="add" />);
    expect(screen.getByText('+')).toBeDefined();
  });

  it('displays subtract symbol when operation is subtract', () => {
    render(<Calculator {...defaultProps} operation="subtract" />);
    expect(screen.getByText('-')).toBeDefined();
  });

  it('disables buttons when loading', () => {
    render(<Calculator {...defaultProps} loading={true} />);
    const buttons = screen.getAllByRole('button');
    buttons.forEach(button => {
      expect(button).toBeDisabled();
    });
  });
});